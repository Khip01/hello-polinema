# Routing Taxonomy v1

**Status:** approved as the broad routing design on 2026-11-01.

The chatbot uses one `choice` prediction, so Laya selects one broad routing
area. Website detail remains in knowledge metadata and is not automatically a
separate Laya label.

## Broad routing labels

| Label | Main purpose | Knowledge detail commonly included |
|---|---|---|
| `profil-institusi` | Institutional identity and general profile | history, vision, organization, senate, accreditation, location |
| `program-studi` | Departments, programs, levels, and study locations | departments, programs, PSDKU, program descriptions |
| `calon-mahasiswa` | Prospective-student decisions and destinations | admission, SPMB, scholarships, international, double degree |
| `akademik` | Academic operations and academic programs | calendar, handbook, MBKM, schedules, Diploma, Applied Bachelor, Master |
| `layanan-kampus` | Administrative, technical, contact, and external destinations | BAK, BAUK, PUSKOM, JPC, contacts, SIAKAD, library, alumni |
| `kehidupan-kampus` | Student life and campus experience | facilities, UKM, organizations, health, sports, security |
| `informasi-institusi` | Institutional information outside daily student routing | research, community service, publications, cooperation, accountability |
| `luar-topik` | Questions outside Polinema | recipes, weather, coding, unrelated general topics |

## Detailed knowledge topics are separate

The knowledge layer may retain more detailed topics such as:

- `profil-institusi`
- `jurusan-dan-program-studi`
- `pendaftaran`
- `beasiswa`
- `program-internasional`
- `psdku`
- `layanan-administrasi`
- `layanan-teknologi`
- `kontak-dan-direktori`
- `penelitian-dan-pengabdian`
- `kerja-sama`
- `akuntabilitas`

Each knowledge item has a detailed `topic` and one or more broad
`routingTopics`. This allows one item to support several user areas. For
example, an admission item can belong to both `calon-mahasiswa` and
`akademik`.

## Why not one label per website topic?

- `choice` returns one winner, so many overlapping labels increase ambiguity.
- A much finer website-aligned label set would split the dataset and require more examples per label.
- Scholarship, admission, international programs, and double degree overlap.
- PSDKU is a study-program/location detail, not necessarily a separate intent.
- External systems describe destinations or actions rather than one factual
  topic.
- Broad labels keep criteria shorter and make the criteria-dependence
  experiment more interpretable.

## Versioning rule

`taxonomy-v1` is the working routing snapshot for runtime design. It must be
frozen again, with a date and commit, before any future fine-tuning or final
A-B-C-D evaluation. A later split or merge becomes `taxonomy-v2`, not a silent
change to v1.

## Multi-topic behavior

A question such as "Saya ingin mendaftar Teknik Informatika kelas
internasional" is routed to the dominant area `calon-mahasiswa`. The answer
layer can use knowledge items whose detail topics cover admission, programs,
and international study. This is an intentional consequence of using
single-winner `choice`, not a multi-label classification claim.
