import { ArrowUpRight, Lock } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import SmartImage from './SmartImage';

export default function ProjectCard({ project, index }) {
  const { t } = useLanguage();
  const copy = t.moreWork;
  const { title, subtitle, description, stack, demoUrl, codeUrl, image, imageAlt, client } =
    project;

  return (
    <article className="group flex h-full flex-col border border-line bg-surface/50 transition-colors duration-500 hover:border-accent/60">
      <a
        href={demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block aspect-[16/10] overflow-hidden bg-line/20"
        aria-label={copy.openLiveAria(title)}
      >
        <SmartImage
          src={image}
          alt={imageAlt}
          className="h-full w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70"
          aria-hidden="true"
        />
        <span className="absolute end-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur transition-colors duration-300 group-hover:bg-accent group-hover:text-accent-ink">
          <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
        </span>
        {client ? (
          <span className="absolute start-3 top-3 inline-flex items-center gap-1 rounded-full bg-black/40 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white backdrop-blur">
            <Lock className="h-3 w-3" aria-hidden="true" /> {copy.client}
          </span>
        ) : null}
      </a>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-semibold leading-tight tracking-tight">
            <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="link-underline">
              {title}
            </a>
          </h3>
          <span className="pt-1 font-mono text-[10px] text-muted">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
          {subtitle}
        </p>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted">{description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {stack.slice(0, 4).map((item) => (
            <span key={item} className="tag" dir="ltr">
              {item}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center gap-5 border-t border-line pt-4 text-xs font-semibold">
          <a
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-ink transition-colors hover:text-accent"
          >
            {copy.liveSite}
            <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
          </a>
          {codeUrl ? (
            <a
              href={codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-accent"
            >
              {copy.code}
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
