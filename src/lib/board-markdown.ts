/**
 * Render the review board markdown.
 *
 * Both the build script and the web app use this function, so the board file
 * always has the same layout. The human input lives in the choice cell and the
 * note cell, and those are carried over by item id when the board is rebuilt.
 */

import { escapeCell, renderChoiceCell, type Label } from "./board-format.ts";
import type { Grounding } from "./board-grounding.ts";

export type BoardRow = {
  id: string;
  text: string;
  label: Label;
  group: string;
  style: string;
  confusable_with?: Label | undefined;
};

export type BoardReviewerMeta = {
  code: string;
  reviewer: string;
  reviewed_at: string;
  review_type: string;
  generator_is_reviewer: boolean;
};

export type BoardGrounding = {
  item_id: string;
  status: Grounding["status"];
  detail: string;
};

export type BoardChoice = {
  chosen_source: string;
  human_note: string;
};

const LABEL_DESCRIPTIONS: Record<Label, string> = {
  "profil-institusi":
    "Identitas, sejarah, visi, misi, organisasi, akreditasi, lokasi, dan gambaran umum Polinema.",
  "program-studi":
    "Jurusan, program studi, jenjang pendidikan, bidang belajar, prospek program, dan PSDKU.",
  "calon-mahasiswa":
    "Pendaftaran, jalur masuk, beasiswa, persyaratan, biaya daftar, dan cara mendaftar.",
  akademik:
    "Kalender akademik, pedoman, MBKM, jadwal kuliah, KRS, nilai, dan urusan akademik mahasiswa.",
  "layanan-kampus":
    "BAK, BAUK, PUSKOM, kontak unit, sistem resmi, administrasi, dan bantuan teknis.",
  "kehidupan-kampus":
    "Fasilitas, UKM, organisasi mahasiswa, olahraga, kesehatan, keamanan, dan kehidupan kampus.",
  "informasi-institusi":
    "Penelitian, pengabdian, publikasi, kerja sama, akuntabilitas, dan dokumen kelembagaan.",
  "luar-topik":
    "Pertanyaan di luar informasi Polinema, seperti resep, cuaca, laptop, kode, film, atau kesehatan umum.",
};

const DECISION_HELP = [
  "- `terima`: teks, label, group, dan gaya sudah layak.",
  "- `tulis ulang`: maksud layak, tetapi kalimat perlu diperbaiki.",
  "- `ubah label`: teks layak, tetapi label usulan salah.",
  "- `ubah group`: label layak, tetapi group perlu dipindahkan.",
  "- `hapus`: item tidak layak atau tidak relevan.",
  "- `tandai outlier`: kasus tidak biasa dan perlu keputusan tambahan.",
];

export function groundingCell(status: Grounding["status"]): string {
  switch (status) {
    case "grounded":
      return "terdukung";
    case "by_design":
      return "tanpa knowledge (memang)";
    case "no_knowledge_match":
      return "catatan coverage tidak terpetakan";
    case "label_not_in_routing":
      return "label di luar routing knowledge";
  }
}

/** Human input already present in the board, keyed by item id. */
export type ExistingChoices = Map<string, BoardChoice>;

