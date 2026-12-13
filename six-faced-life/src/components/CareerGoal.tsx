import { useState } from "react";
import type { ExpandedLife } from "../game/types";
import {
  CAREER_NODES,
  CAREER_PATHS,
  isCareerNode,
  type CareerNodeId,
  type CareerPathId,
} from "../game/expanded/career-catalogue";
import { careerNode, pathRequirements } from "../game/expanded/career-paths";
import { useI18n } from "../i18n/context";
import { careerNodeText, careerPathText } from "../i18n/careers";
import { careerHint } from "../i18n/career-guidance";
import { currentRequirementText } from "../i18n/current-requirements";

export function CareerRoute({ life }: { life: ExpandedLife }) {
  const { language } = useI18n();
  const current = careerNode(life);
  if (!current?.path) return null;
  const next = Object.values(CAREER_NODES).find(
    (node) => node.predecessor === current.id,
  );
  return (
    <p className="career-route">
      <strong>{careerPathText(current.path, language)}</strong>
      {" · "}
      {careerNodeText(current.id, language)}
      {next && <> → {careerNodeText(next.id, language)}</>}
    </p>
  );
}

export function CareerGoal({
  life,
  path,
}: {
  life: ExpandedLife;
  path?: CareerPathId;
}) {
  const { language } = useI18n();
  const th = language === "th";
  const [selection, setSelection] = useState<CareerNodeId>();
  const current = careerNode(life);
  const nodes = Object.values(CAREER_NODES).filter(
    (n) => n.path && (!path || n.path === path),
  );
  const next = nodes.find((n) => n.predecessor === current?.id);
  const goal =
    nodes.find((n) => n.id === selection) ??
    next ??
    nodes.find((n) => n.id === current?.id) ??
    nodes[0];
  const title = (id: CareerNodeId) => careerNodeText(id, language);
  const rows = pathRequirements(life, goal.id);
  const met = rows.filter((r) => r.met);
  const missing = rows.filter((r) => !r.met);
  const previous = goal.predecessor;
  const needsRole =
    previous &&
    current?.id !== previous &&
    rows.some((r) => r.id === "predecessor");
  const studying = life.expansion.education.stage === "university";
  const active = current?.id === goal.id;
  const ready = !active && !needsRole && !studying && !missing.length;
  const pathName = goal.path && careerPathText(goal.path, language);
  return (
    <div className="career-goal">
      <label>
        {th ? "ดูเป้าหมายอาชีพ" : "Explore a career goal"}
        <select
          value={goal.id}
          onChange={(event) => {
            const id = event.target.value;
            if (isCareerNode(id)) setSelection(id);
          }}
        >
          {CAREER_PATHS.filter((p) => !path || p.id === path).map((p) => (
            <optgroup key={p.id} label={careerPathText(p.id, language)}>
              {nodes
                .filter((n) => n.path === p.id)
                .map((n) => (
                  <option key={n.id} value={n.id}>
                    {title(n.id)}
                  </option>
                ))}
            </optgroup>
          ))}
        </select>
      </label>
      <div aria-live="polite">
        <strong>
          {active
            ? th
              ? "ตำแหน่งปัจจุบัน"
              : "Current position"
            : ready
              ? th
                ? "ผ่านเกณฑ์ครบแล้ว"
                : "All requirements met"
              : needsRole && !missing.length
                ? th
                  ? "ต้องกลับไปทำงานตำแหน่งเดิม"
                  : "Return to your previous position"
                : studying && !missing.length
                  ? th
                    ? "กำลังศึกษาอยู่"
                    : "Currently enrolled"
                  : th
                    ? `ผ่านแล้ว ${rows.length - missing.length} จาก ${rows.length} ข้อ`
                    : `${rows.length - missing.length} of ${rows.length} requirements met`}
        </strong>
        {!active && (
          <>
            {studying && (
              <p>
                {th
                  ? "เรียนจบหรือลาออกจากมหาวิทยาลัยก่อนรับงาน"
                  : "Graduate or withdraw from university before accepting a job."}
              </p>
            )}
            {needsRole && met.some(r => r.id === "predecessor") && (
              <p>
                {th
                  ? `ต้องทำงานเป็น${title(previous)}ก่อนเลื่อนตำแหน่ง`
                  : `Work as ${title(previous)} before taking this promotion.`}
              </p>
            )}
            {ready && (
              <p>
                {path
                  ? th
                    ? `เลือก${title(goal.id)}ด้านล่างเพื่อรับตำแหน่ง`
                    : `Choose ${title(goal.id)} below to accept the position.`
                  : th
                    ? `ดูอาชีพ → ${pathName} → ${title(goal.id)}`
                    : `Browse careers → ${pathName} → ${title(goal.id)}`}
              </p>
            )}
            {!path && !ready && (
              <p>
                {th ? "เส้นทาง" : "Path"} · {pathName}
              </p>
            )}
            {missing.length > 0 && (
              <ul>
                {missing.map((r) => (
                  <li key={r.id}>
                    <b>
                      {r.id === "predecessor" && previous
                        ? title(previous)
                        : currentRequirementText(r, language, Math.floor)}
                    </b>
                    {r.id === "predecessor"
                      ? th
                        ? " · ต้องทำงานตำแหน่งนี้ก่อนเลื่อนขั้น"
                        : " · Hold this position first."
                      : careerHint(r.id, language) && (
                          <span>{careerHint(r.id, language)}</span>
                        )}
                  </li>
                ))}
              </ul>
            )}
            {met.length > 0 && (
              <details>
                <summary>
                  {th ? "เกณฑ์ที่ผ่านแล้ว" : "Completed requirements"} (
                  {met.length})
                </summary>
                <ul>
                  {met.map((r) => (
                    <li key={r.id}>
                      {r.id === "predecessor" && previous
                        ? title(previous)
                        : currentRequirementText(r, language, Math.floor)}
                    </li>
                  ))}
                </ul>
              </details>
            )}
          </>
        )}
      </div>
    </div>
  );
}
