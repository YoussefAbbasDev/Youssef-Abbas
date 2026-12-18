export default function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0 bg-paper" />

      <div className="absolute -top-56 right-[-15%] h-[46rem] w-[46rem] rounded-full bg-accent/[0.09] blur-[150px] dark:bg-accent/[0.11]" />
      <div className="absolute bottom-[-20%] left-[-15%] h-[36rem] w-[36rem] rounded-full bg-accent/[0.05] blur-[140px] dark:bg-accent/[0.06]" />

      <div className="grid-lines absolute inset-0 opacity-60 dark:opacity-40" />
      <div className="noise absolute inset-0" />
    </div>
  );
}
