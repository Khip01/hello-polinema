/* Board review client. Vanilla JavaScript, no build step.
   Model interaksi: satu item fokus di layar, antrean tipis di kiri,
   pilih sumber menyimpan lalu lanjut ke item berikutnya yang belum
   diputuskan. Halaman tidak pernah scroll, hanya daftar antrean dan
   isi panggung yang boleh bergeser sendiri. */

const state = {
  batch: "batch-002",
  payload: null,
  visible: [],
  currentId: null,
  currentIndex: -1,
  filters: {
    search: "",
    labels: new Set(),
    group: "",
    grounding: "",
    source: "",
    attention: false,
  },
  sort: "batch",
  noteDrafts: new Map(),
  groundingOpen: false,
  saving: false,
  lastUndo: null,
  readOnly: false,
  mode: "review",
  finalPayload: null,
  finalVisible: [],
  finalIndex: -1,
  finalId: null,
  readiness: [],
  dataPreviewId: null,
  dataPreviewDoc: null,
  /** Kata yang sengaja dimatikan peneliti, keyed by item id. */
  dataMuted: new Map(),
  /** Kata yang dicari peneliti di dalam knowledge yang sedang dibaca. */
  dataSearch: "",
  dataSearchHits: 0,
  /** Sorotan tambahan yang disimpan di localStorage, per batch dan item. */
  dataSavedHighlights: new Map(),
};

/** Mode yang diminta setelah reload, dicek lagi setelah readiness dimuat. */
let pendingMode = null;

const GROUNDING_LABEL = {
  grounded: "Terdukung",
  label_not_in_routing: "Bukti dari label lain",
  no_knowledge_match: "Knowledge tidak terpetakan",
  by_design: "Tanpa knowledge, memang",
};

const GROUNDING_CLASS = {
  grounded: "ok",
  label_not_in_routing: "warn",
  no_knowledge_match: "warn",
  by_design: "neutral",
};

const DECISION_LABEL = {
  accept: "Terima",
  rewrite: "Tulis ulang",
  change_label: "Ubah label",
  change_group: "Ubah group",
  delete: "Hapus",
  flag_outlier: "Tandai perlu keputusan",
  keep: "Pakai data saat ini",
};

const SEVERITY_LABEL = {
  low: "Severity rendah",
  medium: "Severity sedang",
  high: "Severity tinggi",
};

const FLAG_LABEL = {
  "Severity low": "Severity rendah",
  "Severity medium": "Severity sedang",
  "Severity high": "Severity tinggi",
};

const el = (id) => document.getElementById(id);

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function shortId(id) {
  const parts = String(id).split("-");
  return parts[parts.length - 1] ?? id;
}

function flagLabel(label) {
  return FLAG_LABEL[label] ?? label;
}

function sourceCodes() {
  return ["Gen", ...state.payload.reviewers.map((reviewer) => reviewer.code)];
}

function chosenOf(itemId) {
  return state.payload.decisions[itemId]?.chosen_source ?? "";
}

function isDecided(itemId) {
  return Boolean(chosenOf(itemId));
}

function isValidated() {
  return Boolean(state.payload?.human_review?.validated_by_human);
}

/* Batch yang sudah divalidasi terkunci secara bawaan. Peneliti bisa membuka
   kuncinya sendiri, dan pilihan itu disimpan di folder reviews, bukan di
   data.json. */
function isUnlocked() {
  return Boolean(state.payload?.human_review?.unlocked);
}

function isLocked() {
  return isValidated() && !isUnlocked();
}

/* Memuat data */

async function load() {
  try {
    const response = await fetch(`/v1/review-board?batch=${encodeURIComponent(state.batch)}`);
    if (!response.ok) throw new Error(`Server menjawab ${response.status}`);
    state.payload = await response.json();
    document.title = `Review dataset, ${state.batch}`;
    el("loading-state").hidden = true;
    buildLabelChips();
    buildSourceFilter();
    renderModeBand();
    render();
    // A batch the researcher already finished keeps its recorded decisions.
    // It stays locked until the researcher explicitly unlocks it.
    state.readOnly = isLocked();
    setSaveStatus("", "");
  } catch (error) {
    el("loading-state").hidden = true;
    el("focus-panel").hidden = true;
    el("stage-foot").hidden = true;
    const empty = el("empty-state");
    empty.hidden = false;
    el("empty-detail").textContent =
      `Gagal memuat board. ${describeFetchError(error)}`;
  }
}

async function loadBatchList() {
  const select = el("batch-select");
  try {
    const response = await fetch("/v1/review-batches");
    if (!response.ok) throw new Error(`Server menjawab ${response.status}`);
    const data = await response.json();
    select.innerHTML = "";
    for (const entry of data.batches) {
      const option = document.createElement("option");
      option.value = entry.batch;
      option.textContent = `${entry.batch} (${entry.item_count} item)`;
      if (entry.batch === state.batch) option.selected = true;
      select.appendChild(option);
    }
    select.disabled = false;
  } catch {
    select.innerHTML = `<option>${escapeHtml(state.batch)}</option>`;
    select.disabled = false;
  }
}

async function switchBatch(batch) {
  if (batch === state.batch && state.payload) return;
  if (state.mode === "data" && !readyBatches().includes(batch)) {
    showToast("Batch ini belum siap untuk mode data. Kembali ke mode review dulu.");
    await setMode("review");
  }
  state.batch = batch;
  state.currentId = null;
  state.currentIndex = -1;
  state.noteDrafts.clear();
  state.lastUndo = null;
  state.readOnly = false;
  state.dataMuted.clear();
  state.dataSearch = "";
  state.dataSearchHits = 0;
  closeKnowledge(false);
  el("focus-panel").hidden = true;
  el("stage-foot").hidden = true;
  el("data-panel").hidden = true;
  el("loading-state").hidden = false;
  el("empty-state").hidden = true;
  setSaveStatus("", "");
  await load();
  if (state.mode === "data") {
    await loadFinalBatch(state.batch);
    renderModeBand();
    render();
  }
}

function buildLabelChips() {
  const container = el("label-chips");
  container.innerHTML = "";
  const counts = new Map();
  for (const item of state.payload.items) {
    counts.set(item.label, (counts.get(item.label) ?? 0) + 1);
  }
  for (const label of state.payload.labels) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.setAttribute("aria-pressed", state.filters.labels.has(label) ? "true" : "false");
    chip.dataset.label = label;
    chip.innerHTML = `${escapeHtml(label)}<span class="chip-count">${counts.get(label) ?? 0}</span>`;
    chip.addEventListener("click", () => {
      if (state.filters.labels.has(label)) state.filters.labels.delete(label);
      else state.filters.labels.add(label);
      chip.setAttribute("aria-pressed", state.filters.labels.has(label) ? "true" : "false");
      render();
    });
    container.appendChild(chip);
  }
}

function buildSourceFilter() {
  const select = el("filter-source");
  const keep = state.filters.source;
  select.innerHTML = `
    <option value="">Semua sumber</option>
    <option value="__undecided__">Belum diputuskan</option>`;
  for (const reviewer of state.payload.reviewers) {
    const option = document.createElement("option");
    option.value = reviewer.code;
    option.textContent = `${reviewer.code}, ${reviewer.reviewer}`;
    select.appendChild(option);
  }
  select.value = keep;
  state.filters.source = select.value;
}

/* Dialog reviewer */

function openReviewers() {
  const body = el("reviewer-dialog-body");
  const entries = state.payload.reviewers
    .map((reviewer) => {
      const summary = reviewer.summary ?? {};
      return `
        <div class="reviewer-entry">
          <span class="r-code">${escapeHtml(reviewer.code)}</span>${reviewer.generator_is_reviewer ? '<span class="src-tag">Self-check</span>' : ""}
          <span class="r-id">${escapeHtml(reviewer.reviewer)}</span>
          <div class="r-meta">${escapeHtml(reviewer.reviewed_at)} | ${escapeHtml(reviewer.review_type)}</div>
          <div class="r-summary">Terima ${summary.accept ?? 0}, tulis ulang ${summary.rewrite ?? 0}, ubah label ${summary.change_label ?? 0}, tandai ${summary.flag_outlier ?? 0}</div>
          <button type="button" class="text-button" data-reviewer-detail="${escapeHtml(reviewer.code)}">Deklarasi dan batasan</button>
        </div>`;
    })
    .join("");
  body.innerHTML = `<h2>Reviewer</h2>${entries}`;
  for (const button of body.querySelectorAll("[data-reviewer-detail]")) {
    button.addEventListener("click", () => openReviewer(button.dataset.reviewerDetail));
  }
  showDialog(el("reviewer-dialog"));
}

function openReviewer(code) {
  const reviewer = state.payload.reviewers.find((candidate) => candidate.code === code);
  if (!reviewer) return;
  const prior = reviewer.prior_reviews_read ?? [];
  el("reviewer-dialog-body").innerHTML = `
    <h2>${escapeHtml(reviewer.code)}: ${escapeHtml(reviewer.reviewer)}</h2>
    <p>Tanggal review ${escapeHtml(reviewer.reviewed_at)}. Jenis ${escapeHtml(reviewer.review_type)}.</p>
    ${reviewer.generator_is_reviewer
      ? '<p class="badge warn">Reviewer ini adalah generator. Review ini hanya self-check konsistensi internal dan tidak boleh dipakai sebagai validasi independen.</p>'
      : ""}
    ${prior.length > 0
      ? `<p>Review yang dibaca: ${prior.map((entry) => `<code>${escapeHtml(entry)}</code>`).join(", ")}.</p>`
      : "<p>Tidak ada review lain yang dibaca.</p>"}
    <h3>Deklarasi bias</h3>
    <p>${escapeHtml(reviewer.bias_declaration || "Tidak ada deklarasi bias pada berkas ini.")}</p>
    ${reviewer.reviewer_independence ? `<h3>Batas independensi</h3><p>${escapeHtml(reviewer.reviewer_independence)}</p>` : ""}
    <button type="button" class="text-button" id="reviewer-back">&larr; Semua reviewer</button>
  `;
  el("reviewer-back").addEventListener("click", openReviewers);
  showDialog(el("reviewer-dialog"));
}

function legendLink(target, label = "Apa artinya?") {
  return `<button type="button" class="legend-link" data-legend-target="${escapeHtml(target)}">${escapeHtml(label)}</button>`;
}

function knWarnHtml(doc) {
  if (!doc.current_info_warning) return "";
  const term = doc.freshness ? ` Jenis: <code>${escapeHtml(doc.freshness)}</code>.` : "";
  return `<p class="kn-warn-line">Knowledge ini ditandai perlu diperiksa ulang sebelum dipakai sebagai bukti terbaru.${term} ${legendLink("legend-freshness")}</p>`;
}

function showDialog(dialog) {
  if (typeof dialog.showModal === "function" && !dialog.open) dialog.showModal();
}

function openLegend(targetId = "") {
  const dialog = el("legend-dialog");
  if (!dialog) return;
  for (const section of dialog.querySelectorAll(".legend-section")) {
    section.classList.remove("is-target");
  }
  showDialog(dialog);
  if (targetId) {
    const target = dialog.querySelector(`#${targetId}`);
    if (target instanceof HTMLElement) {
      target.classList.add("is-target");
      requestAnimationFrame(() => target.scrollIntoView({ block: "start", behavior: "auto" }));
      return;
    }
  }
  dialog.scrollTop = 0;
}

/* Penyaringan dan urutan antrean */

function itemMatches(item, search) {
  const filters = state.filters;
  if (filters.labels.size > 0 && !filters.labels.has(item.label)) return false;
  if (filters.group && item.group !== filters.group) return false;
  if (filters.grounding && item.grounding.status !== filters.grounding) return false;
  if (filters.attention && item.flags.length === 0) return false;

  const chosen = chosenOf(item.id);
  if (filters.source === "__undecided__" && chosen) return false;
  if (filters.source && filters.source !== "__undecided__" && chosen !== filters.source) return false;

  if (search) {
    const haystack = [
      item.id,
      item.text,
      ...Object.values(item.reviews).flatMap((review) => [
        review.reason,
        review.suggested_text ?? "",
        review.final_label_recommendation,
      ]),
      state.payload.decisions[item.id]?.human_note ?? "",
    ]
      .join(" ")
      .toLowerCase();
    if (!haystack.includes(search)) return false;
  }
  return true;
}

function visibleItems() {
  const search = state.filters.search.trim().toLowerCase();
  const items = state.payload.items.filter((item) => itemMatches(item, search));
  if (state.sort === "id") {
    items.sort((a, b) => a.id.localeCompare(b.id));
  } else if (state.sort === "undecided") {
    items.sort((a, b) => {
      const aChosen = chosenOf(a.id);
      const bChosen = chosenOf(b.id);
      if (aChosen === bChosen) return a.id.localeCompare(b.id);
      return aChosen ? 1 : -1;
    });
  } else if (state.sort === "attention") {
    items.sort((a, b) => {
      if (a.flags.length === b.flags.length) return a.id.localeCompare(b.id);
      return b.flags.length - a.flags.length;
    });
  }
  return items;
}

/* Menghitung posisi sekarang dalam daftar yang terlihat */

function ensureCurrent() {
  const items = state.visible;
  if (items.length === 0) {
    state.currentId = null;
    state.currentIndex = -1;
    return;
  }
  let index = items.findIndex((item) => item.id === state.currentId);
  if (index === -1) {
    index = items.findIndex((item) => !isDecided(item.id));
    if (index === -1) index = 0;
    selectItem(items[index].id, { resetGrounding: true });
  }
  state.currentIndex = index;
}

function selectItem(itemId, options = {}) {
  if (state.currentId !== itemId) {
    state.currentId = itemId;
    const item = state.visible.find((candidate) => candidate.id === itemId)
      ?? state.payload?.items.find((candidate) => candidate.id === itemId);
    if (item) {
      state.groundingOpen =
        item.grounding.status === "label_not_in_routing" ||
        item.grounding.status === "no_knowledge_match";
    }
    if (options.resetNoteStatus !== false) {
      const status = el("note-status");
      if (status) { status.textContent = ""; status.dataset.state = ""; }
    }
  }
}

function currentItem() {
  if (state.currentIndex < 0) return null;
  return state.visible[state.currentIndex] ?? null;
}

function goToIndex(index) {
  const items = state.visible;
  if (items.length === 0) return;
  const clamped = Math.max(0, Math.min(items.length - 1, index));
  selectItem(items[clamped].id);
  state.currentIndex = clamped;
  render();
}

function goRelative(delta) {
  goToIndex(state.currentIndex + delta);
}

function nextUndecided(direction) {
  const items = state.visible;
  if (items.length === 0) return;
  const step = direction === "prev" ? -1 : 1;
  for (let offset = 1; offset <= items.length; offset++) {
    const index = ((state.currentIndex + step * offset) % items.length + items.length) % items.length;
    if (!isDecided(items[index].id)) {
      goToIndex(index);
      return;
    }
  }
  showToast(`Semua ${items.length} item yang tampil sudah diputuskan.`);
}

/* Render utama */

/**
 * Bentuk panggung sesuai mode aktif.
 *
 * Dua mode memakai panggung yang berbeda, jadi perpindahan mode harus
 * mengembalikan semua kontrol ke bentuknya. Kalau tidak, panel lama
 * tetap tampil bersama panel baru dan layar jadi dua mode sekaligus.
 */
function applyModeShape() {
  const inData = isDataMode();

  // Hanya satu panel isi yang boleh tampil pada satu waktu.
  el("focus-panel").hidden = inData;
  el("stage-foot").hidden = inData;
  el("data-panel").hidden = !inData;

  // Kontrol ini milik mode review. Di mode data disembunyikan supaya
  // tidak ada tombol yang keliru diklik.
  el("filter-toggle").hidden = inData;
  el("reviewers-button").hidden = inData;
}

function render() {
  if (!state.payload) return;

  if (isDataMode()) {
    applyModeShape();
    renderDataPanel();
    renderDataTop();
    renderDataQueue();
    el("empty-state").hidden = state.finalVisible.length > 0;
    if (state.finalVisible.length === 0) {
      el("empty-detail").textContent = "Tidak ada item yang cocok dengan filter di mode data.";
    }
    return;
  }

  applyModeShape();
  state.visible = visibleItems();
  ensureCurrent();

  const item = currentItem();
  if (kn.open && item && kn.forId !== item.id) closeKnowledge(false);
  el("loading-state").hidden = true;
  el("empty-state").hidden = state.visible.length > 0;
  el("focus-panel").hidden = !item;
  el("stage-foot").hidden = !item;
  if (item) renderFocus(item);
  renderTop(item);
  renderQueue();
  renderSegments();
  renderFilterMeta();
  el("prev-btn").disabled = state.currentIndex <= 0;
  el("next-btn").disabled = state.currentIndex >= state.visible.length - 1;
  el("next-undecided-btn").disabled = !state.visible.some((candidate) => !isDecided(candidate.id));
}

/** Top bar in data mode: no review counters, only position and batch facts. */
function renderDataTop() {
  const item = currentFinalItem();
  el("batch-done-badge").hidden = true;
  el("batch-lock").hidden = true;
  el("dist-text").textContent = "";
  el("queue-foot").textContent = "";
  el("progress-text").textContent = "";
  el("progress-fill").style.width = "0";
  el("tab-undecided-count").textContent = "";
  el("tab-attention-count").textContent = "";
  el("attention-count").textContent = "";
  setSaveStatus("", "");
  el("hotkey-hint").innerHTML =
    `<kbd>&larr;</kbd><kbd>&rarr;</kbd> pindah &middot; <kbd>M</kbd> mode review &middot; <kbd>?</kbd> bantuan`;
  // Progress review tidak punya arti di mode data, jadi bar kosongnya
  // disembunyikan supaya topbar tidak terlihat setengah jadi.
  const miniProgress = el("progress-fill")?.closest(".mini-progress");
  if (miniProgress) miniProgress.hidden = true;
  if (item) {
    el("pos-current").textContent = String(state.finalIndex + 1);
    el("pos-total").textContent =
      state.finalVisible.length === state.finalPayload.total
        ? `/ ${state.finalPayload.total}`
        : `/ ${state.finalVisible.length} tampil dari ${state.finalPayload.total}`;
    el("pos-id").textContent = shortId(item.id);
    el("pos-label").textContent = item.label;
    el("pos-label").hidden = false;
  } else {
    el("pos-current").textContent = "-";
    el("pos-total").textContent = `/ ${state.finalPayload?.total ?? 0}`;
    el("pos-id").textContent = "";
    el("pos-label").hidden = true;
  }
}

