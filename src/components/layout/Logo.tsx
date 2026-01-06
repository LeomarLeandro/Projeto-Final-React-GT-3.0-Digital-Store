import logoHeader from "../../assets/logo-header.svg";
import logoFooter from "../../assets/logo-footer.svg";

type Props = {
  variant?: "header" | "footer";
  className?: string;
};

export default function Logo({ variant = "header", className = "" }: Props) {
  const src = variant === "footer" ? logoFooter : logoHeader;

  return (
    <img
      src={src}
      alt="Digital Store"
      className={className}
      draggable={false}
    />
  );
}
