"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type FaqItem = { q: string; a: string };

export default function ServiceFaq({ items }: { items: FaqItem[] }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const openIndex = hoveredIndex ?? selectedIndex;

  return <div className="ojas-services-faq-list">
    {items.map((item, index) => {
      const isOpen = openIndex === index;
      const answerId = `service-faq-answer-${index}`;
      return <article className={`ojas-services-faq${isOpen ? " is-open" : ""}`} key={item.q} onMouseEnter={() => setHoveredIndex(index)} onMouseLeave={() => setHoveredIndex(null)}>
        <button type="button" className="ojas-services-faq-question" aria-expanded={isOpen} aria-controls={answerId} onFocus={() => setHoveredIndex(index)} onBlur={() => setHoveredIndex(null)} onClick={() => setSelectedIndex(selectedIndex === index ? null : index)}>
          <span>{item.q}</span><i aria-hidden="true"><ChevronDown size={15}/></i>
        </button>
        {isOpen && <div className="ojas-services-faq-answer" id={answerId}>{item.a}</div>}
      </article>;
    })}
  </div>;
}
