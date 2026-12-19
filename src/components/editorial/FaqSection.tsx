'use client';

import type { FAQItem } from '@/lib/seo';

interface FaqSectionProps {
  items: FAQItem[];
  heading?: string;
}

export default function FaqSection({
  items,
  heading = 'Frequently Asked Questions',
}: FaqSectionProps) {
  if (!items || items.length === 0) return null;

  return (
    <section className="faq-section" aria-label={heading}>
      <h2 className="faq-heading">{heading}</h2>
      <div className="faq-list">
        {items.map((item, idx) => (
          <details key={idx} className="faq-item glass" open={idx === 0}>
            <summary className="faq-question">
              <span>{item.question}</span>
              <span className="faq-icon" aria-hidden="true">+</span>
            </summary>
            <p className="faq-answer">{item.answer}</p>
          </details>
        ))}
      </div>

      <style jsx>{`
        .faq-section {
          margin-top: var(--spacing-xl);
          padding-top: var(--spacing-l);
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          max-width: 820px;
        }
        .faq-heading {
          font-family: var(--font-poetic);
          font-size: 0.8rem;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          color: var(--neon-pink);
          margin-bottom: var(--spacing-m);
        }
        .faq-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .faq-item {
          border-radius: 14px;
          border: 1px solid rgba(255, 105, 180, 0.2);
          background: rgba(15, 6, 30, 0.6);
          padding: 18px 22px;
          transition: border-color 0.3s ease;
        }
        .faq-item[open] {
          border-color: rgba(255, 105, 180, 0.45);
        }
        .faq-question {
          list-style: none;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          font-family: var(--font-main);
          font-size: 0.95rem;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.92);
          line-height: 1.4;
        }
        .faq-question::-webkit-details-marker {
          display: none;
        }
        .faq-icon {
          color: var(--neon-pink);
          font-size: 1.1rem;
          flex-shrink: 0;
          transition: transform 0.25s ease;
        }
        .faq-item[open] .faq-icon {
          transform: rotate(45deg);
        }
        .faq-answer {
          margin-top: 12px;
          font-size: 0.9rem;
          line-height: 1.7;
          color: rgba(255, 255, 255, 0.68);
        }
      `}</style>
    </section>
  );
}
