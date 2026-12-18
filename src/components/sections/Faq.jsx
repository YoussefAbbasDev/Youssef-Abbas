import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';

export default function Faq() {
  const { t } = useLanguage();
  const copy = t.faq;
  const [openId, setOpenId] = useState(copy.items[0]?.id ?? null);

  return (
    <section id="faq" className="section overflow-x-clip border-t border-line">
      <div className="shell">
        <SectionHeading
          index={copy.index}
          label={copy.label}
          title={copy.title}
          description={copy.description}
          from="right"
        />

        <div className="mt-12 border-t border-line lg:mt-16">
          {copy.items.map((faq, index) => {
            const isOpen = openId === faq.id;
            const buttonId = `faq-button-${faq.id}`;
            const panelId = `faq-panel-${faq.id}`;

            return (
              <Reveal
                key={faq.id}
                delay={(index % 4) * 0.05}
                x={index % 2 === 0 ? 40 : 28}
                y={12}
                className="border-b border-line"
              >
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="group flex w-full items-start justify-between gap-4 py-6 text-start"
                  >
                    <span className="flex items-start gap-4 sm:gap-6">
                      <span className="mt-1 font-mono text-[11px] tracking-[0.2em] text-accent">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-base font-semibold tracking-tight sm:text-xl">
                        {faq.question}
                      </span>
                    </span>
                    <span
                      className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 ${
                        isOpen
                          ? 'border-accent text-accent'
                          : 'border-line text-muted group-hover:border-accent group-hover:text-accent'
                      }`}
                      aria-hidden="true"
                    >
                      <Plus
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen ? 'rotate-45' : ''
                        }`}
                      />
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="max-w-3xl pb-7 ps-8 pe-10 text-sm leading-relaxed text-muted sm:ps-[3.25rem] sm:text-[15px]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
