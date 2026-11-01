# Candidate Routing Labels

## Current runtime snapshot

The current chatbot still uses the original four topic labels plus an
out-of-scope decision in its routing design:

- `profil`
- `jurusan`
- `pendaftaran`
- `kontak`
- `luar-topik`

This is a historical runtime snapshot. It is not the final taxonomy for the
expanded website.

## Candidate label strategies

### Strategy A: broad intent labels

Keep a small number of broad labels and let knowledge items provide detail:

- institutional profile
- study programs
- admission and prospective students
- academic and student services
- campus services and contacts
- out-of-scope

Advantages: simpler evaluation and fewer classification errors.

### Strategy B: finer website-aligned labels

Split topics such as scholarships, academics, international programs, PSDKU,
services, research, and campus life into separate labels.

Advantages: more precise routing. Risks: more data, more overlap, and harder
criteria design.

### Strategy C: two-stage routing

First classify a broad area, then classify a narrower intent or select a
service destination.

Advantages: supports a growing website taxonomy. Risks: more runtime logic,
more error propagation, and a larger evaluation plan.

## Working recommendation

Do not choose among these strategies until high-value pages have been
analyzed. Start with broad candidates, measure overlap, and only split a
label when the answer behavior or destination is meaningfully different.

Any approved set should receive a version, for example `taxonomy-v1`, and be
frozen for a training or evaluation run.
