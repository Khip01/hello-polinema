/**
 * Canonical preview of what a source would produce for an item.
 *
 * The web app, the collect script, and the board must agree on this. A single
 * function owns the rule so the preview cannot drift from what collect
 * applies.
 */

export type PreviewTarget = {
  id: string;
  text: string;
  label: string;
  group: string;
  confusable_with?: string | null;
};

/**
 * The part of a reviewer decision the preview needs.
 * The board payload stores a slimmer shape, so both are accepted.
 */
export type PreviewDecision = {
  decision: string;
  final_label_recommendation: string;
  final_group_recommendation: string;
  suggested_text: string | null;
  final_confusable_with?: string | null | undefined;
  proposed_confusable_with?: string | null | undefined;
  reason: string;
  severity: string;
};

export type EffectivePreview = {
  action: string;
  final_text: string;
  final_label: string;
  final_group: string;
  final_confusable_with: string | null;
  /** Fields that differ from the current item. */
  changed_fields: string[];
  /** Warnings the researcher should see before choosing this source. */
  warnings: string[];
  reason: string;
  severity: string;
};

/**
 * Compute the outcome of choosing one reviewer for one item.
 *
 * `flag_outlier` never changes a field on its own. It marks the item for a
 * researcher decision, so applying it would silently decide what the reviewer
 * asked the researcher to decide.
 */
export function previewDecision(
  item: PreviewTarget,
  decision: PreviewDecision | undefined,
): EffectivePreview {
  const currentConfusable = item.confusable_with ?? null;

  if (!decision) {
    return {
      action: "accept",
      final_text: item.text,
      final_label: item.label,
      final_group: item.group,
      final_confusable_with: currentConfusable,
      changed_fields: [],
      warnings: [],
      reason: "",
      severity: "none",
    };
  }

  const warnings: string[] = [];
  let finalText = decision.suggested_text ?? item.text;
  let finalLabel = decision.final_label_recommendation || item.label;
  let finalGroup = decision.final_group_recommendation || item.group;
  let finalConfusable = currentConfusable;

  const proposed =
    decision.final_confusable_with !== undefined
      ? decision.final_confusable_with
      : (decision.proposed_confusable_with ?? undefined);
  if (proposed !== undefined) finalConfusable = proposed;

  if (decision.decision === "change_group") finalConfusable = null;

  // A rewrite whose proposed text equals the current text changes nothing.
  if (decision.decision === "rewrite" && decision.suggested_text === item.text) {
    warnings.push("Teks usulan sama dengan teks saat ini, jadi tidak ada perubahan.");
  }

  if (decision.decision === "flag_outlier") {
    warnings.push("Penandaan ini meminta keputusan peneliti, jadi tidak ada field yang diubah.");
    finalText = item.text;
    finalLabel = item.label;
    finalGroup = item.group;
    finalConfusable = currentConfusable;
  }

  const changed_fields: string[] = [];
  if (finalText !== item.text) changed_fields.push("text");
  if (finalLabel !== item.label) changed_fields.push("label");
  if (finalGroup !== item.group) changed_fields.push("group");
  if (finalConfusable !== currentConfusable) changed_fields.push("confusable_with");

  return {
    action: decision.decision,
    final_text: finalText,
    final_label: finalLabel,
    final_group: finalGroup,
    final_confusable_with: finalConfusable,
    changed_fields,
    warnings,
    reason: decision.reason,
    severity: decision.severity,
  };
}

/**
 * Compare the effective outcome of two sources for one item.
 * Used to mark disagreement between reviewers.
 */
export function sourcesDisagree(
  item: PreviewTarget,
  left: PreviewDecision | undefined,
  right: PreviewDecision | undefined,
): boolean {
  const a = previewDecision(item, left);
  const b = previewDecision(item, right);
  if (a.changed_fields.length === 0 && b.changed_fields.length === 0) {
    // Both accept, but a severity warning still deserves attention.
    return (a.severity !== "none" ? 1 : 0) !== (b.severity !== "none" ? 1 : 0);
  }
  return (
    a.final_text !== b.final_text ||
    a.final_label !== b.final_label ||
    a.final_group !== b.final_group ||
    a.final_confusable_with !== b.final_confusable_with
  );
}
