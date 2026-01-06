type Option = {
  text: string;
  value: string;
};

type Props = {
  title: string;
  inputType: "checkbox" | "radio";
  name: string; // importante pra radio funcionar
  options: Option[];
};

export default function FilterGroup({ title, inputType, name, options }: Props) {
  return (
    <div>
      <h4 className="text-sm font-bold text-dark-gray-2">{title}</h4>

      <div className="mt-4 space-y-3">
        {options.map((opt) => (
          <label key={opt.value} className="flex items-center gap-3 text-sm text-dark-gray-2">
            <input
              type={inputType}
              name={name}
              value={opt.value}
              className="h-4 w-4 accent-primary"
              // visual apenas → sem state por enquanto
              onChange={() => {}}
            />
            <span>{opt.text}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
