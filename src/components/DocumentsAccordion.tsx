"use client";

import { useState } from "react";
import { Building2, UserRound, ChevronDown, Check } from "lucide-react";
import { documents } from "@/content/pages";

export function DocumentsAccordion() {
  const [open, setOpen] = useState<number[]>(() => documents.groups.map((_, index) => index));
  return (
    <div className="documents-accordion">
      {documents.groups.map((group, index) => {
        const Icon = index === 0 ? Building2 : UserRound;
        const expanded = open.includes(index);
        const id = "documents-panel-" + index;
        return (
          <div className="document-panel" key={group.title}>
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={id}
                id={id + "-trigger"}
                onClick={() => setOpen(current =>
                  current.includes(index)
                    ? current.filter(panel => panel !== index)
                    : [...current, index]
                )}
              >
                <Icon size={23} aria-hidden="true" />
                {group.title}
                <ChevronDown className="document-chevron" size={20} aria-hidden="true" />
              </button>
            </h3>
            <div className="document-region" id={id} role="region" aria-labelledby={id + "-trigger"} data-open={expanded}>
              <div><ul>
                {group.items.map(item => (
                  <li key={item}><span className="document-item"><span className="document-check" aria-hidden="true"><Check size={14} strokeWidth={3} /></span>{item}</span></li>
                ))}
              </ul></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
