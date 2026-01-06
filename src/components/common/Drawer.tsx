type Props = {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
};

export default function Drawer({ open, onClose, title, children }: Props) {
  return (
    <div
      className={[
        "fixed inset-0 z-50",
        open ? "pointer-events-auto" : "pointer-events-none",
      ].join(" ")}
      aria-hidden={!open}
    >
      {/* overlay */}
      <button
        onClick={onClose}
        className={[
          "absolute inset-0 bg-black/40 transition-opacity",
          open ? "opacity-100" : "opacity-0",
        ].join(" ")}
        aria-label="Fechar"
        type="button"
      />

      {/* panel */}
      <div
        className={[
          "absolute left-0 top-0 h-full w-[280px] bg-white shadow-xl transition-transform",
          open ? "translate-x-0" : "-translate-x-full",
        ].join(" ")}
        role="dialog"
        aria-modal="true"
      >
        {title ? (
          <div className="flex items-center justify-between px-5 py-4">
            <h3 className="text-sm font-bold text-dark-gray-2">{title}</h3>
            <button
              onClick={onClose}
              className="text-dark-gray-2"
              aria-label="Fechar"
              type="button"
            >
              ✕
            </button>
          </div>
        ) : null}

        <div className="px-5 pb-6">{children}</div>
      </div>
    </div>
  );
}
