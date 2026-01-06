import { Link } from "react-router-dom";

type SectionLink = { text: string; href: string };

type Props = {
  title: string;
  titleAlign?: "left" | "center";
  link?: SectionLink;
  children: React.ReactNode;
  className?: string;
};

export default function Section({
  title,
  titleAlign = "left",
  link,
  children,
  className = "",
}: Props) {
  return (
    <section className={className}>
      <div className="mx-auto w-full max-w-[1200px] px-4">
        <div className="mb-5 flex items-center justify-between gap-4">
          <h2
            className={[
              "text-xl font-bold text-dark-gray-2 md:text-2xl",
              titleAlign === "center" ? "mx-auto text-center" : "",
            ].join(" ")}
          >
            {title}
          </h2>

          {link ? (
            <Link to={link.href} className="text-base font-semibold text-primary">
              {link.text} →
            </Link>
          ) : null}
        </div>

        {children}
      </div>
    </section>
  );
}
