import { useMemo, useState } from "react";

type Props = {
  images: string[];
};

export default function Gallery({ images }: Props) {
  const safeImages = useMemo(() => images.filter(Boolean), [images]);
  const [active, setActive] = useState(0);

  const current = safeImages[active] ?? safeImages[0];

  return (
    <div>
      {/* Main image */}
      <div className="flex items-center justify-center rounded-md bg-light-gray-3 p-6">
        {current ? (
          <img
            src={current}
            alt="Imagem do produto"
            className="h-[320px] w-full max-w-[520px] object-contain md:h-[520px]"
          />
        ) : (
          <div className="h-[320px] w-full md:h-[520px]" />
        )}
      </div>

      {/* Thumbs */}
      <div className="mt-4 grid grid-cols-5 gap-3">
        {safeImages.slice(0, 5).map((src, idx) => {
          const selected = idx === active;
          return (
            <button
              key={src + idx}
              type="button"
              onClick={() => setActive(idx)}
              className={[
                "flex items-center justify-center rounded-md bg-light-gray-3 p-2",
                selected ? "outline outline-2 outline-primary" : "outline-none",
              ].join(" ")}
              aria-label={`Selecionar imagem ${idx + 1}`}
            >
              <img src={src} alt="" className="h-12 w-full object-contain" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