/** Queue in data mode: same list, without the choice marker. */
function renderDataQueue() {
  const list = el("queue-list");
  list.innerHTML = "";
  el("queue-count").textContent = `${state.finalVisible.length} tampil`;

  // Tab "Belum" dan "Perhatian" adalah fitur review. Di mode data keduanya
  // tidak ada artinya, jadi disembunyikan supaya tidak ada tombol yang
  // keliru dipakai.
  const tabs = el("queue-tabs");
  if (tabs) {
    for (const button of tabs.querySelectorAll("[data-tab]")) {
      button.hidden = button.dataset.tab !== "all";
    }
  }

  // Filter label memakai pilihan yang sama untuk semua batch, jadi isinya
  // dibangun ulang setiap kali batch berganti.
  const labelSelect = el("data-label");
  if (labelSelect) {
    const labels = [...new Set((state.finalPayload?.items ?? []).map((item) => item.label))].sort();
    labelSelect.innerHTML = `<option value="">Semua label</option>`;
    for (const label of labels) {
      const option = document.createElement("option");
      option.value = label;
      option.textContent = label;
      labelSelect.appendChild(option);
    }
    labelSelect.value = data.label;
  }

  el("data-result-count").textContent = state.finalPayload
    ? `${state.finalVisible.length} dari ${state.finalPayload.total} item`
    : "";

  let lastLabel = null;
  state.finalVisible.forEach((item, index) => {
    if (item.label !== lastLabel) {
      lastLabel = item.label;
      const groupItems = state.finalVisible.filter((candidate) => candidate.label === item.label);
      const li = document.createElement("li");
      li.className = "queue-group";
      li.innerHTML = `<span>${escapeHtml(item.label)}</span><span>${groupItems.length}</span>`;
      list.appendChild(li);
    }
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = `queue-row${item.id === state.finalId ? " is-current" : ""}`;
    button.dataset.itemId = item.id;
    button.setAttribute("aria-current", item.id === state.finalId ? "true" : "false");
    button.innerHTML = `
      <span class="q-index">${index + 1}</span>
      <span class="q-text">${escapeHtml(item.text)}</span>`;
    button.addEventListener("click", () => {
      state.finalIndex = index;
      state.finalId = item.id;
      state.dataPreviewId = null;
      state.dataPreviewDoc = null;
      state.dataSearch = "";
      state.dataSearchHits = 0;
      render();
      showFirstKnowledge(item);
    });
    li.appendChild(button);
    list.appendChild(li);
  });

  // Antrean harus ikut item yang sedang dibaca. Tanpa ini, pindah item
  // hanya mengganti isi panggung, tapi item aktif di daftar tetap di
  // tempat yang sama, jadi user tidak tahu item mana yang sedang dibaca.
  const currentRow = list.querySelector(".queue-row.is-current");
  if (currentRow) {
    const rowTop = currentRow.offsetTop;
    list.scrollTop = Math.max(0, rowTop - list.clientHeight / 2 + currentRow.clientHeight / 2);
  }
}

function counts() {
  const total = state.payload.items.length;
  const bySource = { Gen: 0 };
  for (const reviewer of state.payload.reviewers) bySource[reviewer.code] = 0;
  let decided = 0;
  for (const item of state.payload.items) {
    const choice = chosenOf(item.id);
    if (choice) {
      decided += 1;
      bySource[choice] = (bySource[choice] ?? 0) + 1;
    }
  }
  return {
    total,
    decided,
    pending: total - decided,
    bySource,
    attention: state.payload.items.filter((item) => item.flags.length > 0).length,
  };
}

function renderTop(item) {
  const c = counts();
  el("batch-done-badge").hidden = !isValidated();
  const lock = el("batch-lock");
  if (lock) {
    lock.hidden = !isValidated();
    lock.textContent = isUnlocked() ? "Kunci lagi" : "Buka kunci";
    lock.setAttribute("aria-pressed", isUnlocked() ? "true" : "false");
    lock.classList.toggle("is-open", isUnlocked());
    lock.title = isUnlocked()
      ? "Batch ini sedang terbuka. Tutup lagi setelah selesai mengubah."
      : "Batch ini terkunci karena sudah divalidasi. Buka untuk mengubah.";
  }
  const codes = sourceCodes();
  el("hotkey-hint").innerHTML =
    codes.map((code, index) => `<kbd>${index + 1}</kbd> ${escapeHtml(code)}`).join(" ") +
    ` pilih &middot; <kbd>0</kbd> kosongkan &middot; <kbd>&larr;</kbd><kbd>&rarr;</kbd> pindah &middot; <kbd>N</kbd> belum &middot; <kbd>C</kbd> knowledge`;
  // Kembali ke mode review, bar progres harus muncul lagi.
  const miniProgress = el("progress-fill")?.closest(".mini-progress");
  if (miniProgress) miniProgress.hidden = false;
  if (item) {
    el("pos-current").textContent = String(state.currentIndex + 1);
    el("pos-total").textContent =
      state.visible.length === c.total ? `/ ${c.total}` : `/ ${state.visible.length} tampil dari ${c.total}`;
    el("pos-id").textContent = shortId(item.id);
    el("pos-label").textContent = item.label;
    el("pos-label").hidden = false;
  } else {
    el("pos-current").textContent = "-";
    el("pos-total").textContent = `/ ${c.total}`;
    el("pos-id").textContent = "";
    el("pos-label").hidden = true;
  }
  el("progress-text").textContent = `${c.decided}/${c.total}`;
  el("progress-fill").style.width = c.total === 0 ? "0" : `${(c.decided / c.total) * 100}%`;
  const dist = Object.entries(c.bySource).map(([code, n]) => `${code} ${n}`).join(" · ");
  el("dist-text").textContent = dist;
  el("queue-foot").textContent = dist;
  el("tab-undecided-count").textContent = String(c.pending);
  el("tab-attention-count").textContent = String(c.attention);
  el("attention-count").textContent = String(c.attention);
  const activeTab = state.filters.attention
    ? "attention"
    : state.filters.source === "__undecided__"
      ? "undecided"
      : state.filters.source
        ? ""
        : "all";
  for (const button of el("queue-tabs").querySelectorAll("[data-tab]")) {
    button.setAttribute("aria-pressed", button.dataset.tab === activeTab ? "true" : "false");
  }
}

function renderQueue() {
  const list = el("queue-list");
  list.innerHTML = "";

  // Kembali ke mode review, tab review harus muncul lagi.
  const tabs = el("queue-tabs");
  if (tabs) {
    for (const button of tabs.querySelectorAll("[data-tab]")) {
      button.hidden = false;
    }
  }

  el("queue-count").textContent = `${state.visible.length} tampil`;

  let lastLabel = null;
  state.visible.forEach((item, index) => {
    if (item.label !== lastLabel) {
      lastLabel = item.label;
      const groupItems = state.visible.filter((candidate) => candidate.label === item.label);
      const groupDecided = groupItems.filter((candidate) => isDecided(candidate.id)).length;
      const li = document.createElement("li");
      li.className = "queue-group";
      li.innerHTML = `<span>${escapeHtml(item.label)}</span><span>${groupDecided}/${groupItems.length}</span>`;
      list.appendChild(li);
    }
    const choice = chosenOf(item.id);
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = `queue-row${item.id === state.currentId ? " is-current" : ""}`;
    button.dataset.itemId = item.id;
    button.setAttribute(
      "aria-current",
      item.id === state.currentId ? "true" : "false",
    );
    const status = choice
      ? `<span class="q-choice-label" data-source="${escapeHtml(choice)}" title="Dipilih ${escapeHtml(choice)}">${escapeHtml(choice)}</span>`
      : item.flags.length > 0
        ? `<span class="q-flag-dot" title="${escapeHtml(item.flags.map((f) => flagLabel(f.label)).join(", "))}"></span>`
        : "";
    button.innerHTML = `
      <span class="q-num">${index + 1}</span>
      <span class="q-main">
        <span class="q-id">${escapeHtml(shortId(item.id))}</span>
        <span class="q-text">${escapeHtml(item.text)}</span>
      </span>
      <span class="q-status">${status}</span>`;
    button.addEventListener("click", () => {
      const index = state.visible.findIndex((candidate) => candidate.id === item.id);
      goToIndex(index);
      if (window.matchMedia?.("(max-width: 900px)").matches) {
        document.body.classList.add("queue-collapsed");
      }
    });
    li.appendChild(button);
    list.appendChild(li);
  });

  const currentRow = list.querySelector(".queue-row.is-current");
  if (currentRow) {
    const rowTop = currentRow.offsetTop;
    list.scrollTop = Math.max(0, rowTop - list.clientHeight / 2 + currentRow.clientHeight / 2);
  }
  el("result-count").textContent =
    state.visible.length === state.payload.items.length
      ? `${state.payload.items.length} item`
      : `${state.visible.length} dari ${state.payload.items.length} item`;
}

function renderSegments() {
  const wrap = el("segments");
  wrap.innerHTML = "";
  state.visible.forEach((item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `segment${item.id === state.currentId ? " is-current" : ""}${item.flags.length > 0 ? " has-flag" : ""}`;
    const choice = chosenOf(item.id);
    if (choice) button.dataset.choice = choice;
    button.title = `${index + 1}. ${shortId(item.id)}, ${item.label}, ${choice ? `dipilih ${choice}` : "belum diputuskan"}${item.flags.length > 0 ? `, ${item.flags.map((f) => flagLabel(f.label)).join(", ")}` : ""}`;
    button.setAttribute("aria-label", button.title);
    button.addEventListener("click", () => goToIndex(index));
    wrap.appendChild(button);
  });
}

function activeFilterCount() {
  let n = 0;
  if (state.filters.search.trim()) n += 1;
  n += state.filters.labels.size;
  if (state.filters.group) n += 1;
  if (state.filters.grounding) n += 1;
  if (state.filters.source) n += 1;
  if (state.filters.attention) n += 1;
  if (state.sort !== "batch") n += 1;
  return n;
}

function renderFilterMeta() {
  const count = activeFilterCount();
  const badge = el("filter-count");
  badge.hidden = count === 0;
  badge.textContent = String(count);

  const container = el("active-filters");
  const chips = [];
  for (const label of state.filters.labels) chips.push(["label", label, `Label ${label}`]);
  if (state.filters.group) chips.push(["group", state.filters.group, `Group ${state.filters.group}`]);
  if (state.filters.grounding) chips.push(["grounding", state.filters.grounding, `Grounding ${GROUNDING_LABEL[state.filters.grounding] ?? state.filters.grounding}`]);
  if (state.filters.source) chips.push(["source", state.filters.source, state.filters.source === "__undecided__" ? "Belum diputuskan" : `Sumber ${state.filters.source}`]);
  if (state.filters.attention) chips.push(["attention", "1", "Perlu perhatian"]);
  if (state.filters.search) chips.push(["search", state.filters.search, `Cari "${state.filters.search}"`]);
  if (state.sort !== "batch") chips.push(["sort", state.sort, `Urutan ${el("sort-select").selectedOptions[0]?.textContent ?? state.sort}`]);

  container.hidden = chips.length === 0;
  container.innerHTML = "";
  for (const [kind, value, label] of chips) {
    const chip = document.createElement("span");
    chip.className = "active-filter-chip";
    chip.innerHTML = `${escapeHtml(label)}<button type="button" aria-label="Hapus ${escapeHtml(label)}">x</button>`;
    chip.querySelector("button").addEventListener("click", () => clearOneFilter(kind, value));
    container.appendChild(chip);
  }
}

function clearOneFilter(kind, value) {
  if (kind === "label") {
    state.filters.labels.delete(value);
    const chip = document.querySelector(`#label-chips [data-label="${CSS.escape(value)}"]`);
    if (chip) chip.setAttribute("aria-pressed", "false");
  } else if (kind === "group") {
    state.filters.group = "";
    el("filter-group").value = "";
  } else if (kind === "grounding") {
    state.filters.grounding = "";
    el("filter-grounding").value = "";
  } else if (kind === "source") {
    state.filters.source = "";
    el("filter-source").value = "";
  } else if (kind === "attention") {
    state.filters.attention = false;
    el("filter-attention").checked = false;
  } else if (kind === "search") {
    state.filters.search = "";
    el("search-input").value = "";
  } else if (kind === "sort") {
    state.sort = "batch";
    el("sort-select").value = "batch";
  }
  render();
}

/* Panggung fokus: satu item */

function renderFocus(item) {
  const chosen = chosenOf(item.id);

  // Flag grounding tidak diulang sebagai chip karena badge status di baris
  // yang sama sudah menyatakannya, detailnya muncul saat badge dibuka.
  const flagHtml = item.flags
    .filter((flag) => flag.code !== "grounding" && flag.code !== "grounding_unmapped")
    .map((flag) => `<span class="badge warn">${escapeHtml(flagLabel(flag.label))}</span>`)
    .join("");

  el("meta-line").innerHTML = `
    <span class="item-id">${escapeHtml(shortId(item.id))}</span>
    <span class="meta-chip label">${escapeHtml(item.label)}</span>
    <span class="meta-chip">${escapeHtml(item.group)}</span>
    <span class="meta-chip">${escapeHtml(item.style)}</span>
    ${item.confusable_with ? `<span class="meta-chip">Mudah tertukar: ${escapeHtml(item.confusable_with)}</span>` : ""}
    <button type="button" class="badge ${GROUNDING_CLASS[item.grounding.status] ?? "neutral"}" id="grounding-toggle" aria-expanded="${state.groundingOpen ? "true" : "false"}" title="Detail grounding">
      ${escapeHtml(GROUNDING_LABEL[item.grounding.status] ?? item.grounding.status)}<span class="chev">${state.groundingOpen ? "▾" : "▸"}</span>
    </button>
    <button type="button" class="badge neutral kn-open-button" id="kn-open" aria-expanded="${kn.open ? "true" : "false"}" aria-controls="knowledge-panel" title="Cari di knowledge tanpa meninggalkan item ini">Cek knowledge</button>
    ${flagHtml}`;
  el("kn-open")?.addEventListener("click", () => {
    if (kn.open) closeKnowledge(true);
    else openKnowledge(item);
  });
  el("grounding-toggle").addEventListener("click", () => {
    state.groundingOpen = !state.groundingOpen;
    renderFocus(item);
  });

  el("item-text").textContent = item.text;

  const detail = el("grounding-detail");
  detail.hidden = !state.groundingOpen;
  if (state.groundingOpen) {
    detail.innerHTML = `
      ${escapeHtml(item.grounding.detail)}
      ${item.grounding.knowledge_ids.length > 0 ? item.grounding.knowledge_ids.map((id, index) => {
        const filePath = item.grounding.knowledge_paths?.[index];
        return `<div>Knowledge: <code>${escapeHtml(id)}</code>${filePath ? `<span class="kn-path">${escapeHtml(filePath)}</span>` : ""}</div>`;
      }).join("") : ""}
      ${item.grounding.routing_topics.length > 0 ? `<div>Label yang dilayani knowledge ini: <code>${escapeHtml(item.grounding.routing_topics.join(", "))}</code></div>` : ""}`;
  }

  // Kalau semua reviewer menghasilkan data yang sama dan tidak ada yang
  // meminta keputusan, detail per sumber tidak ada gunanya. Kartu diringkas
  // jadi baris pilihan, sisa ruang dipakai untuk hal yang perlu dibaca.
  const same = allSourcesSame(item) && !needsResearcherDecision(item);
  const sameBox = el("same-outcome");
  if (same) {
    const genKey = sourceCodes()[0];
    sameBox.hidden = false;
    sameBox.innerHTML =
      `<strong>Semua sumber menghasilkan data yang sama.</strong>` +
      `<span>Tekan <kbd>1</kbd> untuk ${escapeHtml(genKey)} dan lanjut.</span>`;
  } else {
    sameBox.hidden = true;
    sameBox.innerHTML = "";
  }

  const grid = el("source-grid");
  const codes = sourceCodes();
  grid.classList.toggle("is-compact", same);
  el("focus-panel").classList.toggle("is-compact", same);
  grid.style.gridTemplateColumns = window.matchMedia?.("(max-width: 760px)").matches
    ? "minmax(0, 1fr)"
    : `repeat(${codes.length}, minmax(0, 1fr))`;
  grid.innerHTML = codes.map((code) => renderSourceCard(item, code, chosen, same)).join("");
  wireSourceCards(item);

  const noteInput = el("note-input");
  noteInput.disabled = isLocked();
  noteInput.placeholder = isLocked() ? "Batch terkunci, buka kunci untuk mengubah" : "Catatan opsional, tersimpan otomatis";
  const noteValue = state.noteDrafts.has(item.id)
    ? state.noteDrafts.get(item.id)
    : (state.payload.decisions[item.id]?.human_note ?? "");
  if (document.activeElement !== noteInput) noteInput.value = noteValue;
  el("clear-choice").hidden = !chosen || isLocked();
}

function outcomeSignature(item, code) {
  if (code === "Gen") {
    return [item.text, item.label, item.group, item.confusable_with ?? ""].join("\u0001");
  }
  const preview = item.previews[code];
  if (!preview) return null;
  return [
    preview.final_text,
    preview.final_label,
    preview.final_group,
    preview.final_confusable_with ?? "",
  ].join("\u0001");
}

function allSourcesSame(item) {
  const signatures = sourceCodes()
    .map((code) => outcomeSignature(item, code))
    .filter((signature) => signature !== null);
  return signatures.length >= 2 && signatures.every((signature) => signature === signatures[0]);
}

/**
 * Reviewer yang meminta keputusan peneliti. Outcome-nya memang sama dengan
 * data saat ini, jadi item ini tidak boleh disimpulkan "semua sumber sama"
 * yang berarti tidak ada yang perlu diputuskan.
 */
function needsResearcherDecision(item) {
  return sourceCodes().some((code) => {
    const review = item.reviews[code];
    return review?.decision === "flag_outlier";
  });
}

