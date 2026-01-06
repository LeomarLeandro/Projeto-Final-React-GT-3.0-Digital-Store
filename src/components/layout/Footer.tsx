import FooterColumn from "./FooterColumn";
import type { FooterLink } from "./FooterColumn";
import Logo from "./Logo";

import facebook from "../../assets/facebook.svg";
import instagram from "../../assets/instagram.svg";
import twitter from "../../assets/twitter.svg";

export default function Footer() {
  const info: FooterLink[] = [
    { text: "Sobre Drip Store", href: "#" },
    { text: "Segurança", href: "#" },
    { text: "Wishlist", href: "#" },
    { text: "Blog", href: "#" },
    { text: "Trabalhe conosco", href: "#" },
    { text: "Meus pedidos", href: "#" },
  ];

  const categories: FooterLink[] = [
    { text: "Camisetas", href: "#" },
    { text: "Calças", href: "#" },
    { text: "Bonés", href: "#" },
    { text: "Headphones", href: "#" },
    { text: "Tênis", href: "#" },
  ];

  const contact: FooterLink[] = [
    { text: "Av. Santos Dumont, 1510 - 1º andar", href: "#" },
    { text: "Aldeota, Fortaleza - CE", href: "#" },
    { text: "(85) 3051-3411", href: "#" },
  ];

  return (
    <footer className="mt-16 bg-dark-gray text-white">
      <div className="mx-auto w-full max-w-[1200px] px-4">
        {/* TOP (mobile empilhado / desktop em colunas) */}
        <div className="py-12">
          <div className="flex flex-col gap-10 md:flex-row md:gap-12">
            {/* Brand */}
            <div className="md:max-w-[360px]">
              <Logo variant="footer" className="h-9 w-auto" />

              <p className="mt-4 text-sm leading-6 text-white/80">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                eiusmod tempor incididunt ut labore et dolore.
              </p>

              <div className="mt-6 flex items-center gap-4">
                <a href="#" aria-label="Facebook" className="opacity-80 hover:opacity-100">
                  <img src={facebook} alt="" className="h-5 w-5" />
                </a>
                <a href="#" aria-label="Instagram" className="opacity-80 hover:opacity-100">
                  <img src={instagram} alt="" className="h-5 w-5" />
                </a>
                <a href="#" aria-label="Twitter" className="opacity-80 hover:opacity-100">
                  <img src={twitter} alt="" className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Columns */}
            <div className="flex-1">
              {/* Mobile: empilha 1 por linha / Desktop: 3 colunas */}
              <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
                <FooterColumn title="Informações" links={info} />
                <FooterColumn title="Categorias" links={categories} />
                <FooterColumn title="Contato" links={contact} />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/15 py-6">
          <p className="text-center text-xs text-white/70">
            © 2024 Digital Store
          </p>
        </div>
      </div>
    </footer>
  );
}
