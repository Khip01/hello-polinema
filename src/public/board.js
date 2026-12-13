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
};

const GROUNDING_LABEL = {
  grounded: "Terdukung",
  label_not_in_routing: "Label di luar routing",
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
    render();
    // A batch the researcher already finished keeps its recorded decisions.
    // The web app shows them but does not offer to change them.
    if (state.payload.human_review?.validated_by_human) {
      state.readOnly = true;
    } else {
      state.readOnly = false;
    }
    setSaveStatus("", "");
  } catch (error) {
    el("loading-state").hidden = true;
    el("focus-panel").hidden = true;
    el("stage-foot").hidden = true;
    const empty = el("empty-state");
    empty.hidden = false;
    el("empty-detail").textContent =
      `Gagal memuat board. ${error instanceof Error ? error.message : String(error)}`;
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
  state.batch = batch;
  state.currentId = null;
  state.currentIndex = -1;
  state.filters = { search: "", labels: new Set(), group: "", grounding: "", source: "", attention: false };
  state.noteDrafts.clear();
  state.lastUndo = null;
  state.readOnly = false;
  el("search-input").value = "";
  el("filter-group").value = "";
  el("filter-grounding").value = "";
  el("filter-source").value = "";
  el("filter-attention").checked = false;
  el("focus-panel").hidden = true;
  el("stage-foot").hidden = true;
  el("loading-state").hidden = false;
  el("empty-state").hidden = true;
  setSaveStatus("", "");
  await load();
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

function showDialog(dialog) {
  if (typeof dialog.showModal === "function" && !dialog.open) dialog.showModal();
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

function render() {
  if (!state.payload) return;
  state.visible = visibleItems();
  ensureCurrent();

  const item = currentItem();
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
  const codes = sourceCodes();
  el("hotkey-hint").innerHTML =
    codes.map((code, index) => `<kbd>${index + 1}</kbd> ${escapeHtml(code)}`).join(" ") +
    ` pilih dan lanjut &middot; <kbd>&larr;</kbd><kbd>&rarr;</kbd> pindah &middot; <kbd>N</kbd> yang belum`;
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
    ${flagHtml}`;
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
      ${item.grounding.knowledge_ids.length > 0 ? `<div>Knowledge: <code>${escapeHtml(item.grounding.knowledge_ids.join(", "))}</code></div>` : ""}
      ${item.grounding.routing_topics.length > 0 ? `<div>Routing: <code>${escapeHtml(item.grounding.routing_topics.join(", "))}</code></div>` : ""}`;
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
  noteInput.disabled = isValidated();
  noteInput.placeholder = isValidated() ? "Batch sudah direview" : "Catatan opsional, tersimpan otomatis";
  const noteValue = state.noteDrafts.has(item.id)
    ? state.noteDrafts.get(item.id)
    : (state.payload.decisions[item.id]?.human_note ?? "");
  if (document.activeElement !== noteInput) noteInput.value = noteValue;
  el("clear-choice").hidden = !chosen || isValidated();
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
    throw new Error("Batch ini sudah selesai direview manusia.");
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
  if (isValidated() || state.readOnly) {
    showToast("Batch ini sudah selesai direview manusia.");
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
      showToast(code ? `Item ${shortId(itemId)}: dipilih ${code}.` : `Item ${shortId(itemId)}: pilihan dikosongkan.`);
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
    if (error?.status === 409 || isValidated()) {
      state.readOnly = true;
      if (state.payload?.human_review) state.payload.human_review.validated_by_human = true;
      setSaveStatus("", "");
      showToast("Batch ini sudah selesai direview manusia.");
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

function showToast(message) {
  el("toast-text").textContent = message;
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
  const theme = localStorage.getItem("board-theme");
  if (theme === "dark" || theme === "light") {
    applyTheme(theme);
  } else if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
    applyTheme("dark");
  } else {
    applyTheme("light");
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

/* Peristiwa */

function wireEvents() {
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
  el("help-button").addEventListener("click", () => showDialog(el("help-dialog")));
  el("help-dialog-close").addEventListener("click", () => el("help-dialog").close());
  el("reviewer-dialog-close").addEventListener("click", () => el("reviewer-dialog").close());

  el("batch-select").addEventListener("change", (event) => {
    switchBatch(event.target.value);
  });

  document.addEventListener("keydown", (event) => {
    const target = event.target;
    const typing =
      target instanceof HTMLElement &&
      (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT");

    if (event.key === "Escape") {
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
    if (typing) return;
    if (event.ctrlKey || event.metaKey || event.altKey) return;

    const item = currentItem();
    const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
    if (event.key === "/") {
      event.preventDefault();
      setFilterPanel(true);
      el("search-input").focus();
    } else if (event.key === "?") {
      event.preventDefault();
      showDialog(el("help-dialog"));
    } else if (event.key === "1" || event.key === "2" || event.key === "3") {
      const codes = sourceCodes();
      const code = codes[Number(event.key) - 1];
      if (item && code && (code === "Gen" || item.reviews[code])) {
        event.preventDefault();
        chooseSource(item.id, code);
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
    }
  });
}

/* Mulai */

wireEvents();
restorePreferences();
loadBatchList();
load();