function renderSourceCard(item, code, chosen, compact = false) {
  const isGen = code === "Gen";
  const reviewer = isGen ? null : state.payload.reviewers.find((candidate) => candidate.code === code);
  const review = isGen ? null : item.reviews[code];
  const preview = isGen
    ? {
        final_text: item.text,
        final_label: item.label,
        final_group: item.group,
        final_confusable_with: item.confusable_with ?? null,
        changed_fields: [],
        warnings: [],
      }
    : item.previews[code];
  const isSelected = chosen === code;
  const hasDecision = isGen || Boolean(review);
  const keyHint = sourceCodes().indexOf(code) + 1;

  const decisionText = isGen ? "Data saat ini" : (DECISION_LABEL[review?.decision] ?? "Tidak ada keputusan");
  const subParts = [];
  if (!isGen) {
    subParts.push(`<span class="src-model" title="${escapeHtml(reviewer?.reviewer ?? "")}">${escapeHtml(reviewer?.reviewer ?? code)}</span>`);
    if (reviewer?.generator_is_reviewer) subParts.push(`<span class="src-tag">Self-check</span>`);
    if (review?.severity && review.severity !== "none") {
      subParts.push(`<span class="src-severity">${escapeHtml(SEVERITY_LABEL[review.severity] ?? review.severity)}</span>`);
    }
  }

  let body = "";
  if (!hasDecision || !preview) {
    body = `<p class="no-change">Reviewer ini tidak memutuskan item ini.</p>`;
  } else if (preview.changed_fields.length === 0) {
    // Kartu Gen menampilkan data yang akan dipakai kalau dipilih. Teksnya
    // tidak diulang karena sudah jadi pertanyaan utama di atas.
    if (isGen) {
      body = `<div class="diff-row">
        <span class="diff-label">Label</span>
        <div class="diff-inline">
          <span class="to">${escapeHtml(item.label)}</span>
          <span class="arrow">&middot;</span>
          <span class="from">${escapeHtml(item.group)}</span>
        </div>
      </div>
      ${item.confusable_with ? `<div class="diff-row">
        <span class="diff-label">Mudah tertukar</span>
        <div class="diff-inline"><span class="from">${escapeHtml(item.confusable_with)}</span></div>
      </div>` : ""}`;
    }
    // Reviewer yang tidak mengubah apa pun tidak perlu kalimat lagi,
    // kepala kartu sudah menyebut keputusannya. Alasannya yang jadi isi.
  } else {
    const rows = [];
    if (preview.changed_fields.includes("text")) {
      rows.push(`<div class="diff-row"><span class="diff-label">Teks baru</span><div class="diff-text">${escapeHtml(preview.final_text)}</div></div>`);
    }
    if (preview.changed_fields.includes("label")) {
      rows.push(`<div class="diff-row"><span class="diff-label">Label</span><div class="diff-inline"><span class="from">${escapeHtml(item.label)}</span><span class="arrow">&rarr;</span><span class="to">${escapeHtml(preview.final_label)}</span></div></div>`);
    }
    if (preview.changed_fields.includes("group")) {
      rows.push(`<div class="diff-row"><span class="diff-label">Group</span><div class="diff-inline"><span class="from">${escapeHtml(item.group)}</span><span class="arrow">&rarr;</span><span class="to">${escapeHtml(preview.final_group)}</span></div></div>`);
    }
    if (preview.changed_fields.includes("confusable_with")) {
      rows.push(`<div class="diff-row"><span class="diff-label">Mudah tertukar</span><div class="diff-inline"><span class="from">${escapeHtml(item.confusable_with ?? "-")}</span><span class="arrow">&rarr;</span><span class="to">${escapeHtml(preview.final_confusable_with ?? "-")}</span></div></div>`);
    }
    body = rows.join("");
  }

  const warnings = (preview?.warnings ?? [])
    .map((warning) => `<p class="warn-line">${escapeHtml(warning)}</p>`)
    .join("");

  // Alasan yang hanya mengulang keputusan tidak ditampilkan.
  const reason = isInformativeReason(review?.reason) ? review.reason : "";

  // Reviewer yang menerima item tanpa perubahan tetap punya isi yang bisa
  // dibandingkan: field yang dia rekomendasikan. Tanpa ini kartu kosong
  // dan researcher tidak bisa melihat reviewer mana yang berbeda.
  if (!body && !isGen && hasDecision && preview) {
    const recommended = [];
    if (preview.final_label && preview.final_label !== item.label) {
      recommended.push(["Label", preview.final_label]);
    }
    if (preview.final_group && preview.final_group !== item.group) {
      recommended.push(["Group", preview.final_group]);
    }
    if (preview.final_confusable_with && preview.final_confusable_with !== item.confusable_with) {
      recommended.push(["Mudah tertukar", preview.final_confusable_with]);
    }
    if (recommended.length > 0) {
      body = recommended
        .map(
          ([label, value]) =>
            `<div class="diff-row"><span class="diff-label">${escapeHtml(label)}</span>` +
            `<div class="diff-inline"><span class="to">${escapeHtml(value)}</span></div></div>`,
        )
        .join("");
    } else if (!compact) {
      // Tidak ada yang berbeda dari data saat ini, tapi reviewer tetap
      // menyatakan fields apa yang dia setujui. Itu yang dibandingkan
      // researcher dengan reviewer lain.
      body = `<div class="diff-row">
        <span class="diff-label">Disetujui</span>
        <div class="diff-inline">
          <span class="to">${escapeHtml(preview.final_label)}</span>
          <span class="arrow">&middot;</span>
          <span class="from">${escapeHtml(preview.final_group)}</span>
          ${preview.final_confusable_with ? `<span class="arrow">&middot;</span><span class="from">${escapeHtml(preview.final_confusable_with)}</span>` : ""}
        </div>
      </div>`;
    }
  }

  const accessibleName = isGen
    ? "Gen, data saat ini"
    : `${code}, ${reviewer?.reviewer ?? ""}, ${decisionText}${review?.severity && review.severity !== "none" ? `, ${SEVERITY_LABEL[review.severity] ?? review.severity}` : ""}${isSelected ? ", dipilih" : ""}`;

  return `
    <article class="source-card${isSelected ? " is-selected" : ""}${hasDecision ? "" : " is-disabled"}"
      data-source="${escapeHtml(code)}" role="radio" aria-checked="${isSelected ? "true" : "false"}"
      tabindex="${hasDecision ? "0" : "-1"}" aria-label="${escapeHtml(accessibleName)}">
      <div class="src-head">
        <span class="src-key" title="Pintasan ${keyHint}">${keyHint}</span>
        <span class="src-code">${escapeHtml(code)}</span>
        ${decisionText ? `<span class="src-decision">${escapeHtml(decisionText)}</span>` : ""}
        ${isSelected ? `<span class="src-chosen">Dipilih</span>` : ""}
      </div>
      ${subParts.length > 0 ? `<div class="src-sub">${subParts.join("")}</div>` : ""}
      ${body || warnings ? `<div class="src-body">${body}${warnings}</div>` : ""}
      ${reason ? `<p class="src-reason">${escapeHtml(reason)}</p>` : ""}
    </article>`;
}

function isInformativeReason(reason) {
  if (!reason) return false;
  const normalized = reason.trim().toLowerCase();
  if (normalized.length < 45) return false;
  if (normalized.startsWith("label, group, dan gaya sesuai definisi")) return false;
  if (normalized === "tanpa perubahan dari reviewer.") return false;
  return true;
}

function wireSourceCards(item) {
  for (const card of el("source-grid").querySelectorAll(".source-card")) {
    const code = card.dataset.source;
    if (card.classList.contains("is-disabled")) continue;
    card.addEventListener("click", () => chooseSource(item.id, code));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        chooseSource(item.id, code);
      }
    });
  }
}

/* Menyimpan pilihan dan catatan */

function noteFor(itemId) {
  if (itemId === state.currentId) return el("note-input").value;
  if (state.noteDrafts.has(itemId)) return state.noteDrafts.get(itemId);
  return state.payload.decisions[itemId]?.human_note ?? "";
}

async function saveDecision(itemId, code, note) {
  if (state.readOnly) {
    throw new Error("Batch ini terkunci.");
  }
  const response = await fetch(`/v1/review-board/${encodeURIComponent(state.batch)}/decision`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ item_id: itemId, chosen_source: code, human_note: note }),
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    const error = new Error(body.message ?? `Server menjawab ${response.status}`);
    error.status = response.status;
    throw error;
  }
  const result = await response.json();
  state.payload.decisions[itemId] = {
    chosen_source: result.chosen_source ?? "",
    human_note: note,
  };
  state.noteDrafts.delete(itemId);
}

async function chooseSource(itemId, code, options = {}) {
  if (isLocked() || state.readOnly) {
    showToast("Batch ini terkunci. Buka kuncinya dulu kalau ingin mengubah.");
    return;
  }
  if (state.saving) return;
  const previous = chosenOf(itemId);
  if (code !== null && code === previous) return;

  state.saving = true;
  setSaveStatus("saving", "Menyimpan...");
  const wasUndecided = !previous;
  const fromIndex = state.visible.findIndex((item) => item.id === itemId);
  try {
    await saveDecision(itemId, code, noteFor(itemId));
    setSaveStatus("saved", "Tersimpan");
    state.lastUndo = { itemId, previous: previous || null };
    if (!options.fromUndo) {
      showToast(code ? `Item ${shortId(itemId)}: dipilih ${code}.` : `Item ${shortId(itemId)}: pilihan dikosongkan.`, { undo: true });
    }
    state.saving = false;

    if (options.fromUndo) {
      selectItem(itemId);
      render();
      return;
    }

    if (wasUndecided && code !== null) {
      const target = findAdvanceTarget(fromIndex);
      if (target === null) {
        const c = counts();
        if (c.pending === 0) {
          showToast(`Semua ${c.total} item sudah diputuskan.`);
        }
        selectItem(itemId);
        render();
        return;
      }
      selectItem(target);
      render();
      const text = el("item-text");
      if (text) text.focus({ preventScroll: true });
      return;
    }

    selectItem(itemId);
    render();
  } catch (error) {
    state.saving = false;
    if (error?.status === 409) {
      state.readOnly = true;
      if (state.payload?.human_review) state.payload.human_review.unlocked = false;
      setSaveStatus("", "");
      showToast("Batch ini terkunci. Buka kuncinya dulu kalau ingin mengubah.");
      render();
      return;
    }
    setSaveStatus("error", "Gagal menyimpan, coba lagi");
    showToast(`Gagal menyimpan item ${shortId(itemId)}.`);
  }
}

function findAdvanceTarget(fromIndex) {
  const items = state.visible;
  if (items.length === 0 || fromIndex < 0) return null;
  for (let offset = 1; offset <= items.length; offset++) {
    const index = (fromIndex + offset) % items.length;
    if (!isDecided(items[index].id)) return items[index].id;
  }
  return null;
}

async function undo() {
  const entry = state.lastUndo;
  if (!entry) return;
  state.lastUndo = null;
  hideToast();
  await chooseSource(entry.itemId, entry.previous, { fromUndo: true });
}

let noteTimer = null;
function scheduleNoteSave(itemId) {
  setNoteStatus("Menyimpan...", "saving");
  if (noteTimer) clearTimeout(noteTimer);
  noteTimer = setTimeout(() => flushNote(itemId), 600);
}

async function flushNote(itemId) {
  const value = noteFor(itemId);
  const existing = state.payload.decisions[itemId];
  if ((existing?.human_note ?? "") === value && !state.noteDrafts.has(itemId)) return;
  try {
    await saveDecision(itemId, existing?.chosen_source || null, value);
    setNoteStatus("Catatan tersimpan", "saved");
    setSaveStatus("saved", "Tersimpan");
  } catch {
    setNoteStatus("Gagal menyimpan catatan", "error");
    setSaveStatus("error", "Gagal menyimpan, coba lagi");
  }
}

function setNoteStatus(text, stateName) {
  const target = el("note-status");
  target.textContent = text;
  if (stateName) target.dataset.state = stateName;
}

let saveStatusTimer = null;
function setSaveStatus(stateName, text) {
  const target = el("save-status");
  target.dataset.state = stateName;
  target.textContent = text;
  if (saveStatusTimer) clearTimeout(saveStatusTimer);
  if (stateName === "saved" && text) {
    saveStatusTimer = setTimeout(() => {
      if (target.dataset.state === "saved") target.textContent = "";
    }, 1800);
  }
}

/* Toast */

let toastTimer = null;

function showToast(message, options = {}) {
  el("toast-text").textContent = message;
  // Tombol urungkan hanya muncul kalau memang ada perubahan yang bisa dibatalkan.
  el("toast-undo").hidden = options.undo !== true;
  el("toast").hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, 6000);
}

function hideToast() {
  el("toast").hidden = true;
  if (toastTimer) clearTimeout(toastTimer);
}

/* Panel filter, antrean, dan tema */

function setFilterPanel(open) {
  el("filter-panel").hidden = !open;
  el("filter-toggle").setAttribute("aria-expanded", open ? "true" : "false");
  document.body.classList.toggle("filter-open", open);
}

function clearFilters() {
  state.filters.search = "";
  state.filters.labels.clear();
  state.filters.group = "";
  state.filters.grounding = "";
  state.filters.source = "";
  state.filters.attention = false;
  el("search-input").value = "";
  el("filter-group").value = "";
  el("filter-grounding").value = "";
  el("filter-source").value = "";
  el("filter-attention").checked = false;
  for (const chip of document.querySelectorAll("#label-chips .chip")) {
    chip.setAttribute("aria-pressed", "false");
  }
  render();
}

function setQueueTab(tab) {
  if (tab === "all") {
    state.filters.source = "";
    state.filters.attention = false;
  } else if (tab === "undecided") {
    state.filters.source = "__undecided__";
    state.filters.attention = false;
  } else if (tab === "attention") {
    state.filters.attention = true;
    state.filters.source = "";
  }
  el("filter-source").value = state.filters.source;
  el("filter-attention").checked = state.filters.attention;
  render();
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const dark = theme === "dark";
  el("theme-toggle").textContent = dark ? "Terang" : "Gelap";
  el("theme-toggle").setAttribute("aria-pressed", dark ? "true" : "false");
}

function restorePreferences() {
  restoreDataHighlights();
  const theme = localStorage.getItem("board-theme");
  if (theme === "dark" || theme === "light") {
    applyTheme(theme);
  } else if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
    applyTheme("dark");
  } else {
    applyTheme("light");
  }

  // Mode default selalu review, karena mode review satu-satunya yang bisa
  // mengubah data. Mode disimpan supaya prefs tetap sama setelah reload,
  // tapi mode data hanya dipakai kalau batch-nya memang siap.
  const savedMode = localStorage.getItem("board-mode");
  document.documentElement.dataset.mode = "review";
  state.mode = "review";
  el("mode-review").setAttribute("aria-checked", "true");
  el("mode-data").setAttribute("aria-checked", "false");
  if (savedMode === "data") {
    pendingMode = "data";
  }

  // Di lebar sempit antrean adalah overlay, jadi tertutup secara default
  // dan dibuka lewat tombol Antrean. Berlaku untuk pointer halus juga,
  // misalnya jendela desktop yang dipersempit.
  const narrow = window.matchMedia?.("(max-width: 900px)");
  if (narrow?.matches) {
    document.body.classList.add("queue-collapsed");
  }
  const onNarrowChange = (event) => {
    if (event.matches) document.body.classList.add("queue-collapsed");
  };
  if (narrow?.addEventListener) narrow.addEventListener("change", onNarrowChange);
  else if (narrow?.addListener) narrow.addListener(onNarrowChange);
}

/* Cek knowledge dari dalam item.
   Mode ini menggantikan kartu sumber di dalam panggung yang sama: pertanyaan
   tetap di atas, keputusan tiap sumber turun menjadi strip di kepala panel,
   daftar hasil di kiri dan pratinjau atau pembanding di kanan. Tutup atau
   kembali tidak pernah membuang kata kunci dan filter yang sedang dipakai. */

const kn = {
  open: false,
  forId: null,
  keywords: [],
  disabled: new Set(),
  scope: "all",
  routing: new Set(),
  topic: "",
  meta: null,
  result: null,
  previewId: null,
  previewDoc: null,
  compareIds: [],
  compareOpen: false,
  activeIndex: -1,
  seq: 0,
  hitCache: new Map(),
  lastEvidence: "",
  lastFocus: null,
  facetsOpen: false,
  focusList: false,
};

const KN_STOPWORDS = new Set([
  "ada", "adakah", "adalah", "akan", "aku", "anda", "apa", "apakah", "bagaimana",
  "bagi", "bahwa", "berbagai", "bisa", "boleh", "buat", "bukan", "cara", "dan",
  "dari", "dalam", "dapat", "dengan", "di", "ia", "ini", "ingin", "itu", "jadi",
  "jika", "juga", "kalau", "kamu", "kami", "kapan", "karena", "ke", "kemana",
  "kenapa", "kepada", "kita", "lagi", "lain", "lalu", "maka", "mana", "masih",
  "mau", "melalui", "mengapa", "mengenai", "mereka", "minta", "mohon", "nya",
  "oleh", "pada", "para", "punya", "saat", "saja", "sama", "saya", "sebagai",
  "sebelum", "sedang", "seperti", "sesuai", "setelah", "siapa", "suatu", "sudah",
  "supaya", "tahu", "tanya", "tapi", "telah", "tentang", "tidak", "untuk", "ya",
  "yaitu", "yang", "berapa", "begitu", "belum", "bawah", "dimana", "kek", "kok",
  "sih", "toko",
]);

/**
 * Kata tanya yang tetap dipakai sebagai kata kunci.
 *
 * Ini kata yang menandai apa yang sebenarnya ditanyakan. Di knowledge
 * mereka justru muncul di bagian yang menjawab, jadi membuangnya membuat
 * sorotan kehilangan arah. "Siapa-well" directing ke nama orang,
 * "berapa" ke angka, "dimana" ke lokasi.
 */
const KN_QUESTION_WORDS = new Set([
  "apa", "apakah", "adakah", "siapa", "mana", "dimana", "kapan",
  "berapa", "mengapa", "kenapa", "bagaimana", "ke mana",
]);

