import { Link } from "react-router-dom";

export type FooterLink = {
  text: string;
  href: string;
};

type Props = {
  title: string;
  links: FooterLink[];
};

export default function FooterColumn({ title, links }: Props) {
  return (
    <div>
      <h4 className="text-sm font-bold text-white">{title}</h4>

      <ul className="mt-4 space-y-3">
        {links.map((item) => (
          <li key={`${title}-${item.text}`}>
            {/* Se href for externo, pode trocar por <a> */}
            <Link
              to={item.href}
              className="text-sm text-white/80 hover:text-white"
            >
              {item.text}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
