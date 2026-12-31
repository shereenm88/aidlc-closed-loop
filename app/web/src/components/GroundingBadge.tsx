import type { GroundingLabel } from "../types";

export function GroundingBadge({ label }: { label: GroundingLabel }) {
  const cls =
    label === "Grounded"
      ? "badge badge-grounded"
      : label === "Speculative"
        ? "badge badge-speculative"
        : "badge badge-inferred";
  return <span className={cls}>{label}</span>;
}