export function renderBoardMarkdown(options: {
  batch: string;
  datasetVersion: string;
  generatedBy: string;
  rows: BoardRow[];
  reviewers: BoardReviewerMeta[];
  grounding: Map<string, BoardGrounding>;
  reviewerColumns: string[];
  existing: ExistingChoices;
  decidedCount: number;
  pendingCount: number;
  needsAttention: number;
}): string {
  const {
    batch,
    datasetVersion,
    generatedBy,
    rows,
    reviewers,
    grounding,
    reviewerColumns,
    existing,
    decidedCount,
    pendingCount,
    needsAttention,
  } = options;

  const choiceCodes = ["Gen", ...reviewerColumns];
  const lines: string[] = [];

  lines.push(`# Board Review, ${batch}`);
  lines.push("");
  lines.push(
    "> **Tujuan:** satu tempat untuk semua review LLM dan keputusan manusia atas kandidat data training.",
  );
  lines.push(">");
  lines.push(`> **Batch:** \`${batch}\``);
  lines.push(">");
  lines.push(`> **Data:** \`${batch}/data.json\``);
  lines.push(">");
  lines.push(`> **Jumlah:** ${rows.length} item`);
  lines.push(">");
  lines.push(`> **Generator:** \`${generatedBy}\``);
  lines.push("");
  lines.push(
    "Setiap reviewer LLM punya satu kolom. Kolom reviewer boleh berbeda pendapat dan boleh " +
      "menyangkal reviewer lain. Kolom `Dukungan knowledge` dihitung mesin, bukan opini reviewer.",
  );
  lines.push("");
  lines.push("## Reviewer");
  lines.push("");
  lines.push("| Kode | Identitas model | Tanggal | Jenis review | Self-check? |");
  lines.push("|---|---|---|---|---|");
  for (const reviewer of reviewers) {
    lines.push(
      `| \`${reviewer.code}\` | \`${reviewer.reviewer}\` | ${reviewer.reviewed_at} | ${reviewer.review_type} | ` +
        `${reviewer.generator_is_reviewer ? "ya, ini generatornya sendiri" : "tidak"} |`,
    );
  }
  lines.push("");
  lines.push("## Cara mengisi");
  lines.push("");
  lines.push("Pada kolom `Dipilih`, centang **tepat satu** sumber untuk setiap item. Sumbernya:");
  lines.push("");
  lines.push("- `Gen`: pakai data.json apa adanya, tanpa perubahan reviewer.");
  for (const code of reviewerColumns) {
    lines.push(`- \`${code}\`: pakai usulan reviewer pada kolomnya.`);
  }
  lines.push("");
  lines.push(
    "Tidak ada centang berarti belum diputuskan. Dua centang pada satu baris adalah kesalahan, " +
      "bukan pilihan ambigu. Kolom `Catatan` opsional, diisi bebas oleh peneliti.",
  );
  lines.push("");
  lines.push("Usulan keputusan tiap reviewer mengikuti daftar berikut.");
  lines.push("");
  lines.push(...DECISION_HELP);
  lines.push("");
  lines.push("## Aturan review");
  lines.push("");
  lines.push(
    "- Reviewer wajib menyebut identitas modelnya sendiri dan mencatat apakah dia adalah generator.",
  );
  lines.push(
    "- Reviewer yang membaca review lain wajib mencatat review mana yang dia baca, dan reviewnya " +
      "tetap harus objektif serta boleh menyangkal.",
  );
  lines.push(
    "- Tidak ada yang boleh dinyatakan benar hanya karena reviewer sebelumnya menyetujui. " +
      "Setiap reviewer menilai ulang dari `data.json` dan `knowledge/`.",
  );
  lines.push(
    "- Syarat objektif yang tidak boleh dilewati: pertanyaan harus punya knowledge yang bisa menjawab, " +
      "dan label harus ada pada `routingTopics` knowledge tersebut. Pertanyaan yang ambigu atau tidak " +
      "bisa dijawab tidak boleh lolos sebagai `in-scope`.",
  );
  lines.push("- Keputusan akhir tetap milik peneliti.");
  lines.push("");
  lines.push("## Ringkasan");
  lines.push("");
  lines.push("| Sumber | Item | terima | tulis ulang | ubah label | ubah group | hapus | tandai outlier |");
  lines.push("|---|---:|---:|---:|---:|---:|---:|---:|");
  lines.push(
    `| Dukungan knowledge | ${rows.length} | ${pendingCount} | 0 | 0 | 0 | 0 | ${needsAttention} |`,
  );
  lines.push("");
  lines.push("| Pemeriksaan | Hasil |");
  lines.push("|---|---|");
  lines.push(`| Item sudah diputuskan | ${decidedCount} dari ${rows.length} |`);
  lines.push(`| Item belum diputuskan | ${pendingCount} |`);
  lines.push(`| Item perlu perhatian | ${needsAttention} |`);
  lines.push("");
  lines.push("## Daftar review");
  lines.push(">");
  lines.push("> Prediksi Laya tidak ditampilkan pada lembar ini.");

  const labels = [...new Set(rows.map((row) => row.label))];
  for (const label of labels) {
    const groupRows = rows.filter((row) => row.label === label);
    lines.push("");
    lines.push(`### ${label}`);
    lines.push("");
    lines.push(`> ${LABEL_DESCRIPTIONS[label] ?? ""}`);
    lines.push("");
    const header = [
      "ID",
      "Pertanyaan",
      "Group",
      "Gaya",
      "Mudah tertukar",
      "Dukungan knowledge",
      ...reviewerColumns.map((code) => `\`${code}\``),
      "Dipilih",
      "Catatan",
    ];
    lines.push(`| ${header.join(" | ")} |`);
    lines.push(`|${header.map(() => "---").join("|")}|`);
    for (const row of groupRows) {
      const previous = existing.get(row.id);
      const ticked = new Map<string, boolean>();
      for (const code of choiceCodes) ticked.set(code, previous?.chosen_source === code);
      const status = grounding.get(row.id)?.status ?? "no_knowledge_match";
      const cells = [
        `\`${row.id}\``,
        escapeCell(row.text),
        `\`${row.group}\``,
        `\`${row.style}\``,
        row.confusable_with ? `\`${row.confusable_with}\`` : "-",
        groundingCell(status),
        ...reviewerColumns.map(() => ""),
        renderChoiceCell(choiceCodes, ticked),
        escapeCell(previous?.human_note ?? ""),
      ];
      lines.push(`| ${cells.join(" | ")} |`);
    }
  }

  lines.push("");
  lines.push("## Catatan reviewer umum");
  lines.push("");
  lines.push("- **Label yang batasnya masih tumpang tindih:**");
  lines.push("- **Item yang perlu ditulis ulang:**");
  lines.push("- **Item yang perlu dihapus:**");
  lines.push("- **Item yang perlu review kedua:**");
  lines.push("- **Catatan distribusi atau variasi bahasa:**");
  lines.push("");
  lines.push("**Catatan umum:**");
  lines.push("");

  return lines.join("\n");
}
