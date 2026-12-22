"use client";

import { type CSSProperties, useState } from "react";
import { questions } from "@/lib/site";

/** Open cards on wide screens; on phones, one answer unfolds at a time. */
export function Questions() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="questions" className="questions">
      <h2 data-reveal>Вопросы</h2>
      {questions.map(({ title, answer }, index) => {
        const isOpen = openIndex === index;
        return (
          <article
            key={title}
            data-reveal
            data-open={isOpen || undefined}
            style={{ "--i": index % 2 } as CSSProperties}
          >
            <h3>
              <span className="questions__title">{title}</span>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`answer-${index}`}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                {title}
              </button>
            </h3>
            <div id={`answer-${index}`} className="questions__answer">
              <div>
                {answer.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
