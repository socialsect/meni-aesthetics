/** Questions that open one at a time. The heading sits beside them on wide screens. */
export function Faq({
  title,
  items,
  name,
}: {
  title: React.ReactNode;
  items: { q: string; a: string }[];
  name: string;
}) {
  return (
    <div className="wide:grid wide:grid-cols-[5fr_7fr] wide:gap-[6vw]">
      {title}
      <div className="mt-10 wide:mt-0">
        {items.map((item, i) => (
          <details key={item.q} name={name} open={i === 0} className="answer py-2">
            <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 text-[1.625rem] leading-tight font-light tracking-[-0.015em] wide:text-[2rem]">
              {item.q}
              <svg
                aria-hidden
                viewBox="0 0 24 24"
                className="w-6 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                <path d="M3 12h18" />
                <path className="upright" d="M12 3v18" />
              </svg>
            </summary>
            <p className="max-w-[38rem] pt-2 pb-5 text-pretty">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
