interface RevealTitleProps {
  text: string;
  className?: string;
}

const DELAY_BETWEEN_WORDS_MS = 90;

export function RevealTitle({ text, className }: RevealTitleProps) {
  return (
    <h1 className={className}>
      {text.split(" ").map((word, index) => (
        <span key={`${word}-${index}`}>
          {/* A janela esconde a palavra enquanto ela ainda está abaixo da linha. */}
          <span className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
            <span
              className="inline-block motion-safe:animate-word-up"
              style={{ animationDelay: `${index * DELAY_BETWEEN_WORDS_MS}ms` }}
            >
              {word}
            </span>
          </span>{" "}
        </span>
      ))}
    </h1>
  );
}
