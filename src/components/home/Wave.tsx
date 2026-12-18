/** A section heading whose letters rise out of their own line, one after another. Words never break. */
export function Wave({ text, className }: { text: string; className: string }) {
  return (
    <h2 aria-label={text} className={className}>
      <span aria-hidden data-wave>
        {text.split(" ").map((word, w) => (
          <span key={w}>
            {w > 0 && " "}
            <span className="-mt-[0.1em] -mb-[0.2em] inline-block overflow-hidden pt-[0.1em] pr-[0.04em] pb-[0.2em] align-top">
              {[...word].map((letter, i) => (
                <span key={i} data-char className="inline-block origin-bottom-left">
                  {letter}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </h2>
  );
}