/**
 * Warna highlight per kata kunci.
 *
 * Setiap kata kunci punya warna sendiri supaya dua highlight tidak pernah
 * tercampur. Warna sebuah kata tidak berubah antar dokumen, jadi "polinema"
 * yang disorot di satu knowledge disorot warna sama di knowledge lain.
 *
 * Urutan warna ditentukan oleh urutan kata kunci, bukan urutan kemunculan di
 * teks. Jadi daftar kata yang sama selalu menghasilkan warna yang sama,
 * walupun teksnya berbeda.
 */
/* Urutan warna mengikuti palet yang diukur di ruang OKLCH.
   Isian pucat hanya backing, pembeda utama ada di garis bawah yang
   jenuh. Jarak minimum antara dua slot yang bersebelahan 0,29, jadi
   dua kata yang sering muncul berdampingan tidak pernah tercampur. */
const KN_HL_COLORS = ["teal", "pink", "green", "red", "blue", "orange", "violet", "lime"];

/* Sorotan tersimpan memakai palet solid sendiri.
   Setiap frasa tersimpan punya warna sendiri, jadi dua frasa tidak
   pernah tercampur. Bentuknya blok solid, jadi berbeda dari kata
   pertanyaan yang isiannya pucat. */
const DATA_SAVED_HL_COLORS = ["sv-teal", "sv-red", "sv-green", "sv-blue", "sv-lime", "sv-pink"];

/**
 * Pasangan kata kunci dan indeks warnanya.
 *
 * Indeks warna ditentukan dari urutan kata kunci di panel, jadi warna kata
 * pertama selalu sama. Kata yang tidak ada di daftar tetap dapat warna,
 * hanya dilewati dalam urutan.
 */
function knColorMap(keywords) {
  const map = new Map();
  const list = (keywords ?? []).filter(Boolean);
  list.forEach((keyword, index) => {
    if (map.has(keyword)) return;
    map.set(keyword, KN_HL_COLORS[index % KN_HL_COLORS.length]);
  });
  return map;
}

/**
 * Frasa untuk disorot, lengkap dengan warnanya.
 *
 * Warna mengikuti urutan daftar, jadi warna sebuah frasa tidak bergeser
 * walupun teksnya berbeda. `search` dipakai untuk frasa yang dicari peneliti
 * sendiri, supaya tidak pernah bertabrakan dengan warna kata kunci.
 */
function knPhrases(words, colors = null) {
  const list = [...new Set((words ?? []).map((word) => String(word).trim()).filter(Boolean))];
  return list.map((word, index) => ({
    word,
    color: colors?.get(word.toLowerCase()) ?? knColorAt(index),
  }));
}

/** Warna untuk satu frasa, dipakai saat frasa itu ditambahkan ke daftar. */
function knColorAt(index) {
  return KN_HL_COLORS[index % KN_HL_COLORS.length];
}

function knKeywordsFor(item) {
  // Server sudah menghitung dua daftar berbeda. `search_keywords` sengaja
  // sempit supaya pencarian tidak mengembalikan semua dokumen. Kalau daftar
  // itu dipakai juga untuk menyorot, knowledge yang memuat kata penting
  // justru terlihat "tidak cocok dengan kata kunci". Penyorotan memakai
  // daftar lengkap, termasuk kata tanya, karena kata tanya menandai apa
  // yang sebenarnya ditanyakan.
  const highlight = item.highlight_keywords;
  const derived = Array.isArray(highlight) && highlight.length > 0
    ? [...new Set(highlight.map((value) => String(value).trim().toLowerCase()).filter(Boolean))]
    : finalKeywordsFor(item);
  if (derived.length > 0) return derived;
  return Array.isArray(item.search_keywords)
    ? [...new Set(item.search_keywords.map((value) => String(value).trim().toLowerCase()).filter(Boolean))]
    : [];
}

function knActiveKeywords() {
  return kn.keywords.filter((keyword) => !kn.disabled.has(keyword));
}

function knItem() {
  return state.payload?.items.find((candidate) => candidate.id === kn.forId) ?? currentItem();
}

function knUsedIds(item) {
  return item?.grounding?.knowledge_ids ?? [];
}

async function knLoadMeta() {
  if (kn.meta) return;
  try {
    const response = await fetch("/v1/knowledge/meta");
    if (response.ok) kn.meta = await response.json();
  } catch {
    kn.meta = null;
  }
}

function openKnowledge(item) {
  if (!item) return;
  kn.lastFocus = document.activeElement;
  kn.open = true;
  kn.forId = item.id;
  kn.keywords = knKeywordsFor(item);
  kn.disabled = new Set();
  kn.scope = "all";
  kn.routing = new Set();
  kn.topic = "";
  kn.result = null;
  kn.previewId = null;
  kn.previewDoc = null;
  kn.compareIds = [];
  kn.compareOpen = false;
  kn.activeIndex = -1;
  kn.lastEvidence = "";
  el("knowledge-panel").hidden = false;
  setKnFacetsOpen(false);
  el("focus-panel").classList.add("kn-mode");
  el("kn-body").classList.remove("kn-show-preview");
  renderKnDecisions(item);
  renderKnAll(item);
  knLoadMeta().then(() => {
    if (kn.open && kn.forId === item.id && !kn.result) renderKnFacets();
  });
  runKnSearch();
}

function closeKnowledge(restoreFocus) {
  if (!kn.open && el("knowledge-panel")?.hidden) return;
  kn.open = false;
  kn.seq += 1;
  const panel = el("knowledge-panel");
  if (panel) panel.hidden = true;
  el("focus-panel")?.classList.remove("kn-mode");
  el("kn-body")?.classList.remove("kn-show-preview");
  const opener = el("kn-open");
  if (restoreFocus && opener) opener.focus({ preventScroll: true });
  else if (restoreFocus && kn.lastFocus?.focus) kn.lastFocus.focus({ preventScroll: true });
}

function knBackOneLayer() {
  if (kn.compareOpen) {
    kn.compareOpen = false;
    renderKnPreviewSide();
    el("kn-body")?.classList.remove("kn-show-preview");
    knFocusActiveHit();
    return true;
  }
  if (kn.previewId) {
    kn.previewId = null;
    kn.previewDoc = null;
    renderKnPreviewSide();
    el("kn-body")?.classList.remove("kn-show-preview");
    knFocusActiveHit();
    return true;
  }
  return false;
}

function renderKnDecisions(item) {
  const chosen = chosenOf(item.id);
  const parts = sourceCodes().map((code) => {
    let label;
    if (code === "Gen") {
      label = `label ${item.label}`;
    } else {
      const review = item.reviews[code];
      const preview = item.previews[code];
      label = review ? (DECISION_LABEL[review.decision] ?? review.decision) : "tidak memutuskan";
      if (preview?.final_label && preview.final_label !== item.label) label += `, label ${preview.final_label}`;
    }
    return `<span class="kn-decision${chosen === code ? " is-chosen" : ""}"><b>${escapeHtml(code)}</b> ${escapeHtml(label)}${chosen === code ? ", dipilih" : ""}</span>`;
  });
  el("kn-decisions").innerHTML = parts.join("");
}

function knFacets() {
  return kn.result?.facets ?? kn.meta ?? { routing_topics: [], topics: [] };
}

function renderKnAll(item) {
  renderKnChips();
  renderKnScope(item);
  renderKnFacets();
  renderKnPreviewSide();
  const toggle = el("kn-compare-toggle");
  toggle.disabled = kn.compareIds.length !== 2;
  toggle.setAttribute("aria-pressed", kn.compareOpen ? "true" : "false");
  el("kn-compare-count").textContent = `${kn.compareIds.length}/2`;
  el("kn-open")?.setAttribute("aria-expanded", kn.open ? "true" : "false");
}

function updateKnChipsScroll() {
  const wrap = el("kn-chips");
  if (!wrap) return;
  const max = wrap.scrollWidth - wrap.clientWidth;
  wrap.classList.toggle("has-overflow-left", wrap.scrollLeft > 2);
  wrap.classList.toggle("has-overflow-right", max > 2 && wrap.scrollLeft < max - 2);
}

function renderKnChips() {
  const wrap = el("kn-chips");
  const missing = new Set(kn.result?.missing_tokens ?? []);
  const colors = knColorMap(kn.keywords);
  wrap.innerHTML = "";
  for (const keyword of kn.keywords) {
    // Warna badge sama dengan warna highlight di teks, jadi user bisa
    // mencocokkan kata di badge dengan sorotnya di knowledge.
    const color = colors.get(keyword);
    const on = !kn.disabled.has(keyword);
    const chip = document.createElement("span");
    chip.className = `kn-kw-chip${on ? "" : " is-off"}${on && missing.has(keyword) ? " is-missing" : ""}${on && color ? ` is-${color}` : ""}`;
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "kn-kw-toggle";
    toggle.setAttribute("aria-pressed", on ? "true" : "false");
    toggle.setAttribute("aria-label", on ? `Nonaktifkan kata kunci ${keyword}` : `Aktifkan kata kunci ${keyword}`);
    toggle.title = on ? `Nonaktifkan kata kunci ${keyword}` : `Aktifkan kata kunci ${keyword}`;
    const swatch = color
      ? `<span class="kn-kw-dot hl hl-${color}" aria-hidden="true"></span>`
      : "";
    toggle.innerHTML = `${swatch}<span>${escapeHtml(keyword)}</span>`;
    toggle.addEventListener("click", () => {
      if (kn.disabled.has(keyword)) kn.disabled.delete(keyword);
      else kn.disabled.add(keyword);
      runKnSearch();
    });
    chip.appendChild(toggle);
    if (on && missing.has(keyword)) {
      const note = document.createElement("span");
      note.className = "kn-match-note";
      note.title = "Kata ini tidak ada di knowledge mana pun";
      note.textContent = "tidak ada di knowledge";
      chip.appendChild(note);
    }
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "kn-kw-remove";
    remove.textContent = "x";
    remove.setAttribute("aria-label", `Hapus kata kunci ${keyword}`);
    remove.title = `Hapus ${keyword}`;
    remove.addEventListener("click", () => {
      kn.keywords = kn.keywords.filter((value) => value !== keyword);
      kn.disabled.delete(keyword);
      runKnSearch();
    });
    chip.appendChild(remove);
    wrap.appendChild(chip);
  }
  requestAnimationFrame(updateKnChipsScroll);
}

/* Status diringkas jadi jumlah hasil supaya tetap satu tinggi. Kalimat
   lengkapnya tetap ada di title dan untuk pembaca layar, jadi tidak ada
   informasi yang hilang. */
function knStatusText(data) {
  const item = knItem();
  const used = knUsedIds(item);
  const totalCorpus = kn.meta?.total ?? 75;
  const active = knActiveKeywords();
  const tokens = data.tokens ?? active;
  const scopeText = kn.scope === "item" ? `dari ${used.size} knowledge item ini` : `dari ${totalCorpus} knowledge`;
  const filterText = [
    kn.routing.size ? `label ${[...kn.routing].join(", ")}` : "",
    kn.topic ? `topik ${kn.topic}` : "",
  ].filter(Boolean).join(", ");
  const shown = data.hits.length;
  const total = data.total;
  const cut = shown < total ? `, ${total - shown} lagi tidak ditampilkan` : "";
  const short = active.length === 0
    ? `${shown} knowledge${kn.scope === "item" ? " item ini" : ""}${cut}`
    : `${shown} hasil${cut}`;
  const long = active.length === 0
    ? `${shown} knowledge${kn.scope === "item" ? " milik item ini" : ""} ditampilkan${filterText ? `, filter ${filterText}` : ""}. Urut judul.`
    : `${shown} hasil ${scopeText} untuk kata ${tokens.join(", ") || active.join(", ")}${filterText ? `, filter ${filterText}` : ""}.`;
  return { short, long };
}

function renderKnScope(item) {
  const used = knUsedIds(item);
  const total = kn.meta?.total ?? 75;
  el("kn-scope-all").setAttribute("aria-pressed", kn.scope === "all" ? "true" : "false");
  el("kn-scope-item").setAttribute("aria-pressed", kn.scope === "item" ? "true" : "false");
  el("kn-scope-all-count").textContent = String(total);
  el("kn-scope-item-count").textContent = String(used.length);
  const note = el("kn-scope-note");
  if (kn.scope === "item" && used.length === 0) {
    note.hidden = false;
    note.textContent = "Item ini tidak memakai knowledge apa pun, jadi cakupan ini kosong. Semua knowledge tetap bisa dicari lewat pilihan Semua knowledge.";
  } else if (kn.scope === "item") {
    note.hidden = false;
    note.textContent = `Hanya ${used.length} knowledge yang dipakai item ini: ${used.join(", ")}.`;
  } else {
    note.hidden = true;
    note.textContent = "";
  }
}

function renderKnFacets() {
  const facets = knFacets();
  const routingWrap = el("kn-routing-facets");
  routingWrap.innerHTML = "";
  for (const facet of facets.routing_topics ?? []) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `chip${facet.count === 0 ? " is-zero" : ""}`;
    const selected = kn.routing.has(facet.value);
    chip.setAttribute("aria-pressed", selected ? "true" : "false");
    chip.innerHTML = `${escapeHtml(facet.value)}<span class="chip-count">${facet.count}</span>`;
    chip.addEventListener("click", () => {
      if (kn.routing.has(facet.value)) kn.routing.delete(facet.value);
      else kn.routing.add(facet.value);
      runKnSearch();
    });
    routingWrap.appendChild(chip);
  }
  const topicWrap = el("kn-topic-facets");
  topicWrap.innerHTML = "";
  for (const facet of facets.topics ?? []) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `chip${facet.count === 0 ? " is-zero" : ""}`;
    chip.setAttribute("aria-pressed", kn.topic === facet.value ? "true" : "false");
    chip.innerHTML = `${escapeHtml(facet.value)}<span class="chip-count">${facet.count}</span>`;
    chip.addEventListener("click", () => {
      kn.topic = kn.topic === facet.value ? "" : facet.value;
      runKnSearch();
    });
    topicWrap.appendChild(chip);
  }
  const active = kn.routing.size + (kn.topic ? 1 : 0);
  const badge = el("kn-facet-count");
  if (badge) {
    badge.hidden = active === 0;
    badge.textContent = String(active);
  }
  renderKnActiveFilters();
}

/* Filter aktif tetap terlihat sebagai chip yang bisa dilepas. Letaknya di
   baris tambahan toolbar, bukan di dalam daftar, jadi tidak memakan area
   hasil dan chipnya tetap kelihatan saat panel filter ditutup. */
function renderKnActiveFilters() {
  const wrap = el("kn-active-filters");
  if (!wrap) return;
  const items = [];
  for (const value of kn.routing) items.push(["routing", value, `Label ${value}`]);
  if (kn.topic) items.push(["topic", kn.topic, `Topik ${kn.topic}`]);
  wrap.hidden = items.length === 0;
  wrap.innerHTML = "";
  for (const [kind, value, label] of items) {
    const chip = document.createElement("span");
    chip.className = "active-filter-chip";
    chip.innerHTML = `${escapeHtml(label)}<button type="button" aria-label="Hapus filter ${escapeHtml(label)}">x</button>`;
    chip.querySelector("button").addEventListener("click", () => {
      if (kind === "routing") kn.routing.delete(value);
      else kn.topic = "";
      runKnSearch();
    });
    wrap.appendChild(chip);
  }
  renderKnToolbarExtra();
}

/* Baris tambahan toolbar hanya muncul kalau ada isi: peringatan, filter
   aktif, atau catatan cakupan. Kalau tidak ada, baris ini hilang supaya
   tinggi toolbar tetap satu baris. */
function renderKnToolbarExtra() {
  const extra = el("kn-toolbar-extra");
  if (!extra) return;
  const alertBox = el("kn-alert");
  const filters = el("kn-active-filters");
  const scopeNote = el("kn-scope-note");
  const hasAlert = alertBox && !alertBox.hidden && alertBox.textContent.trim().length > 0;
  const hasFilters = filters && !filters.hidden && filters.childElementCount > 0;
  const hasNote = scopeNote && !scopeNote.hidden && scopeNote.textContent.trim().length > 0;
  extra.hidden = !(hasAlert || hasFilters || hasNote);
}

async function runKnSearch() {
  if (!kn.open) return;
  const seq = ++kn.seq;
  const item = knItem();
  renderKnChips();
  renderKnScope(item);
  el("kn-status").hidden = false;
  el("kn-status").textContent = "Mencari di knowledge...";
  const params = new URLSearchParams();
  params.set("q", knActiveKeywords().join(" "));
  // Minta seluruh korpus. Daftar digulir di dalam panel, jadi tidak ada
  // alasan memotong hasil di server.
  params.set("limit", "200");
  if (kn.routing.size > 0) params.set("routing", [...kn.routing].join(","));
  if (kn.topic) params.set("topic", kn.topic);
  const usedIds = knUsedIds(item);
  if (usedIds.length > 0) params.set("pin", usedIds.join(","));
  if (kn.scope === "item" && usedIds.length > 0) params.set("ids", usedIds.join(","));
  try {
    const response = await fetch(`/v1/knowledge/search?${params.toString()}`);
    if (!response.ok) throw new Error(`Server menjawab ${response.status}`);
    const data = await response.json();
    if (seq !== kn.seq || !kn.open) return;
    kn.result = data;
    for (const hit of data.hits) kn.hitCache.set(hit.id, hit);
    for (const hit of data.pinned ?? []) kn.hitCache.set(hit.id, hit);
    if (kn.activeIndex >= data.hits.length) kn.activeIndex = data.hits.length - 1;
    renderKnChips();
    renderKnFacets();
    renderKnResults(data);
    renderKnPreviewSide();
  } catch (error) {
    if (seq !== kn.seq) return;
    const statusBox = el("kn-status");
    const message = `Gagal mencari knowledge. ${describeFetchError(error)}`;
    statusBox.textContent = message;
    statusBox.title = message;
    el("kn-hits")?.querySelectorAll(".kn-hit").forEach((node) => node.remove());
    if (el("kn-pinned")) el("kn-pinned").hidden = true;
    el("kn-empty").hidden = true;
    renderKnToolbarExtra();
  }
}

/**
 * Sorot kata kunci di dalam teks.
 *
 * Setiap frasa disorot dengan warnanya sendiri supaya dua highlight tidak
 * tercampur jadi satu blok. Frasa boleh mengandung spasi, jadi "direktur
 * poli" disorot sebagai satu kesatuan.
 *
 * `phrases` adalah daftar `{ word, color }`. Frasa yang tumpang tindih
 * diselesaikan sekali untuk seluruh teks: frasa terpanjang menang, dan
 * frasa yang mulai di dalam frasa lain dilewati. Tanpa itu, frasa kedua
 * akan menimpa mark buatan frasa pertama dan hasilnya mark di dalam mark.
 */
