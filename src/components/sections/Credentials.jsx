import { ArrowUpRight, Trophy } from 'lucide-react';
import { awards, certificates, languages } from '../../data/credentials';
import SectionHeading from '../ui/SectionHeading';
import Reveal from '../ui/Reveal';

export default function Credentials() {
  return (
    <section id="credentials" className="section overflow-x-clip border-t border-line">
      <div className="shell">
        <SectionHeading
          index="04"
          label="Credentials"
          title="Certificates, awards & languages."
          description="The paperwork behind the projects — competitions, courses and an English diploma."
          from="left"
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:mt-20">
          {awards.map((award, index) => (
            <Reveal
              as="article"
              key={award.id}
              delay={index * 0.07}
              x={index % 2 === 0 ? -56 : 56}
              y={22}
            >
              <div className="group flex h-full flex-col overflow-hidden border border-accent/30 bg-accent/[0.035]">
                <a
                  href={award.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${award.title} credential`}
                  className="relative block aspect-[16/8] overflow-hidden bg-line/20"
                >
                  <img
                    src={award.image}
                    alt={`${award.title} certificate`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/40 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white backdrop-blur">
                    <Trophy className="h-3 w-3 text-accent" aria-hidden="true" />
                    Award
                  </span>
                </a>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span className="text-accent">{award.issuer}</span>
                    <span className="text-muted">{award.year}</span>
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">{award.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{award.description}</p>
                  <a
                    href={award.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-colors hover:text-ink"
                  >
                    View certificate
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal x={-36} className="mt-14 flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Certificates</p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              Courses & diplomas
            </h3>
          </div>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((certificate, index) => (
            <Reveal
              as="article"
              key={certificate.id}
              delay={(index % 3) * 0.06}
              x={index % 2 === 0 ? -44 : 44}
              y={20}
            >
              <div className="group flex h-full flex-col overflow-hidden border border-line bg-surface/50 transition-colors duration-500 hover:border-accent/60">
                <a
                  href={certificate.links[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${certificate.title} certificate from ${certificate.issuer}`}
                  className="relative block aspect-[16/11] overflow-hidden bg-line/20"
                >
                  <img
                    src={certificate.image}
                    alt={`${certificate.title} certificate from ${certificate.issuer}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
                  />
                </a>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em]">
                    <span className="text-accent">{certificate.issuer}</span>
                    <span className="text-muted">{certificate.year}</span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-semibold leading-snug tracking-tight">
                    {certificate.title}
                  </h3>

                  <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4 text-[11px] font-semibold">
                    {certificate.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-muted transition-colors hover:text-accent"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal
          x={36}
          className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-6 text-sm"
        >
          <span className="eyebrow">Languages</span>
          {languages.map((language) => (
            <span key={language.name}>
              <strong className="font-semibold">{language.name}</strong>{' '}
              <span className="text-muted">— {language.level}</span>
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
