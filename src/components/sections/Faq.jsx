import { useState } from 'react';
import { MessageCircle, Plus } from 'lucide-react';
import { faqs } from '../../data/faq';
import { profile } from '../../data/profile';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';

export default function Faq() {
  const [openId, setOpenId] = useState(faqs[0]?.id ?? null);

  return (
    <section id="faq" className="section overflow-x-clip border-t border-line">
      <div className="shell">
        <SectionHeading
          index="05"
          label="FAQ"
          title="Questions, answered before we talk."
          description="The things people usually ask before we start. Anything else — just message me."
          from="right"
        />

        <div className="mt-14 grid gap-10 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <Reveal x={-36}>
              <div className="border border-line bg-surface/50 p-6">
                <p className="eyebrow">Still unsure?</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Tell me what you have in mind — even if it is just a rough idea. I usually reply
                  within a day.
                </p>
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-accent px-5 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent/90"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Message me on WhatsApp
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-4 block break-all text-sm font-medium text-muted transition-colors hover:text-accent"
                >
                  {profile.email}
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <div className="border-t border-line">
              {faqs.map((faq, index) => {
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
                        className="group flex w-full items-start justify-between gap-4 py-5 text-left"
                      >
                        <span className="flex items-start gap-4">
                          <span className="mt-1 font-mono text-[11px] tracking-[0.2em] text-accent">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="text-base font-semibold tracking-tight sm:text-lg">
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
                        <p className="pb-6 pl-8 pr-10 text-sm leading-relaxed text-muted sm:pl-9 sm:text-[15px]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