function knHighlight(text, phrases) {
  // Frasa yang tumpang tindih harus diselesaikan sekali untuk seluruh teks.
  // Kalau tiap frasa diganti berurutan, frasa kedua akan menimpa mark yang
  // dibuat frasa pertama dan hasilnya jadi mark di dalam mark.
  const list = (phrases ?? [])
    .filter((entry) => entry?.word)
    .sort((a, b) => b.word.length - a.word.length);

  if (list.length === 0) return escapeHtml(text);

  const lower = text.toLowerCase();
  const ranges = [];
  for (const { word, color } of list) {
    const needle = word.toLowerCase();
    let at = lower.indexOf(needle);
    while (at !== -1) {
      ranges.push({ start: at, end: at + needle.length, color, order: ranges.length });
      at = lower.indexOf(needle, at + needle.length);
    }
  }
  if (ranges.length === 0) return escapeHtml(text);

  // Frasa terpanjang menang. Kalau dua frasa mulai di tempat yang sama,
  // yang sudah diurutkan lebih dulu yang dipakai.
  ranges.sort((a, b) => a.start - b.start || b.end - b.start - (a.end - a.start) || a.order - b.order);
  const taken = [];
  let cursor = 0;
  for (const range of ranges) {
    if (range.start < cursor) continue;
    taken.push(range);
    cursor = range.end;
  }

  let html = "";
  let last = 0;
  for (const range of taken) {
    html += escapeHtml(text.slice(last, range.start));
    html += `<mark class="hl hl-${range.color}">${escapeHtml(text.slice(range.start, range.end))}</mark>`;
    last = range.end;
  }
  html += escapeHtml(text.slice(last));
  return html;
}

function knSlotOf(id) {
  const index = kn.compareIds.indexOf(id);
  return index === -1 ? "" : String.fromCharCode(65 + index);
}



function knHitCard(hit, index, used, isPinned = false) {
  kn.hitCache.set(hit.id, hit);
  const slot = knSlotOf(hit.id);
  const card = document.createElement("div");
  // Tanda menyala berarti "dokumen ini yang sedang dipratinjau". Kalau
  // dokumen yang sama muncul di bagian pinned dan di daftar hasil, keduanya
  // menyala, karena itu satu dokumen yang sama, bukan dua dokumen berbeda.
  // Yang/User harus bisa lihat adalah bahwa mereka menunjuk isi yang sama.
  const isShown = hit.id === kn.previewId;
  card.className = `kn-hit${isShown ? " is-active" : ""}`;
  card.setAttribute("role", "listitem");
  const matchedCount = hit.matched_tokens?.length ?? 0;
  const activeCount = knActiveKeywords().length;
  const tokenTotal = kn.result?.tokens?.length ?? activeCount;
  let matchText = "";
  if (isPinned) {
    matchText = activeCount > 0 && matchedCount === 0
      ? "tidak cocok dengan kata kunci"
      : matchedCount > 0 ? `${matchedCount} kata cocok` : "";
  } else if (activeCount > 0) {
    matchText = matchedCount === tokenTotal && tokenTotal > 0
      ? `semua ${matchedCount} kata cocok`
      : `${matchedCount} kata cocok`;
  }
  card.innerHTML = `
    <div class="kn-hit-main">
      <span class="kn-hit-title">${escapeHtml(hit.title)}</span>
      <span class="kn-hit-meta">
        ${isPinned
          ? `<span class="kn-route">${escapeHtml((hit.routing_topics ?? []).join(", ") || hit.topic)}</span>`
          : `${(hit.routing_topics ?? []).map((route) => `<span class="kn-route">${escapeHtml(route)}</span>`).join("")}<span>topik ${escapeHtml(hit.topic)}</span>`}
        ${!isPinned && used.has(hit.id) ? `<span class="kn-used">Dipakai item ini</span>` : ""}
        ${slot ? `<span class="kn-slot-badge">Bandingan ${slot}</span>` : ""}
        ${!isPinned && matchText ? `<span class="kn-match-note" title="${escapeHtml(`${matchText}${hit.matched_tokens?.length ? `: ${hit.matched_tokens.join(", ")}` : ""}`)}">${escapeHtml(matchText)}</span>` : ""}
      </span>
      <span class="kn-snippet">${knHighlight(hit.snippet || hit.summary || "", knPhrases(hit.matched_tokens, knColorMap(kn.keywords)))}</span>
      ${hit.path ? `<span class="kn-hit-path">${escapeHtml(hit.path)}</span>` : ""}
      ${isPinned && matchText ? `<span class="kn-pinned-note">${escapeHtml(matchText)}</span>` : ""}
    </div>
    <div class="kn-hit-foot">
      <button type="button" class="top-button kn-compare-btn" data-kn-compare="${escapeHtml(hit.id)}" aria-pressed="${slot ? "true" : "false"}" aria-label="${slot ? `Lepas bandingan ${slot}` : `Bandingkan ${escapeHtml(hit.title)}`}">${slot ? `Lepas ${slot}` : "Banding"}</button>
    </div>
    <button type="button" class="kn-hit-open" data-kn-open="${escapeHtml(hit.id)}" aria-label="Pratinjau ${escapeHtml(hit.title)}"></button>`;
  // Tombol Bandingkan melayang di kanan atas kartu. Ditempatkan di dalam
  // kartu, bukan sebagai elemen terpisah, supaya tidak menambah tinggi.
  card.querySelector("[data-kn-open]").addEventListener("click", () => {
    // Klik kartu berarti memilih dokumen itu untuk dipratinjau. Indeks
    // fokus keyboard dibersihkan supaya hanya satu tanda menyala.
    if (!isPinned && index >= 0) kn.activeIndex = index;
    openKnPreview(hit.id);
  });
  card.querySelector("[data-kn-compare]").addEventListener("click", () => toggleKnCompare(hit));
  return card;
}

function renderKnPinned(data) {
  const section = el("kn-pinned");
  const list = el("kn-pinned-list");
  // Pada cakupan item ini isinya identik dengan daftar hasil, jadi tidak dirender terpisah.
  const pinned = kn.scope === "item" ? [] : (data.pinned ?? []);
  section.hidden = pinned.length === 0;
  list.innerHTML = "";
  if (pinned.length === 0) return;
  const used = new Set(knUsedIds(knItem()));
  for (const hit of pinned) {
    const item = document.createElement("li");
    item.appendChild(knHitCard(hit, -1, used, true));
    list.appendChild(item);
  }
}

function renderKnResults(data) {
  const wrap = el("kn-hits");
  const empty = el("kn-empty");
  const alertBox = el("kn-alert");
  const item = knItem();
  const used = new Set(knUsedIds(item));
  const totalCorpus = kn.meta?.total ?? 75;
  const tokens = data.tokens ?? knActiveKeywords();

  const filterText = [
    kn.routing.size ? `label ${[...kn.routing].join(", ")}` : "",
    kn.topic ? `topik ${kn.topic}` : "",
  ].filter(Boolean).join(", ");

  const status = knStatusText(data);
  const statusBox = el("kn-status");
  statusBox.textContent = status.short;
  statusBox.title = status.long;
  statusBox.setAttribute("aria-label", status.long);
  statusBox.hidden = false;
  const alerts = [];
  // Kata yang absen dari korpus harus dilaporkan selalu, termasuk saat
  // tidak ada hasil sama sekali. Kalau alert ini ikut disembunyikan saat
  // nol hasil, user kehilangan satu-satunya penjelasan kenapa daftarnya
  // kosong.
  if ((data.missing_tokens ?? []).length > 0) {
    const tail = data.hits.length > 0
      ? "Hasil di bawah hanya dari kata lain."
      : "Karena tidak ada kata lain yang dipakai, daftar ini kosong.";
    alerts.push(`<b>Kata yang tidak ada di ${totalCorpus} knowledge mana pun:</b> ${data.missing_tokens.map((token) => `<b>"${escapeHtml(token)}"</b>`).join(", ")}. ${tail}`);
  }
  if (data.relaxed) {
    alerts.push(`<b>Pencarian dilonggarkan.</b> Tidak ada knowledge yang memuat semua kata sekaligus. Ini hasil paling dekat, hanya sebagian kata yang cocok.`);
  }
  alertBox.hidden = alerts.length === 0;
  alertBox.innerHTML = alerts.join("<br>");

  renderKnPinned(data);

  wrap.innerHTML = "";
  data.hits.forEach((hit, index) => {
    const item = document.createElement("li");
    item.appendChild(knHitCard(hit, index, used, false));
    wrap.appendChild(item);
  });

  if (data.hits.length === 0) {
    empty.hidden = false;
    const missing = data.missing_tokens ?? [];
    let heading = "Tidak ada knowledge yang cocok";
    let detail;
    if (kn.scope === "item" && used.size === 0) {
      heading = "Item ini tidak memakai knowledge";
      detail = "Tidak ada knowledge yang terpetakan ke item ini, jadi cakupan ini pasti kosong. Pindah ke Semua knowledge untuk memeriksa apakah ada knowledge lain yang memuat kata kunci ini.";
    } else if (missing.length > 0 && missing.length === tokens.length) {
      detail = `Kata ${missing.map((token) => `"${token}"`).join(", ")} tidak ditemukan di satu pun dari ${totalCorpus} knowledge. Ini bukan daftar yang gagal dimuat. Kata itu memang tidak ada di korpus.`;
    } else if (filterText) {
      detail = `Tidak ada hasil untuk kata kunci ini dengan filter ${filterText}. Longgarkan filter, atau hapus atau nonaktifkan satu kata kunci dari chip di atas.`;
    } else {
      detail = "Tidak ada knowledge yang memuat kata kunci ini. Hapus atau nonaktifkan satu kata kunci dari chip, atau tambahkan kata lain yang lebih mungkin ada di knowledge.";
    }
    empty.innerHTML = `
      <h3>${escapeHtml(heading)}</h3>
      <p>${escapeHtml(detail)}</p>
      <button type="button" class="top-button" id="kn-empty-action">${kn.scope === "item" && used.size === 0 ? "Ke semua knowledge" : "Hapus filter label dan topik"}</button>`;
    el("kn-empty-action").addEventListener("click", () => {
      if (kn.scope === "item" && used.size === 0) {
        kn.scope = "all";
      } else {
        kn.routing.clear();
        kn.topic = "";
      }
      runKnSearch();
    });
  } else {
    empty.hidden = true;
    empty.innerHTML = "";
  }

  renderKnToolbarExtra();
  updateKnScrollFade();
}

/* Gradien di tepi bawah muncul kalau masih ada isi di bawah. Ini penanda
   bahwa daftar bisa digulir, tanpa menambah tinggi apa pun. */
function updateKnScrollFade() {
  const wrap = el("kn-results");
  const holder = el("kn-results-wrap");
  if (!wrap || !holder) return;
  const more = wrap.scrollHeight - wrap.clientHeight - wrap.scrollTop > 4;
  holder.dataset.more = more ? "true" : "false";
}

async function fetchKnDoc(id) {
  const response = await fetch(`/v1/knowledge/${encodeURIComponent(id)}`);
  if (!response.ok) throw new Error(`Knowledge ${id} menjawab ${response.status}`);
  return response.json();
}

async function openKnPreview(id) {
  kn.previewId = id;
  kn.compareOpen = false;
  el("kn-body").classList.add("kn-show-preview");
  renderKnPreviewSide();
  if (kn.result) renderKnResults(kn.result);
  try {
    kn.previewDoc = await fetchKnDoc(id);
  } catch {
    kn.previewDoc = kn.hitCache.get(id) ?? null;
  }
  if (kn.previewId !== id) return;
  renderKnPreviewSide();
  const back = el("kn-preview")?.querySelector(".kn-back");
  if (back) back.focus({ preventScroll: true });
}

function toggleKnCompare(hit) {
  const id = hit.id ?? hit;
  const cached = typeof hit === "object" ? hit : kn.hitCache.get(id);
  if (cached) {
    const previous = kn.hitCache.get(id);
    kn.hitCache.set(id, {
      ...previous,
      ...cached,
      matched_tokens: cached.matched_tokens?.length ? cached.matched_tokens : (previous?.matched_tokens ?? []),
    });
  }
  const at = kn.compareIds.indexOf(id);
  if (at !== -1) {
    kn.compareIds.splice(at, 1);
  } else if (kn.compareIds.length < 2) {
    kn.compareIds.push(id);
  } else {
    showToast("Pembanding penuh. Lepas salah satu bandingan lebih dulu.");
    return;
  }
  kn.lastEvidence = "";
  renderKnAll(knItem());
  if (kn.result) renderKnResults(kn.result);
  if (kn.compareIds.length === 2 && !kn.compareOpen) {
    // Tetap di daftar sampai owner menekan Bandandingkan. Slot sudah terisi.
  }
}

async function openKnCompare() {
  if (kn.compareIds.length !== 2) return;
  kn.compareOpen = true;
  kn.previewId = null;
  el("kn-body").classList.add("kn-show-preview");
  renderKnPreviewSide();
  const docs = await Promise.all(kn.compareIds.map(async (id) => {
    const cached = kn.hitCache.get(id);
    try {
      const doc = await fetchKnDoc(id);
      // Dokumen penuh dari server tidak membawa token yang cocok, ambil dari hit pencarian.
      return { ...doc, matched_tokens: doc.matched_tokens?.length ? doc.matched_tokens : (cached?.matched_tokens ?? []) };
    } catch {
      return cached ?? null;
    }
  }));
  kn.compareDocs = docs;
  if (!kn.compareOpen) return;
  renderKnPreviewSide();
  el("kn-compare-toggle").setAttribute("aria-pressed", "true");
  const back = el("kn-compare")?.querySelector(".kn-back");
  if (back) back.focus({ preventScroll: true });
}

function knDocMetaHtml(doc, item) {
  const used = new Set(knUsedIds(item));
  return `<div class="kn-doc-meta">
    ${(doc.routing_topics ?? []).map((route) => `<span class="kn-route">${escapeHtml(route)}</span>`).join("")}
    <span class="meta-chip">topik ${escapeHtml(doc.topic)}</span>
    ${used.has(doc.id) ? `<span class="kn-used">Dipakai item ini</span>` : ""}
    ${knSlotOf(doc.id) ? `<span class="kn-slot-badge">Bandingan ${knSlotOf(doc.id)}</span>` : ""}
    ${doc.freshness ? `<span class="meta-chip">${escapeHtml(doc.freshness)}</span>` : ""}
  </div>${doc.path ? `<div class="kn-doc-path"><span>Path file</span> <code>${escapeHtml(doc.path)}</code></div>` : ""}`;
}

/**
 * Ringkasan memakai sorotan yang sama dengan isi penuh.
 *
 * Ringkasan sering memuat kata kunci yang sama dengan isi, jadi kalau
 * ringkasan polos dan isi disorot, peneliti mencari kata itu di dua tempat
 * dengan hasil yang berbeda.
 */
function knDocSummaryHtml(doc, phrases) {
  const summary = doc.summary ?? "";
  if (!summary) return "";
  return `<p class="kn-doc-summary">${knHighlight(summary, phrases)}</p>`;
}

function knDocBodyHtml(doc) {
  const content = doc.content || doc.summary || doc.snippet || "";
  // Snippet memakai matched_tokens untuk menjelaskan hasil ranking. Pratinjau
  // dokumen memakai seluruh daftar query, sama seperti mode Data, supaya
  // keyword yang tidak masuk hasil strict tetap dapat diperiksa di isi penuh.
  const tokens = knActiveKeywords();
  const colors = knColorMap(kn.keywords);
  const phrases = knPhrases(tokens, colors);
  const paragraphs = String(content).split(/\n{1,}/).filter((part) => part.trim());
  return paragraphs.map((part) => `<p>${knHighlight(part.trim(), phrases)}</p>`).join("") || `<p>${knHighlight(content, phrases)}</p>`;
}

