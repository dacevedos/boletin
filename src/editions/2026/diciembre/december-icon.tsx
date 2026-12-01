export function DecemberIcon({ name, className = "" }: { name: string; className?: string }) {
  const paths: Record<string, React.ReactNode> = {
    star: <><path d="m32 5 7.5 17 18.5 2-14 12.5L48 55 32 45.5 16 55l4-18.5L6 24l18.5-2Z" /><path d="m32 5 0 40.5M6 24l26 10 26-10M16 55l16-21 16 21" /></>,
    spark: <><path d="M32 7c0 17-8 25-25 25 17 0 25 8 25 25 0-17 8-25 25-25-17 0-25-8-25-25Z" /><path d="M52 5v12M46 11h12M10 47v12M4 53h12" /></>,
    house: <><path d="M10 29 32 10l22 19v26H10ZM25 55V37h14v18M6 29 32 6l26 23" /><path d="M19 27h7M38 27h7M32 15v9M27.5 19.5h9" /></>,
    coffee: <><path d="M13 25h31v12a15.5 15.5 0 0 1-31 0ZM44 27h5a8 8 0 0 1 0 16h-6M8 55h45M21 16c-6-5 6-7 0-12M31 16c-6-5 6-7 0-12" /></>,
    book: <><path d="M32 19c-9-7-19-7-26-3v37c7-4 17-4 26 3 9-7 19-7 26-3V16c-7-4-17-4-26 3ZM32 19v37M14 24c4-1 8 0 12 2M14 33c4-1 8 0 12 2M39 26c4-2 8-3 12-2M39 35c4-2 8-3 12-2" /></>,
    glass: <><path d="m15 12 4 32c1 8 25 8 26 0l4-32ZM17 26h30M24 54h16M24 4v5M34 4v5M44 4v5" /><path d="M25 35v9M38 35v9" /></>,
    record: <><circle cx="32" cy="32" r="25" /><circle cx="32" cy="32" r="9" /><circle cx="32" cy="32" r="2" /><path d="M14 31a18 18 0 0 1 18-18M50 33a18 18 0 0 1-18 18M19 31a13 13 0 0 1 13-13M45 33a13 13 0 0 1-13 13" /></>,
    cat: <><path d="m10 30 2-22 17 12h6L52 8l2 22c5 23-49 30-44 0Z" /><path d="M23 32h1M40 32h1M29 39h6l-3 4ZM32 43c-4 5-8 4-10 1M32 43c4 5 8 4 10 1M7 36l12 2M7 44l12-3M57 36l-12 2M57 44l-12-3" /></>,
  };
  return <svg className={className} viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] ?? paths.star}</svg>;
}
