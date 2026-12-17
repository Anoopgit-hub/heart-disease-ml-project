import React, { useId, useState } from "react";

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);
  const baseId = useId();

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div className="accordion-box">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const buttonId = `${baseId}-btn-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;
        return (
          <div key={item.question} className="accordion-item">
            <button
              id={buttonId}
              type="button"
              className={`accordion-header ${isOpen ? "open" : ""}`}
              onClick={() => toggle(idx)}
              aria-expanded={isOpen}
              aria-controls={panelId}
            >
              <span>{item.question}</span>
              <span className="accordion-chevron" aria-hidden="true">
                {isOpen ? "−" : "+"}
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`accordion-panel ${isOpen ? "is-open" : ""}`}
            >
              <div className="accordion-panel-inner">
                <div className="accordion-body">{item.answer}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
