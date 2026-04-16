import React from "react";
import { Tooltip } from "./Tooltip";

// [키워드, gitItem id] — 길이 내림차순 (긴 것 먼저 매칭)
const KEYWORD_MAP: [string, string][] = [
  ["워킹 디렉토리",  "concept-working-directory"],
  ["스테이징 영역",  "concept-staging-area"],
  ["reflog",         "git-reflog"],
  ["checkout",       "git-checkout"],
  ["restore",        "git-restore"],
  ["rebase",         "git-rebase"],
  ["revert",         "git-revert"],
  ["commit",         "git-commit"],
  ["stash",          "git-stash"],
  ["clone",          "git-clone"],
  ["fetch",          "git-fetch"],
  ["merge",          "git-merge"],
  ["reset",          "git-reset"],
  ["branch",         "git-branch"],
  ["push",           "git-push"],
  ["pull",           "git-pull"],
  ["diff",           "git-diff"],
  ["init",           "git-init"],
  ["HEAD",           "concept-head"],
  ["Detached HEAD",  "concept-detached-head"],
  ["detached HEAD",  "concept-detached-head"],
  ["force push",     "concept-force-push"],
  ["cherry-pick",    "git-cherry-pick"],
  ["origin",         "concept-origin"],
  ["upstream",       "concept-upstream"],
  ["리베이스",        "git-rebase"],
  ["스태시",          "git-stash"],
  ["브랜치",          "git-branch"],
  ["스테이징",        "concept-staging-area"],
  ["커밋",            "git-commit"],
  ["머지",            "git-merge"],
  ["리셋",            "git-reset"],
  ["페치",            "git-fetch"],
  ["푸시",            "git-push"],
];

function escapeRegex(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildRegex(excludeId?: string) {
  const keywords = KEYWORD_MAP.filter(([, id]) => id !== excludeId);
  const pattern = keywords
    .map(([kw]) => {
      const escaped = escapeRegex(kw);
      // 영문 단어는 단어 경계 사용
      return /^[a-zA-Z]+$/.test(kw) ? `\\b${escaped}\\b` : escaped;
    })
    .join("|");
  return new RegExp(`(${pattern})`, "gi");
}

function idForKeyword(kw: string, excludeId?: string): string {
  const lower = kw.toLowerCase();
  const entry = KEYWORD_MAP.find(
    ([k, id]) => k.toLowerCase() === lower && id !== excludeId
  );
  return entry ? entry[1] : "";
}

interface TextWithTooltipProps {
  text: string;
  excludeId?: string;
}

export function TextWithTooltip({ text, excludeId }: TextWithTooltipProps) {
  const regex = buildRegex(excludeId);
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, i) => {
        const id = idForKeyword(part, excludeId);
        if (id) {
          return (
            <Tooltip key={i} conceptId={id}>
              {part}
            </Tooltip>
          );
        }
        return <React.Fragment key={i}>{part}</React.Fragment>;
      })}
    </>
  );
}
