import { NavLink, useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";
import Drawer from "../common/Drawer";
import Logo from "./Logo";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm ${
    isActive
      ? "text-primary font-semibold underline underline-offset-[10px] decoration-2"
      : "text-dark-gray-2 hover:text-primary"
  }`;

export default function Header() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [term, setTerm] = useState(searchParams.get("filter") ?? "");
  const [menuOpen, setMenuOpen] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const value = term.trim();
    navigate(value ? `/products?filter=${encodeURIComponent(value)}` : "/products");
    setMenuOpen(false);
  }

  return (
    <header className="border-b border-light-gray-3 bg-white">
      <div className="mx-auto w-full max-w-[1200px] px-4">
        {/* Top row */}
        <div className="flex items-center gap-3 py-4 md:py-5">
          {/* Hamburger (mobile) */}
          <button
            type="button"
            className="md:hidden"
            aria-label="Abrir menu"
            onClick={() => setMenuOpen(true)}
          >
            ☰
          </button>

          <Logo variant="header" className="h-8 w-auto md:h-9" />

          {/* Search (desktop) */}
          <form onSubmit={onSubmit} className="hidden flex-1 md:block">
            <div className="relative">
              <input
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                placeholder="Pesquisar produto..."
                className="w-full rounded-md border border-light-gray-3 bg-light-gray-3/40 px-4 py-3 pr-12 text-sm outline-none focus:border-primary"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-light-gray"
                aria-label="Buscar"
              >
                🔍
              </button>
            </div>
          </form>

          {/* Right actions (desktop) */}
          <div className="ml-auto hidden items-center gap-6 md:flex">
            <a href="#" className="text-sm text-dark-gray-2 underline underline-offset-4">
              Cadastre-se
            </a>
            <a
              href="#"
              className="inline-flex h-10 w-[114px] items-center justify-center rounded-md bg-primary text-sm font-bold text-white"
            >
              Entrar
            </a>

            <button className="relative" aria-label="Carrinho">
              🛒
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                2
              </span>
            </button>
          </div>

          {/* Right icons (mobile) */}
          <div className="ml-auto flex items-center gap-3 md:hidden">
            <button aria-label="Buscar" type="button">🔍</button>
            <button className="relative" aria-label="Carrinho" type="button">
              🛒
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-white">
                2
              </span>
            </button>
          </div>
        </div>

        {/* Nav (desktop) */}
        <nav className="hidden gap-6 pb-4 md:flex">
          <NavLink to="/" className={navLinkClass}>Home</NavLink>
          <NavLink to="/products" className={navLinkClass}>Produtos</NavLink>
          <a className="text-sm text-dark-gray-2 hover:text-primary" href="#">Categorias</a>
          <a className="text-sm text-dark-gray-2 hover:text-primary" href="#">Meus Pedidos</a>
        </nav>

        {/* Search (mobile - abaixo) */}
        <form onSubmit={onSubmit} className="pb-4 md:hidden">
          <div className="relative">
            <input
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="Pesquisar produto..."
              className="w-full rounded-md border border-light-gray-3 bg-light-gray-3/40 px-4 py-3 pr-12 text-sm outline-none focus:border-primary"
            />
            <button
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-light-gray"
              aria-label="Buscar"
            >
              🔍
            </button>
          </div>
        </form>
      </div>

      {/* Drawer menu (mobile) */}
      <Drawer open={menuOpen} onClose={() => setMenuOpen(false)} title="Páginas">
        <div className="space-y-4 pt-2">
          <NavLink
  to="/"
  onClick={() => setMenuOpen(false)}
  className={({ isActive }) =>
    `block text-sm ${
      isActive
        ? "text-primary font-semibold underline underline-offset-4"
        : "text-dark-gray-2"
    }`
  }
>
  Home
</NavLink>

<NavLink
  to="/products"
  onClick={() => setMenuOpen(false)}
  className={({ isActive }) =>
    `block text-sm ${
      isActive
        ? "text-primary font-semibold underline underline-offset-4"
        : "text-dark-gray-2"
    }`
  }
>
  Produtos
</NavLink>

          <a className="block text-sm text-dark-gray-2 hover:text-primary" href="#">Categorias</a>
          <a className="block text-sm text-dark-gray-2 hover:text-primary" href="#">Meus Pedidos</a>
        </div>

        <div className="my-6 h-px w-full bg-light-gray-2" />

        <div className="space-y-4">
          <a
            href="#"
            className="flex h-12 w-full items-center justify-center rounded-md bg-primary text-sm font-bold text-white"
          >
            Entrar
          </a>
          <a href="#" className="block text-center text-sm text-dark-gray-2 underline underline-offset-4">
            Cadastre-se
          </a>
        </div>
      </Drawer>
    </header>
  );
}
