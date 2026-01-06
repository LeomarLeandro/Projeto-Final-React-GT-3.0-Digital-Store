import { useState } from "react";

type Option = { label: string; value: string };

type Props = {
  title: string;
  type: "text" | "color";
  shape?: "square" | "circle";
  options: Option[];
};

export default function ProductOptions({
  title,
  type,
  shape = "square",
  options,
}: Props) {
  const [selected, setSelected] = useState(options[0]?.value ?? "");

  return (
    <div>
      <p className="text-sm font-bold text-dark-gray-2">{title}</p>

      <div className="mt-3 flex flex-wrap gap-3">
        {options.map((opt) => {
          const isSelected = opt.value === selected;
          const base =
            "flex items-center justify-center border text-sm font-bold transition";

          const shapeClass =
            shape === "circle" ? "h-8 w-8 rounded-full" : "h-10 w-10 rounded-md";

          const selectedClass = isSelected
            ? "border-primary"
            : "border-light-gray-2";

          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => setSelected(opt.value)}
              className={[base, shapeClass, selectedClass].join(" ")}
              aria-label={`Selecionar ${opt.label}`}
              style={
                type === "color"
                  ? { backgroundColor: opt.value }
                  : undefined
              }
            >
              {type === "text" ? (
                <span className="text-dark-gray-2">{opt.label}</span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