function renderKnPreviewSide() {
  const placeholder = el("kn-placeholder");
  const preview = el("kn-preview");
  const compare = el("kn-compare");
  const item = knItem();
  if (!placeholder || !preview || !compare) return;

  if (kn.compareOpen) {
    placeholder.hidden = true;
    preview.hidden = true;
    compare.hidden = false;
    const docs = kn.compareDocs ?? kn.compareIds.map((id) => kn.hitCache.get(id)).filter(Boolean);
    if (docs.length < 2) {
      compare.innerHTML = `<div class="kn-pane-head"><button type="button" class="top-button kn-back" id="kn-compare-back">&larr; Kembali ke hasil</button></div><p>Memuat dua knowledge untuk dibandingkan...</p>`;
    } else {
      const [a, b] = docs;
      const shared = (a.matched_tokens ?? []).filter((token) => (b.matched_tokens ?? []).includes(token));
      const overlap = shared.length > 0
        ? `Kedua knowledge sama-sama cocok dengan kata ${shared.map((token) => `"${escapeHtml(token)}"`).join(", ")} dari pencarian ini. Bacalah isi keduanya, label routing yang berbeda pada isi yang sama adalah yang sedang dicurigai.`
        : `Tidak ada kata pencarian yang cocok di kedua knowledge ini. Perbandingan ini memeriksa apakah isinya tumpang tindih di luar kata pencarian.`;
      compare.innerHTML = `
        <div class="kn-pane-head">
          <button type="button" class="top-button kn-back" id="kn-compare-back">&larr; Kembali ke hasil</button>
          <button type="button" class="top-button" id="kn-copy-compare">Salin bukti kedua knowledge</button>
        </div>
        <h2 style="margin:0 0 8px;font-size:18px;">Dua knowledge berdampingan</h2>
        <p class="kn-overlap">${overlap}</p>
        <div class="kn-compare-grid">
          ${docs.map((doc, index) => `
            <article class="kn-compare-doc">
              <h3>${escapeHtml(doc.title)}</h3>
              ${knDocMetaHtml(doc, item)}
              ${knWarnHtml(doc)}
              ${knDocSummaryHtml(doc, knPhrases(knActiveKeywords(), knColorMap(kn.keywords)))}
              <div class="kn-doc-text">${knDocBodyHtml(doc)}</div>
              <div class="kn-doc-foot"><span>Id ${escapeHtml(doc.id)}${index === 0 ? " (bandingan A)" : " (bandingan B)"}</span>${doc.source ? `<span>Sumber: <a href="${escapeHtml(doc.source)}" target="_blank" rel="noreferrer">${escapeHtml(doc.source)}</a></span>` : ""}</div>
            </article>`).join("")}
        </div>
        <details class="kn-evidence" id="kn-evidence-box" hidden>
          <summary>Teks bukti yang tersalin</summary>
          <textarea id="kn-evidence-text" readonly aria-label="Teks bukti"></textarea>
        </details>`;
      el("kn-compare-back")?.addEventListener("click", () => knBackOneLayer());
      el("kn-copy-compare")?.addEventListener("click", () => copyKnEvidence(docs));
    }
    if (!docs || docs.length < 2) {
      el("kn-compare-back")?.addEventListener("click", () => knBackOneLayer());
    }
    return;
  }

  compare.hidden = true;
  compare.innerHTML = "";

  if (!kn.previewId) {
    preview.hidden = true;
    preview.innerHTML = "";
    placeholder.hidden = false;
    const slotLine = el("kn-slot-line");
    if (kn.compareIds.length === 0) {
      slotLine.innerHTML = `<div class="kn-slot-row">Belum ada bandingan. Pilih Bandingkan pada dua hasil untuk membandingkan isinya.</div>`;
    } else {
      slotLine.innerHTML = kn.compareIds.map((id, index) => {
        const hit = kn.hitCache.get(id);
        return `<div class="kn-slot-row"><span class="kn-slot-badge">${String.fromCharCode(65 + index)}</span><span>${escapeHtml(hit?.title ?? id)}</span></div>`;
      }).join("") + (kn.compareIds.length === 1 ? `<div class="kn-slot-row">Pilih satu hasil lagi untuk mengisi bandingan B.</div>` : "");
    }
    return;
  }

  placeholder.hidden = true;
  preview.hidden = false;
  const doc = kn.previewDoc ?? kn.hitCache.get(kn.previewId);
  if (!doc) {
    preview.innerHTML = `<div class="kn-pane-head"><button type="button" class="top-button kn-back" id="kn-preview-back">&larr; Kembali ke hasil</button></div><p>Memuat knowledge...</p>`;
    el("kn-preview-back")?.addEventListener("click", () => knBackOneLayer());
    return;
  }
  const hit = kn.hitCache.get(doc.id);
  preview.innerHTML = `
    <div class="kn-pane-head">
      <button type="button" class="top-button kn-back" id="kn-preview-back">&larr; Kembali ke hasil</button>
      <button type="button" class="top-button" id="kn-preview-compare" aria-pressed="${knSlotOf(doc.id) ? "true" : "false"}">${knSlotOf(doc.id) ? `Lepas bandingan ${knSlotOf(doc.id)}` : "Bandingkan"}</button>
      <button type="button" class="primary-button" id="kn-copy-one" style="height:36px;">Salin bukti</button>
    </div>
    <h2>${escapeHtml(doc.title)}</h2>
    ${knDocMetaHtml(doc, item)}
    ${knWarnHtml(doc)}
    ${doc.summary
      ? knDocSummaryHtml(doc, knPhrases(knActiveKeywords(), knColorMap(kn.keywords)))
      : (hit?.snippet ? `<p class="kn-doc-summary">${knHighlight(hit.snippet, knPhrases(hit.matched_tokens?.length ? hit.matched_tokens : knActiveKeywords(), knColorMap(kn.keywords)))}</p>` : "")}
    <div class="kn-doc-text">${knDocBodyHtml(doc)}</div>
    <div class="kn-doc-foot">
      <span>Id ${escapeHtml(doc.id)}</span>
      ${doc.last_reviewed ? `<span>Terakhir ditinjau ${escapeHtml(doc.last_reviewed)}</span>` : ""}
      ${doc.source ? `<span>Sumber: <a href="${escapeHtml(doc.source)}" target="_blank" rel="noreferrer">${escapeHtml(doc.source)}</a></span>` : ""}
    </div>
    <details class="kn-evidence" id="kn-evidence-box" hidden>
      <summary>Teks bukti yang tersalin</summary>
      <textarea id="kn-evidence-text" readonly aria-label="Teks bukti"></textarea>
    </details>`;
  el("kn-preview-back")?.addEventListener("click", () => knBackOneLayer());
  el("kn-preview-compare")?.addEventListener("click", () => {
    toggleKnCompare(doc);
    renderKnPreviewSide();
  });
  el("kn-copy-one")?.addEventListener("click", () => copyKnEvidence([doc]));
}

function knEvidenceFor(docs) {
  const item = knItem();
  if (!item) return "";
  const lines = [];
  lines.push("Bukti review knowledge");
  lines.push(`Item: ${item.id}, label ${item.label}, group ${item.group}`);
  lines.push(`Pertanyaan: ${item.text}`);
  const activeKeywords = knActiveKeywords();
  const disabledKeywords = kn.keywords.filter((keyword) => kn.disabled.has(keyword));
  lines.push(`Kata kunci dicari: ${activeKeywords.join(", ") || "(semua knowledge)"}`);
  if (disabledKeywords.length > 0) {
    lines.push(`Kata kunci dinonaktifkan: ${disabledKeywords.join(", ")}`);
  }
  const chosen = chosenOf(item.id);
  lines.push(chosen ? `Dipilih peneliti: ${chosen}` : "Dipilih peneliti: belum");
  lines.push("Keputusan tiap sumber:");
  for (const code of sourceCodes()) {
    if (code === "Gen") {
      lines.push(`- Gen: data saat ini, label ${item.label}`);
    } else {
      const review = item.reviews[code];
      const preview = item.previews[code];
      const reviewer = state.payload.reviewers.find((candidate) => candidate.code === code);
      if (!review) {
        lines.push(`- ${code} (${reviewer?.reviewer ?? code}): tidak memutuskan item ini`);
      } else {
        lines.push(`- ${code} (${reviewer?.reviewer ?? code}): ${DECISION_LABEL[review.decision] ?? review.decision}, label akhir ${preview?.final_label ?? item.label}${review.reason ? `. Alasan: ${review.reason}` : ""}`);
      }
    }
  }
  if (docs.length > 1) {
    lines.push("Dua knowledge dibandingkan karena dicurigai memuat informasi yang sama:");
  }
  for (const doc of docs) {
    const hit = kn.hitCache.get(doc.id);
    const excerpt = doc.content
      ? String(doc.content).replace(/\s+/g, " ").trim().slice(0, 700)
      : (hit?.snippet ?? doc.summary ?? "");
    lines.push(`Knowledge: ${doc.id}, "${doc.title}"`);
    lines.push(`Path file: ${doc.path || "-"}`);
    lines.push(`Label routing: ${(doc.routing_topics ?? []).join(", ") || "-"}, topik folder: ${doc.topic}`);
    if (hit?.matched_tokens?.length) lines.push(`Kata yang cocok dari pencarian: ${hit.matched_tokens.join(", ")}`);
    lines.push(`Kutipan: ${excerpt}`);
  }
  lines.push("Pertanyaan untuk agen: apakah label item ini didukung knowledge di atas, dan adakah dua knowledge yang isinya tumpang tindih? ");
  return lines.join("\n");
}

async function copyKnEvidence(docs) {
  const text = knEvidenceFor(docs);
  kn.lastEvidence = text;
  const box = el("kn-evidence-box");
  const area = el("kn-evidence-text");
  if (area) area.value = text;
  if (box) box.hidden = false;
  let copied = false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      copied = true;
    }
  } catch {
    copied = false;
  }
  if (!copied && area) {
    try {
      area.hidden = false;
      area.focus();
      area.select();
      copied = document.execCommand("copy");
    } catch {
      copied = false;
    }
  }
  showToast(copied ? "Bukti tersalin. Tempelkan ke agen LLM untuk ditanyakan." : "Teks bukti ditampilkan di bawah dokumen. Salin manual dari situ.");
  if (box) box.open = true;
}

function knFocusActiveHit() {
  const target = el("kn-hits")?.querySelectorAll("[data-kn-open]")[Math.max(0, kn.activeIndex)];
  if (target) target.focus({ preventScroll: true });
}

function knMoveActive(delta) {
  const buttons = [...(el("kn-hits")?.querySelectorAll("[data-kn-open]") ?? [])];
  if (buttons.length === 0) return;
  kn.activeIndex = Math.max(0, Math.min(buttons.length - 1, (kn.activeIndex < 0 ? 0 : kn.activeIndex) + delta));
  // Fokus keyboard ditandai terpisah dari dokumen yang dipratinjau, supaya
  // tidak ada dua tanda menyala sekaligus di daftar.
  buttons.forEach((button, index) => {
    button.closest(".kn-hit")?.classList.toggle("is-focused", index === kn.activeIndex);
  });
  buttons[kn.activeIndex].focus({ preventScroll: true });
  // Gulung ke tengah supaya kartu aktif tidak tertutup gradien tepi bawah.
  buttons[kn.activeIndex].scrollIntoView({ block: "center", behavior: "auto" });
  updateKnScrollFade();
}

/* Panel filter jadi popover. Membukanya tidak menambah tinggi area
   hasil, karena panelnya melayang di atas daftar. */
function setKnFacetsOpen(open) {
  const facets = el("kn-facets");
  const toggle = el("kn-facet-toggle");
  if (!facets || !toggle) return;
  facets.hidden = !open;
  toggle.setAttribute("aria-expanded", open ? "true" : "false");
  kn.facetsOpen = open;
}

/* Mode fokus daftar: pratinjau disembunyikan supaya daftar mendapat
   seluruh lebar. Ini jalan keluar ketika user mau memindai banyak hasil
   tanpa gangguan pratinjau. */
function setKnFocusList(on) {
  const body = el("kn-body");
  const toggle = el("kn-collapse");
  if (!body) return;
  body.classList.toggle("kn-focus-list", on);
  if (toggle) {
    toggle.setAttribute("aria-pressed", on ? "true" : "false");
    toggle.textContent = on ? "Tampilkan pratinjau" : "Fokus daftar";
  }
  kn.focusList = on;
}

/* Pemisah yang bisa digeser. Lebar daftar disimpan supaya pilihan user
   bertahan antar item dan antar muat ulang. */
const KN_SPLIT_MIN = 300;
const KN_SPLIT_MAX = 560;
const KN_SPLIT_DEFAULT = 400;

function knSplitValue() {
  const raw = Number(localStorage.getItem("board-kn-split"));
  if (!Number.isFinite(raw)) return KN_SPLIT_DEFAULT;
  return Math.min(KN_SPLIT_MAX, Math.max(KN_SPLIT_MIN, raw));
}

function setKnSplit(px) {
  const value = Math.min(KN_SPLIT_MAX, Math.max(KN_SPLIT_MIN, Math.round(px)));
  el("kn-body")?.style.setProperty("--kn-split", `${value}px`);
  localStorage.setItem("board-kn-split", String(value));
  el("kn-splitter")?.setAttribute("aria-valuenow", String(value));
}

function wireKnSplitter() {
  const splitter = el("kn-splitter");
  const body = el("kn-body");
  if (!splitter || !body) return;
  splitter.setAttribute("aria-valuemin", String(KN_SPLIT_MIN));
  splitter.setAttribute("aria-valuemax", String(KN_SPLIT_MAX));
  setKnSplit(knSplitValue());

  let dragging = false;
  splitter.addEventListener("pointerdown", (event) => {
    dragging = true;
    splitter.setPointerCapture(event.pointerId);
    event.preventDefault();
  });
  splitter.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    const box = body.getBoundingClientRect();
    setKnSplit(event.clientX - box.left);
  });
  const stop = (event) => {
    if (!dragging) return;
    dragging = false;
    splitter.releasePointerCapture?.(event.pointerId);
  };
  splitter.addEventListener("pointerup", stop);
  splitter.addEventListener("pointercancel", stop);
  splitter.addEventListener("dblclick", () => setKnSplit(KN_SPLIT_DEFAULT));

  splitter.addEventListener("keydown", (event) => {
    const step = event.shiftKey ? 48 : 16;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setKnSplit(knSplitValue() - step);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setKnSplit(knSplitValue() + step);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setKnFocusList(!kn.focusList);
    }
  });
}

function wireKnowledge() {
  el("kn-facet-toggle")?.addEventListener("click", () => {
    setKnFacetsOpen(!kn.facetsOpen);
  });
  el("kn-facet-close")?.addEventListener("click", () => {
    setKnFacetsOpen(false);
    el("kn-facet-toggle")?.focus({ preventScroll: true });
  });
  el("kn-collapse")?.addEventListener("click", () => setKnFocusList(!kn.focusList));
  el("kn-close")?.addEventListener("click", () => closeKnowledge(true));
  el("kn-compare-toggle")?.addEventListener("click", () => {
    if (kn.compareOpen) knBackOneLayer();
    else openKnCompare();
  });
  el("kn-scope-all")?.addEventListener("click", () => {
    if (kn.scope !== "all") { kn.scope = "all"; runKnSearch(); }
  });
  el("kn-scope-item")?.addEventListener("click", () => {
    if (kn.scope !== "item") { kn.scope = "item"; runKnSearch(); }
  });
  el("kn-add-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = el("kn-keyword-input");
    const value = input.value.trim().toLowerCase();
    if (!value) return;
    for (const part of value.split(/\s+/)) {
      const token = part.replace(/[^\p{L}\p{N}-]/gu, "");
      if (!token) continue;
      if (kn.disabled.has(token)) kn.disabled.delete(token);
      else if (!kn.keywords.includes(token)) kn.keywords.push(token);
    }
    input.value = "";
    runKnSearch();
    input.focus({ preventScroll: true });
    requestAnimationFrame(() => {
      const wrap = el("kn-chips");
      wrap?.lastElementChild?.scrollIntoView({ block: "nearest", inline: "nearest" });
      updateKnChipsScroll();
    });
  });
  el("kn-results")?.addEventListener("scroll", updateKnScrollFade, { passive: true });
  el("kn-chips")?.addEventListener("scroll", updateKnChipsScroll, { passive: true });
  el("kn-chips")?.addEventListener("wheel", (event) => {
    const wrap = event.currentTarget;
    if (!(wrap instanceof HTMLElement)) return;
    if (wrap.scrollWidth <= wrap.clientWidth) return;
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    event.preventDefault();
    wrap.scrollLeft += event.deltaY;
  }, { passive: false });
  window.addEventListener("resize", updateKnChipsScroll, { passive: true });
  document.addEventListener("click", (event) => {
    if (!kn.facetsOpen) return;
    const target = event.target;
    if (!(target instanceof Node)) return;
    if (el("kn-facets")?.contains(target) || el("kn-facet-toggle")?.contains(target)) return;
    setKnFacetsOpen(false);
  });
  wireKnSplitter();
}

/* Peristiwa */

