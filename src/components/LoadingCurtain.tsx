interface LoadingCurtainProps {
  visible: boolean;
}

export function LoadingCurtain({ visible }: LoadingCurtainProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-hidden={!visible}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#070a18] px-6 text-center transition-opacity duration-500 ease-out ${
        visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="relative flex items-center justify-center w-24 h-24 mb-6">
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#b8a5e3]/15 blur-xl"
        />
        <svg
          viewBox="0 0 80 80"
          className="w-16 h-16 text-[#f6efe6] animate-gentle-float"
          aria-hidden="true"
        >
          <path
            d="M46 14a24 24 0 1 0 20 37.3A20 20 0 0 1 46 14Z"
            fill="currentColor"
            opacity="0.92"
          />
          <path
            d="M57 22l1.6 4.4L63 28l-4.4 1.6L57 34l-1.6-4.4L51 28l4.4-1.6Z"
            fill="#e3b5c8"
          />
          <circle cx="24" cy="24" r="1.6" fill="#b8a5e3" />
        </svg>
      </div>
      <p className="font-serif text-2xl sm:text-3xl tracking-wide text-[#f6efe6]/95">
        Gathering the stars for Memo…
      </p>
      <p className="mt-2 text-sm text-[#d7dce8]/70">
        December 6th · A little universe awaits
      </p>
    </div>
  );
}
