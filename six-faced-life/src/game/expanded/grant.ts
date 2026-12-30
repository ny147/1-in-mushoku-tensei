import type { ExpandedLife } from "../types";
import { requirement } from "./education";

// A grant uses the stored count, including repeated entries in old lives.
export function grantRequirements(life: ExpandedLife) {
  const { reputation, feats, status } = life.expansion.standing;
  return [
    requirement("reputation", reputation, 70),
    requirement("achievements", feats.length, 5),
    requirement("non-noble", Number(status !== "noble"), 1),
  ];
}