function wireEvents() {
  wireKnowledge();
  let searchTimer = null;
  el("search-input").addEventListener("input", (event) => {
    if (searchTimer) clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.filters.search = event.target.value;
      render();
    }, 200);
  });

  el("filter-group").addEventListener("change", (event) => {
    state.filters.group = event.target.value;
    render();
  });
  el("filter-grounding").addEventListener("change", (event) => {
    state.filters.grounding = event.target.value;
    render();
  });
  el("filter-source").addEventListener("change", (event) => {
    state.filters.source = event.target.value;
    render();
  });
  el("filter-attention").addEventListener("change", (event) => {
    state.filters.attention = event.target.checked;
    render();
  });
  el("sort-select").addEventListener("change", (event) => {
    state.sort = event.target.value;
    render();
  });
  el("clear-filters").addEventListener("click", clearFilters);
  el("empty-clear").addEventListener("click", clearFilters);

  el("filter-toggle").addEventListener("click", () => {
    const panel = el("filter-panel");
    setFilterPanel(panel.hidden);
    if (!panel.hidden) el("search-input").focus();
  });
  el("filter-close").addEventListener("click", () => {
    setFilterPanel(false);
    el("filter-toggle").focus({ preventScroll: true });
  });
  el("filter-scrim").addEventListener("click", () => setFilterPanel(false));
  el("queue-scrim").addEventListener("click", () => document.body.classList.add("queue-collapsed"));

  for (const button of el("queue-tabs").querySelectorAll("[data-tab]")) {
    button.addEventListener("click", () => setQueueTab(button.dataset.tab));
  }
  el("queue-collapse").addEventListener("click", () => document.body.classList.add("queue-collapsed"));
  el("queue-reopen").addEventListener("click", () => document.body.classList.remove("queue-collapsed"));

  el("prev-btn").addEventListener("click", () => goRelative(-1));
  el("next-btn").addEventListener("click", () => goRelative(1));
  el("next-undecided-btn").addEventListener("click", () => nextUndecided("next"));
  el("toast-undo").addEventListener("click", undo);

  el("clear-choice").addEventListener("click", () => {
    if (state.currentId) chooseSource(state.currentId, null);
  });

  const noteInput = el("note-input");
  noteInput.addEventListener("input", () => {
    if (!state.currentId) return;
    state.noteDrafts.set(state.currentId, noteInput.value);
    scheduleNoteSave(state.currentId);
  });
  noteInput.addEventListener("blur", () => {
    if (state.currentId) flushNote(state.currentId);
  });
  noteInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      noteInput.blur();
    }
  });

  el("theme-toggle").addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme === "dark";
    const next = dark ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("board-theme", next);
  });

  el("reviewers-button").addEventListener("click", openReviewers);
  el("legend-button").addEventListener("click", () => openLegend());
  el("legend-dialog-close").addEventListener("click", () => el("legend-dialog").close());
  el("help-legend-button")?.addEventListener("click", () => {
    el("help-dialog").close();
    openLegend();
  });
  el("help-button").addEventListener("click", () => showDialog(el("help-dialog")));
  el("help-dialog-close").addEventListener("click", () => el("help-dialog").close());
  el("reviewer-dialog-close").addEventListener("click", () => el("reviewer-dialog").close());

  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element
      ? event.target.closest("[data-legend-target]")
      : null;
    if (!target) return;
    event.preventDefault();
    openLegend(target.getAttribute("data-legend-target") ?? "");
  });

  el("batch-select").addEventListener("change", (event) => {
    switchBatch(event.target.value);
  });

  el("mode-review").addEventListener("click", () => setMode("review"));
  el("mode-data").addEventListener("click", () => setMode("data"));

  el("data-search").addEventListener("input", (event) => setFinalSearch(event.target.value));
  el("data-label").addEventListener("change", (event) => setFinalLabel(event.target.value));

  el("batch-lock").addEventListener("click", async () => {
    const unlock = !isUnlocked();
    const message = unlock
      ? "Batch ini sudah divalidasi manusia. Membuka kunci berarti keputusan yang tercatat boleh diubah lagi.\n\nBuka kunci?"
      : "Tutup kunci batch ini? Setelah terkunci, keputusan tidak bisa diubah dari sini sampai dibuka lagi.";
    if (!window.confirm(message)) return;

    const button = el("batch-lock");
    button.disabled = true;
    try {
      const response = await fetch(`/v1/review-board/${encodeURIComponent(state.batch)}/access`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ unlocked: unlock }),
      });
      if (!response.ok) throw new Error(`Server menjawab ${response.status}`);
      if (state.payload?.human_review) state.payload.human_review.unlocked = unlock;
      state.readOnly = isLocked();
      render();
      showToast(unlock ? "Kunci dibuka. Keputusan bisa diubah." : "Batch dikunci lagi.");
    } catch (error) {
      showToast(`Gagal mengubah kunci. ${error instanceof Error ? error.message : String(error)}`);
    } finally {
      button.disabled = false;
    }
  });

  document.addEventListener("keydown", (event) => {
    if (document.querySelector("dialog[open]")) return;
    const target = event.target;
    const typing =
      target instanceof HTMLElement &&
      (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT");

    if (event.key === "Escape") {
      if (kn.open) {
        // Escape berlaku berlapis: popover filter, lalu pratinjau, lalu panel.
        if (kn.facetsOpen) {
          setKnFacetsOpen(false);
          el("kn-facet-toggle")?.focus({ preventScroll: true });
          return;
        }
        if (knBackOneLayer()) return;
        closeKnowledge(true);
        return;
      }
      hideToast();
      const wasFilterOpen = !el("filter-panel").hidden;
      setFilterPanel(false);
      if (wasFilterOpen && window.matchMedia?.("(max-width: 900px)").matches) {
        el("filter-toggle").focus({ preventScroll: true });
      }
      if (window.matchMedia?.("(max-width: 900px)").matches) {
        document.body.classList.add("queue-collapsed");
      }
      return;
    }
    if (kn.open) {
      if (event.ctrlKey || event.metaKey) {
        if (event.key.toLowerCase() === "k") { event.preventDefault(); closeKnowledge(true); }
        return;
      }
      if (typing) {
        if (event.key === "/" && target.id !== "kn-keyword-input") return;
        return;
      }
      if (event.key === "/") {
        event.preventDefault();
        el("kn-keyword-input")?.focus();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        knMoveActive(1);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        knMoveActive(-1);
      } else if (event.key.toLowerCase() === "c") {
        event.preventDefault();
        closeKnowledge(true);
      }
      return;
    }

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      const itemNow = currentItem();
      if (itemNow) openKnowledge(itemNow);
      return;
    }
    if (typing) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    // Mode data punya pintasan sendiri. Memilih sumber atau berpindah ke
    // item "yang belum" tidak ada artinya di sana, jadi pintasan itu tidak
    // dijalankan, dan tidak ada yang keliru terjadi.
    if (isDataMode()) {
      const keyData = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (event.key === "?" ) {
        event.preventDefault();
        showDialog(el("help-dialog"));
      } else if (event.key === "m") {
        event.preventDefault();
        setMode("review");
      } else if (event.key === "ArrowRight" || event.key === "ArrowDown" || keyData === "j") {
        event.preventDefault();
        goFinalRelative(1);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp" || keyData === "k") {
        event.preventDefault();
        goFinalRelative(-1);
      }
      return;
    }

    const item = currentItem();
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (event.key === "/") {
      event.preventDefault();
      setFilterPanel(true);
      el("search-input").focus();
    } else if (event.key === "?") {
      event.preventDefault();
      showDialog(el("help-dialog"));
    } else if (key === "m") {
      event.preventDefault();
      setMode("data");
    } else if (event.key === "1" || event.key === "2" || event.key === "3") {
      const codes = sourceCodes();
      const code = codes[Number(event.key) - 1];
      if (item && code && (code === "Gen" || item.reviews[code])) {
        event.preventDefault();
        chooseSource(item.id, code);
      }
    } else if (key === "0") {
      if (item && chosenOf(item.id)) {
        event.preventDefault();
        chooseSource(item.id, null);
      }
    } else if (event.key === "ArrowRight" || event.key === "ArrowDown" || key === "j") {
      event.preventDefault();
      goRelative(1);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp" || key === "k") {
      event.preventDefault();
      goRelative(-1);
    } else if (key === "n") {
      event.preventDefault();
      nextUndecided("next");
    } else if (key === "p") {
      event.preventDefault();
      nextUndecided("prev");
    } else if (key === "u") {
      undo();
    } else if (key === "c") {
      event.preventDefault();
      if (item) openKnowledge(item);
    }
  });
}

/* Mode data: baca isi final data.json.
   Mode ini read-only. Tidak ada kartu sumber, tidak ada kolom catatan, dan
   tidak ada tombol yang menulis apa pun. Batch hanya ditampilkan kalau
   keputusannya sudah lengkap dan sudah sama dengan data.json. */

const data = {
  search: "",
  label: "",
};

function isDataMode() {
  return state.mode === "data";
}

/** Batch yang sudah siap ditampilkan di mode data. */
function readyBatches() {
  return state.readiness.filter((entry) => entry.ready).map((entry) => entry.batch);
}

/**
 * Batch awal yang dibuka board.
 *
 * Kalau ada batch setelah batch terakhir yang selesai direview, buka batch
 * itu (batch yang sedang direview). Kalau tidak ada, buka batch terakhir yang
 * selesai direview. Kalau belum ada batch yang siap sama sekali, buka batch
 * pertama.
 */
function pickDefaultBatch() {
  const entries = [...state.readiness].sort((a, b) => a.batch.localeCompare(b.batch));
  if (entries.length === 0) return state.batch;
  let lastReadyIndex = -1;
  entries.forEach((entry, index) => {
    if (entry.ready) lastReadyIndex = index;
  });
  if (lastReadyIndex === -1) return entries[0].batch;
  const next = entries[lastReadyIndex + 1];
  return next ? next.batch : entries[lastReadyIndex].batch;
}

function currentFinalItem() {
  if (state.finalIndex < 0 || state.finalIndex >= state.finalVisible.length) return null;
  return state.finalVisible[state.finalIndex];
}

function finalVisibleItems() {
  if (!state.finalPayload) return [];
  let items = state.finalPayload.items;
  if (data.search) {
    const needle = data.search.toLowerCase();
    items = items.filter(
      (item) =>
        item.text.toLowerCase().includes(needle) ||
        item.label.toLowerCase().includes(needle) ||
        item.id.toLowerCase().includes(needle),
    );
  }
  if (data.label) items = items.filter((item) => item.label === data.label);
  return items;
}

async function loadReadiness() {
  try {
    const response = await fetch("/v1/final-batches");
    if (!response.ok) throw new Error(`Server menjawab ${response.status}`);
    const payload = await response.json();
    state.readiness = payload.batches ?? [];
  } catch {
    state.readiness = [];
  }
  renderModeBand();
}

async function loadFinalBatch(batch) {
  try {
    const response = await fetch(`/v1/final-batch/${encodeURIComponent(batch)}`);
    if (!response.ok) throw new Error(`Server menjawab ${response.status}`);
    state.finalPayload = await response.json();
  } catch {
    state.finalPayload = null;
  }
  // Kalau label pilihan tidak ada di batch ini, saringan dilepas. Daftar
  // dan kotak saringan harus selalu punya isi yang sama.
  const available = new Set((state.finalPayload?.items ?? []).map((item) => item.label));
  if (data.label && !available.has(data.label)) data.label = "";
  state.finalVisible = finalVisibleItems();
  state.finalIndex = state.finalVisible.length > 0 ? 0 : -1;
  state.finalId = currentFinalItem()?.id ?? null;
  state.dataPreviewId = null;
}

/**
 * Switch between the two modes.
 *
 * The mode changes the accent color, the band under the top bar, the title of
 * the browser tab, and the shape of the stage. Color alone is never the only
 * signal, so the band states the mode in words.
 */
async function setMode(mode) {
  if (mode === state.mode) return;
  if (mode === "data" && !readyBatches().includes(state.batch)) {
    showToast("Batch ini belum siap untuk mode data. Keputusannya belum lengkap atau belum sama dengan data.json.");
    return;
  }

  state.mode = mode;
  document.documentElement.dataset.mode = mode;
  localStorage.setItem("board-mode", mode);
  el("mode-review").setAttribute("aria-checked", mode === "review" ? "true" : "false");
  el("mode-data").setAttribute("aria-checked", mode === "data" ? "true" : "false");
  document.title = mode === "data" ? `Data final, ${state.batch}` : `Review dataset, ${state.batch}`;

  // Saringan mode data tidak boleh bocor ke mode review dan sebaliknya.
  // Isi kotak dan daftar ikut dikosongkan supaya yang tampil sama
  // dengan yang dibaca.
  resetFinalFilters();

  if (mode === "data") {
    closeKnowledge(false);
    setFilterPanel(false);
    await loadFinalBatch(state.batch);
    renderModeBand();
    render();
    showFirstKnowledge(currentFinalItem());
    return;
  }

  renderModeBand();
  render();
}

/** Kosongkan saringan mode data dan pratinjau knowledge yang menyertainya. */
function resetFinalFilters() {
  data.search = "";
  data.label = "";
  const search = el("data-search");
  if (search) search.value = "";
  const label = el("data-label");
  if (label) label.value = "";
  state.dataPreviewId = null;
  state.dataPreviewDoc = null;
  state.dataSearch = "";
  state.dataSearchHits = 0;
}

function renderModeBand() {
  const text = el("mode-band-text");
  if (!text) return;

  // Tombol mode data dimatikan kalau batch-nya belum siap, supaya tidak
  // ada tombol yang keliru dipakai. Pita mode tetap menjelaskan alasannya.
  const ready = readyBatches().includes(state.batch);
  el("mode-data").disabled = !ready;
  el("mode-data").title = ready
    ? "Mode data: baca hasil akhir yang sudah diputuskan, tanpa bisa mengubah"
    : "Batch ini belum siap untuk mode data. Keputusannya belum lengkap atau belum sama dengan data.json.";

  if (isDataMode()) {
    const payload = state.finalPayload;
    const count = payload ? `${payload.decided} dari ${payload.total} item` : "memuat";
    text.textContent = `Mode data. ${count} sudah diputuskan. Isi di bawah dibaca dari data.json, tidak ada yang bisa diubah di sini.`;
  } else if (!ready) {
    const entry = state.readiness.find((candidate) => candidate.batch === state.batch);
    const reason = entry?.note ?? "Batch ini belum siap untuk mode data.";
    text.textContent = `Mode review. Batch ini belum bisa dibaca di mode data: ${reason}`;
  } else {
    text.textContent = "Mode review. Bandingkan usulan tiap reviewer, lalu pilih satu sumber untuk setiap item.";
  }
}

/* Sorotan mode data.

   Ada tiga lapis sorotan:
   1. Kata dari pertanyaan item, warnanya mengikuti urutan kata.
   2. Frasa yang ditambahkan peneliti lewat Enter. Frasa ini bisa mengandung
      spasi, misalnya "direktur poli", dan warnanya sendiri.
   3. Teks yang sedang diketik di kotak cari. Warna ini sementara, karena
      teks itu belum disimpan.

   Lapis 1 dan 2 bisa dimatikan per item. Lapis 2 disimpan di localStorage
   supaya tidak hilang saat halaman dimuat ulang. Lapis 3 tidak disimpan,
   karena yang disimpan adalah frasa yang sudah di Enter. */

const DATA_HL_STORE = "board-data-highlights";

function dataHlKey(itemId) {
  return `${state.batch}::${itemId}`;
}

/** Frasa tersimpan untuk satu item. Bentuknya `{ word, on }`. */
function savedHighlightsFor(itemId) {
  return state.dataSavedHighlights.get(dataHlKey(itemId)) ?? [];
}

function persistDataHighlights() {
  try {
    const plain = {};
    for (const [key, value] of state.dataSavedHighlights) plain[key] = value;
    localStorage.setItem(DATA_HL_STORE, JSON.stringify(plain));
  } catch {
    // localStorage penuh atau diblokir. Sorotan tetap berjalan untuk sesi ini.
  }
}

function restoreDataHighlights() {
  try {
    const raw = localStorage.getItem(DATA_HL_STORE);
    if (!raw) return;
    const plain = JSON.parse(raw);
    if (!plain || typeof plain !== "object") return;
    for (const [key, value] of Object.entries(plain)) {
      if (!Array.isArray(value)) continue;
      const list = value
        .filter((entry) => entry && typeof entry.word === "string" && entry.word.trim())
        .map((entry) => ({ word: entry.word.trim(), on: entry.on !== false }));
      if (list.length) state.dataSavedHighlights.set(key, list);
    }
  } catch {
    // Data rusak di localStorage tidak boleh membuat board gagal dimuat.
  }
}

function setSavedHighlights(itemId, list) {
  if (list.length) state.dataSavedHighlights.set(dataHlKey(itemId), list);
  else state.dataSavedHighlights.delete(dataHlKey(itemId));
  persistDataHighlights();
}

/** Tambah satu frasa ke daftar sorotan item yang sedang dibaca. */
function addDataHighlight(raw) {
  const item = currentFinalItem();
  const word = String(raw ?? "").trim();
  if (!item || word.length < 2) return false;
  const list = savedHighlightsFor(item.id);
  const questionWords = finalKeywordsFor(item);
  if (questionWords.some((entry) => entry.toLowerCase() === word.toLowerCase())) {
    showToast(`"${word}" sudah ada sebagai kata dari pertanyaan.`);
    return false;
  }
  if (list.some((entry) => entry.word.toLowerCase() === word.toLowerCase())) {
    showToast(`"${word}" sudah ada di daftar sorot.`);
    return false;
  }
  setSavedHighlights(item.id, [...list, { word, on: true }]);
  return true;
}

function removeDataHighlight(word) {
  const item = currentFinalItem();
  if (!item) return;
  const list = savedHighlightsFor(item.id).filter((entry) => entry.word !== word);
  setSavedHighlights(item.id, list);
}

function toggleSavedHighlight(word) {
  const item = currentFinalItem();
  if (!item) return;
  const list = savedHighlightsFor(item.id).map((entry) =>
    entry.word === word ? { ...entry, on: !entry.on } : entry,
  );
  setSavedHighlights(item.id, list);
}

/**
 * Semua frasa untuk satu item, lengkap dengan warna dan keadaan nyala.
 *
 * Warna kata pertanyaan dihitung dari urutan daftar, jadi warnanya tidak
 * bergeser. Frasa tersimpan memakai palet cyan dan indigo, terpisah dari
 * palet kata pertanyaan, jadi lapisan sorotan mudah dibedakan.
 */
function dataPhrasesFor(item) {
  const muted = state.dataMuted.get(item?.id) ?? new Set();
  const questionWords = finalKeywordsFor(item);
  const colors = knColorMap(questionWords);
  const phrases = [];
  for (const word of questionWords) {
    phrases.push({
      word,
      color: colors.get(word) ?? "blue",
      on: !muted.has(word),
      origin: "question",
    });
  }
  const saved = savedHighlightsFor(item?.id);
  saved.forEach((entry, index) => {
    phrases.push({
      word: entry.word,
      color: DATA_SAVED_HL_COLORS[index % DATA_SAVED_HL_COLORS.length],
      on: entry.on,
      origin: "saved",
    });
  });
  return phrases;
}

/** Frasa yang sedang menyala, siap disorot di dalam knowledge. */
function activePhrasesFor(item) {
  const list = [];
  // Frasa yang sedang diketik ikut disorot supaya hasilnya terlihat
  // langsung, walupun belum disimpan.
  const typed = String(state.dataSearch ?? "").trim();
  if (typed.length >= 2) list.push({ word: typed, color: "search", on: true, origin: "typing" });
  list.push(...dataPhrasesFor(item).filter((entry) => entry.on));
  return list;
}

/** Nyalakan atau matikan satu kata dari pertanyaan. */
function toggleDataHighlight(word) {
  const item = currentFinalItem();
  if (!item) return;
  if (!state.dataMuted.has(item.id)) state.dataMuted.set(item.id, new Set());
  const muted = state.dataMuted.get(item.id);
  if (muted.has(word)) muted.delete(word);
  else muted.add(word);
  renderDataPanel();
}

/**
 * Pertanyaan dengan kata yang bisa diklik.
 *
 * Setiap kata penting jadi tombol. Klik menyalakan atau mematikan sorotan
 * kata itu di knowledge. Warna sorotan mengikuti warna kata, jadi yang
 * dinyalakan terlihat nyambung dengan badge di bawah.
 */
function finalQuestionHtml(item, phrases) {
  const words = phrases.filter((entry) => entry.origin === "question");
  if (words.length === 0) return escapeHtml(item.text);
  const text = String(item.text);
  const lower = text.toLowerCase();
  const isWordCharacter = (character) => Boolean(character && /[\p{L}\p{N}]/u.test(character));
  const ranges = [];
  for (const entry of words) {
    const needle = entry.word.toLowerCase();
    let at = lower.indexOf(needle);
    while (at !== -1) {
      const before = text[at - 1];
      const after = text[at + needle.length];
      if (!isWordCharacter(before) && !isWordCharacter(after)) {
        ranges.push({ start: at, end: at + needle.length, entry, order: ranges.length });
      }
      at = lower.indexOf(needle, at + needle.length);
    }
  }
  ranges.sort((a, b) => a.start - b.start || b.end - b.start - (a.end - a.start) || a.order - b.order);
  const taken = [];
  let cursor = 0;
  for (const range of ranges) {
    if (range.start < cursor) continue;
    taken.push(range);
    cursor = range.end;
  }
  let html = "";
  let last = 0;
  for (const range of taken) {
    const { entry } = range;
    const cls = entry.on ? `qw is-on hl-${entry.color}` : "qw";
    html += escapeHtml(text.slice(last, range.start));
    html += `<button type="button" class="${cls}" data-word="${escapeHtml(entry.word)}" aria-pressed="${entry.on ? "true" : "false"}" title="${entry.on ? "Matikan sorotan" : "Nyalakan sorotan"} kata ini">${escapeHtml(text.slice(range.start, range.end))}</button>`;
    last = range.end;
  }
  return html + escapeHtml(text.slice(last));
}

