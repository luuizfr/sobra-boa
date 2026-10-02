export function Logo({ size = 36, withText = true }: { size?: number; withText?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <svg viewBox="0 0 64 64" width={size} height={size} aria-label="Sobra Boa" role="img">
        <path d="M10 30 h44 a22 22 0 0 1 -44 0 Z" fill="#2e9e57" />
        <path d="M6 30 h52" stroke="#1b6539" strokeWidth="3" strokeLinecap="round" />
        <path d="M32 26 C 24 20, 26 10, 34 8 C 30 14, 36 18, 32 26 Z" fill="#57b876" />
        <circle cx="24" cy="22" r="3.2" fill="#f6b545" />
        <circle cx="40" cy="22" r="3.2" fill="#f6b545" />
        <circle cx="32" cy="20" r="3.2" fill="#ef9f1f" />
      </svg>
      {withText && (
        <span className="font-extrabold tracking-tight text-marca-700 text-xl leading-none">
          Sobra<span className="text-acolhe-500">Boa</span>
        </span>
      )}
    </span>
  );
}