/** Daftar sorotan: kata pertanyaan plus frasa yang ditambahkan peneliti. */
function dataHighlightBarHtml(phrases) {
  if (phrases.length === 0) return "";
  const chips = phrases
    .map((entry) => {
      const state = entry.on ? "nyala" : "mati";
      const cls = entry.on ? `is-on hl-${entry.color}` : "";
      const title = entry.origin === "question"
        ? `Kata dari pertanyaan. Klik untuk ${entry.on ? "mematikan" : "menyalakan"}.`
        : `Frasa tersimpan. Klik untuk ${entry.on ? "mematikan" : "menyalakan"}.`;
      const remove = entry.origin === "saved"
        ? `<button type="button" class="data-hl-remove" data-hl-remove="${escapeHtml(entry.word)}" aria-label="Hapus sorotan ${escapeHtml(entry.word)}" title="Hapus dari daftar sorot">x</button>`
        : "";
      return `<span class="data-hl-chip ${cls}" data-hl-state="${state}"><button type="button" class="data-hl-toggle" data-hl-toggle="${escapeHtml(entry.word)}" aria-pressed="${entry.on ? "true" : "false"}" title="${escapeHtml(title)}">${escapeHtml(entry.word)}</button>${remove}</span>`;
    })
    .join("");
  return `<div class="data-hl-bar"><span class="data-hl-label">Sorot</span>${chips}</div>`;
}

function renderDataPanel() {
  const panel = el("data-panel");
  const item = currentFinalItem();
  panel.hidden = !isDataMode() || !item;
  if (panel.hidden) return;

  const phrases = dataPhrasesFor(item);
  el("data-text").innerHTML = finalQuestionHtml(item, phrases);

  const facts = [
    ["Label", `<code>${escapeHtml(item.label)}</code>`],
    ["Group", `<code>${escapeHtml(item.group)}</code>`],
    ["Gaya", `<code>${escapeHtml(item.style)}</code>`],
  ];
  if (item.confusable_with) {
    facts.push(["Mudah tertukar", `<code>${escapeHtml(item.confusable_with)}</code>`]);
  }
  facts.push(["ID", `<code>${escapeHtml(item.id)}</code>`]);
  el("data-meta").innerHTML = facts
    .map(([label, value]) => `<span class="meta-chip">${escapeHtml(label)} ${value}</span>`)
    .join("");
  el("data-facts").innerHTML = facts
    .map(
      ([label, value]) =>
        `<span class="data-fact-label">${escapeHtml(label)}</span><span class="data-fact-value">${value}</span>`,
    )
    .join("");

  const knowledgeBox = el("data-knowledge");
  const highlightBar = dataHighlightBarHtml(phrases);
  if (item.knowledge_ids.length === 0) {
    knowledgeBox.innerHTML =
      `<p class="data-knowledge-title">Knowledge</p>` +
      `<p class="data-kn-summary">Item ini memang tanpa knowledge, jadi tidak ada dokumen pendukung untuk ditampilkan.</p>` +
      highlightBar;
  } else {
    knowledgeBox.innerHTML =
      `<p class="data-knowledge-title">Knowledge yang menjawab</p>` +
      `<p class="data-kn-explainer">Routing label item: <code>${escapeHtml(item.label)}</code>. ID knowledge menunjuk dokumen. Path menunjukkan lokasi file. Topic menjelaskan isi dokumen. Routing knowledge menunjukkan label yang dapat memakai dokumen.</p>` +
      highlightBar +
      `<ul class="data-kn-list">${item.knowledge_ids
        .map(
          (id, index) => `
        <li class="data-kn-item${state.dataPreviewId === id ? " is-active" : ""}"${state.dataPreviewId === id ? ' aria-current="true"' : ""} data-kn-id="${escapeHtml(id)}">
          <div class="data-kn-head">
            <span class="data-kn-title">${escapeHtml(item.knowledge_titles[index] ?? id)}</span>
            <span class="data-kn-topic">Topic: ${escapeHtml(item.knowledge_topics[index] ?? "-")}</span>
          </div>
          <span class="data-kn-id">ID knowledge: ${escapeHtml(id)}</span>
          <span class="data-kn-path">Path: ${escapeHtml(item.knowledge_paths?.[index] ?? "-")}</span>
          <div class="data-kn-routing">${(item.knowledge_routing_topics[index] ?? []).map((route) => `<span>${escapeHtml(route)}</span>`).join("")}</div>
          ${state.dataPreviewId === id
            ? `<span class="data-kn-open-state">Sedang dibuka</span>`
            : `<button type="button" class="data-kn-open" data-open-kn="${escapeHtml(id)}">Buka isinya</button>`}
        </li>`,
        )
        .join("")}</ul>`;
    for (const button of knowledgeBox.querySelectorAll("[data-open-kn]")) {
      button.addEventListener("click", () => openFinalKnowledge(button.dataset.openKn));
    }
  }

  // Kata di pertanyaan bisa diklik untuk menyalakan atau mematikan sorotannya
  // di knowledge. Sorotan ikut berubah seketika.
  for (const button of el("data-text").querySelectorAll("[data-word]")) {
    button.addEventListener("click", () => toggleDataHighlight(button.dataset.word));
  }
  // Daftar sorotan: toggle menyalakan, x menghapus.
  for (const button of knowledgeBox.querySelectorAll("[data-hl-toggle]")) {
    button.addEventListener("click", () => {
      const word = button.dataset.hlToggle;
      const isQuestionWord = phrases.some((entry) => entry.origin === "question" && entry.word === word);
      if (isQuestionWord) toggleDataHighlight(word);
      else {
        toggleSavedHighlight(word);
        renderDataPanel();
      }
    });
  }
  for (const button of knowledgeBox.querySelectorAll("[data-hl-remove]")) {
    button.addEventListener("click", () => {
      removeDataHighlight(button.dataset.hlRemove);
      renderDataPanel();
    });
  }

  const savedInput = el("data-kn-search");
  if (savedInput) savedInput.value = state.dataSearch;

  renderFinalPreview();
}

/**
 * Show the knowledge that answers the item.
 *
 * The data mode has no separate "check knowledge" step, so the first
 * knowledge document opens by itself. Otherwise the right column stays empty
 * and the researcher has to click before seeing anything.
 */
async function showFirstKnowledge(item) {
  if (state.dataPreviewId || !item?.knowledge_ids?.length) return;
  const id = item.knowledge_ids[0];
  try {
    const response = await fetch(`/v1/knowledge/${encodeURIComponent(id)}`);
    if (!response.ok) throw new Error(`Server menjawab ${response.status}`);
    state.dataPreviewId = id;
    state.dataPreviewDoc = await response.json();
    // Daftar di kiri harus ikut menyala, jadi seluruh panel yang dirender
    // ulang, bukan hanya pratinjau di kanan.
    renderDataPanel();
  } catch {
    // A missing document is not worth a message. The list on the left still
    // shows the knowledge id.
  }
}

async function openFinalKnowledge(id) {
  try {
    const response = await fetch(`/v1/knowledge/${encodeURIComponent(id)}`);
    if (!response.ok) throw new Error(`Server menjawab ${response.status}`);
    const document_ = await response.json();
    state.dataPreviewId = id;
    state.dataPreviewDoc = document_;
    renderDataPanel();
  } catch (error) {
    showToast(`Gagal membuka knowledge. ${describeFetchError(error)}`);
  }
}

/**
 * Jelaskan kegagalan jaringan dalam bahasa yang bisa ditindaklanjuti.
 *
 * "Failed to fetch" dari browser tidak berguna. Penyebab yang paling umum
 * adalah server board sudah berhenti, jadi peneliti diberi tahu untuk
 * menyalakannya lagi.
 */
function describeFetchError(error) {
  const message = error instanceof Error ? error.message : String(error);
  if (/failed to fetch|networkerror|load failed/i.test(message)) {
    return "Server board tidak menjawab. Jalankan `npm run review:board` lalu muat ulang halaman.";
  }
  return message;
}

/**
 * Kata kunci dari pertanyaan item, untuk menyorot jawaban di knowledge.
 *
 * Mode data tidak memanggil LLM untuk merangkum jawaban. Yang dibutuhkan
 * peneliti adalah "di mana dalam knowledge ini jawabannya", dan penyoratan
 * kata memberi itu secara langsung. Kalau ringkasan LLM salah, peneliti
 * tetap harus membuka dokumen aslinya untuk memeriksa.
 *
 * Semua kata dari pertanyaan dipakai, bukan hanya beberapa. Kalau hanya
 * sebagian, sorotan jadi tidak lengkap dan peneliti kehilangan kata yang
 * sebenarnya menjawab. Kata tanya tetap dipakai karena menunjukkan jenis
 * jawaban yang dicari, sedangkan kata umum lain tetap dibuang.
 */
function finalKeywordsFor(item) {
  if (!item?.text) return [];
  // Server sudah menghitung daftar lengkapnya, termasuk kata tanya. Pakai
  // itu kalau ada, supaya mode data dan cek knowledge menyorot kata yang
  // sama persis.
  if (Array.isArray(item.highlight_keywords) && item.highlight_keywords.length > 0) {
    return [...new Set(item.highlight_keywords.map((value) => String(value).trim().toLowerCase()).filter(Boolean))];
  }
  const seen = new Set();
  const tokens = [];
  for (const raw of String(item.text).toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, " ").split(/\s+/)) {
    const token = raw.replace(/^-+|-+$/g, "");
    if (token.length < 3 || seen.has(token)) continue;
    // Kata tanya tetap dipakai karena menandai apa yang ditanyakan.
    if (!KN_QUESTION_WORDS.has(token) && KN_STOPWORDS.has(token)) continue;
    seen.add(token);
    tokens.push(token);
  }
  // Urutan panjang dulu supaya "jalur masuk" disorot sebelum "jalur", dan
  // supaya warna kata pertama tidak bergeser tergantung panjang pertanyaan.
  return tokens
    .map((token, index) => ({ token, index }))
    .sort((a, b) => b.token.length - a.token.length || a.index - b.index)
    .map((entry) => entry.token);
}

/**
 * Cari kata di dalam knowledge yang sedang dibaca.
 *
 * Hasil pencarian disorot dengan warna sendiri, terpisah dari warna kata
 * kunci dari pertanyaan. Jadi peneliti bisa punya dua lapis sorotan
 * sekaligus: kata dari pertanyaan dan kata yang dia cari sendiri.
 */
function setDataSearch(value) {
  state.dataSearch = value;
  const doc = state.dataPreviewDoc;
  const content = String(doc?.content ?? "").toLowerCase();
  const phrase = value.trim().toLowerCase();
  const hits = phrase.length < 2 ? 0 : (() => {
    let count = 0;
    let at = content.indexOf(phrase);
    while (at !== -1) {
      count += 1;
      at = content.indexOf(phrase, at + phrase.length);
    }
    return count;
  })();
  state.dataSearchHits = hits;
  // Jangan render ulang seluruh preview saat input berubah. Rendering ulang
  // membuat elemen input baru dan browser kehilangan fokus setelah satu huruf.
  updateFinalPreviewBody();
}

function updateFinalPreviewBody() {
  const body = el("data-preview-body");
  if (!body) return;
  const doc = state.dataPreviewDoc;
  const item = currentFinalItem();
  if (!doc || !item) return;
  const phrases = activePhrasesFor(item);
  const content = String(doc.content ?? "");
  body.innerHTML = content
    .split(/\n{1,}/)
    .filter((part) => part.trim())
    .map((part) => `<p>${knHighlight(part.trim(), phrases)}</p>`)
    .join("");
  const hits = el("data-preview-hits");
  if (hits) hits.textContent = state.dataSearchHits ? `${state.dataSearchHits} kemunculan` : "";
}

function renderFinalPreview() {
  const preview = el("data-preview");
  const placeholder = el("data-placeholder");
  const doc = state.dataPreviewDoc;
  if (!doc || state.dataPreviewId !== doc.id) {
    preview.hidden = true;
    preview.innerHTML = "";
    placeholder.hidden = false;
    return;
  }
  placeholder.hidden = true;
  preview.hidden = false;
  const meta = [];
  if (doc.path) meta.push(`Path: ${doc.path}`);
  if (doc.topic) meta.push(`Topik: ${doc.topic}`);
  const lastReviewed = doc.lastReviewed ?? doc.last_reviewed;
  const retrievedAt = doc.retrievedAt ?? doc.retrieved_at;
  const currentInfoWarning = doc.currentInfoWarning ?? doc.current_info_warning;
  if (lastReviewed) meta.push(`Diperiksa: ${lastReviewed}`);
  if (retrievedAt) meta.push(`Diambil: ${retrievedAt}`);

  // Kata yang disorot diambil dari pertanyaan item, jadi yang menyala
  // benar-benar bagian jawaban untuk pertanyaan itu. Kata yang dimatikan
  // peneliti tidak ikut disorot.
  const item = currentFinalItem();
  const phrases = dataPhrasesFor(item);
  const content = String(doc.content ?? "");
  const lowerContent = content.toLowerCase();

  // Kata yang dicari sendiri di dalam knowledge. Hasil pencarian juga
  // disorot, jadi peneliti bisa menyorot kata dari pertanyaan sekaligus
  // mencari kata lain di dokumen yang sama.
  // Legenda hanya memuat kata yang benar-benar ada di dokumen. Kalau kata
  // tidak muncul, legend akan membingungkan karena tidak ada sorot yang
  // cocok.
  const present = phrases.filter((entry) => entry.on && lowerContent.includes(entry.word.toLowerCase()));

  const legend = present.length
    ? `<div class="data-preview-legend">${present
    .map(
          (entry) =>
            `<span class="data-preview-key"><span class="hl hl-${entry.color}">${escapeHtml(entry.word)}</span></span>`,
        )
        .join("")}</div>`
    : "";

  const searchBar = `
    <div class="data-preview-search">
      <input type="search" id="data-kn-search" placeholder="Cari di dalam knowledge ini" aria-label="Cari kata di dalam knowledge ini" autocomplete="off" value="${escapeHtml(state.dataSearch ?? "")}">
      <span class="data-preview-hits" id="data-preview-hits">${state.dataSearchHits ? `${state.dataSearchHits} kemunculan` : ""}</span>
      <button type="button" class="data-preview-add" id="data-kn-add"${String(state.dataSearch ?? "").trim().length < 2 ? " disabled" : ""}>Tambah sorot</button>
    </div>`;

  preview.innerHTML = `
    <h3 class="data-preview-title">${escapeHtml(doc.title)}</h3>
    <div class="data-preview-meta">${meta.map((part) => `<span>${escapeHtml(part)}</span>`).join("")}</div>
    ${searchBar}
    ${legend}
    <div class="data-preview-body" id="data-preview-body"></div>
    <p class="data-preview-source">Sumber: ${escapeHtml(doc.source ?? "-")}${
      currentInfoWarning ? ` <strong>(berubah-ubah, periksa lagi di sumber)</strong> ${legendLink("legend-freshness")}` : ""
    }</p>`;

  const searchInput = el("data-kn-search");
  if (searchInput) {
    searchInput.addEventListener("input", (event) => {
      setDataSearch(event.target.value);
      const add = el("data-kn-add");
      if (add) add.disabled = String(event.target.value).trim().length < 2;
    });
    searchInput.addEventListener("keydown", (event) => {
      if (event.key !== "Enter") return;
      event.preventDefault();
      if (addDataHighlight(searchInput.value)) {
        searchInput.value = "";
        state.dataSearch = "";
        state.dataSearchHits = 0;
        renderDataPanel();
        el("data-kn-search")?.focus({ preventScroll: true });
      }
    });
  }
  const addButton = el("data-kn-add");
  if (addButton) {
    addButton.addEventListener("click", () => {
      const input = el("data-kn-search");
      if (input?.value && addDataHighlight(input.value)) {
        input.value = "";
        state.dataSearch = "";
        state.dataSearchHits = 0;
        renderDataPanel();
        el("data-kn-search")?.focus({ preventScroll: true });
      }
    });
  }
  // Isi body setelah input dan daftar sorotan dibuat, supaya pencarian
  // realtime memakai DOM yang sudah stabil.
  updateFinalPreviewBody();
}

function goFinalRelative(delta) {
  if (!state.finalVisible.length) return;
  const next = state.finalIndex + delta;
  if (next < 0 || next >= state.finalVisible.length) return;
  state.finalIndex = next;
  state.finalId = currentFinalItem()?.id ?? null;
  state.dataPreviewId = null;
  state.dataPreviewDoc = null;
  state.dataSearch = "";
  state.dataSearchHits = 0;
  render();
  showFirstKnowledge(currentFinalItem());
}

function setFinalSearch(value) {
  data.search = value;
  state.finalVisible = finalVisibleItems();
  state.finalIndex = state.finalVisible.length > 0 ? 0 : -1;
  state.finalId = currentFinalItem()?.id ?? null;
  state.dataPreviewId = null;
  state.dataPreviewDoc = null;
  state.dataSearch = "";
  state.dataSearchHits = 0;
  render();
}

function setFinalLabel(value) {
  data.label = value;
  state.finalVisible = finalVisibleItems();
  state.finalIndex = state.finalVisible.length > 0 ? 0 : -1;
  state.finalId = currentFinalItem()?.id ?? null;
  state.dataPreviewId = null;
  state.dataPreviewDoc = null;
  state.dataSearch = "";
  state.dataSearchHits = 0;
  render();
}

/* Mulai */

async function startBoard() {
  wireEvents();
  restorePreferences();
  await loadReadiness();
  state.batch = pickDefaultBatch();
  await loadBatchList();
  await load();
  if (pendingMode === "data" && readyBatches().includes(state.batch)) {
    pendingMode = null;
    await setMode("data");
    return;
  }
  pendingMode = null;
}

startBoard();
