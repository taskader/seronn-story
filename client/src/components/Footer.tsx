interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative border-t border-white/5 bg-black/40 backdrop-blur-2xl">
      <div className="max-w-7xl mx-auto px-8 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: Disclaimer */}
          <div className="text-white/30 text-xs order-2 md:order-1">
            Confidential and proprietary. © 2025 Dayrade Inc. All rights reserved.
          </div>

          {/* Right: Minimal Links */}
          <div className="flex items-center gap-8 order-1 md:order-2">
            <button
              onClick={() => onNavigate('legal')}
              className="text-white/50 hover:text-white text-sm transition-colors"
            >
              Legal
            </button>
            <button
              onClick={() => onNavigate('request-access')}
              className="text-white/50 hover:text-white text-sm transition-colors"
            >
              Request Access
            </button>
            <a
              href="mailto:hello@dayrade.com"
              className="text-white/50 hover:text-white text-sm transition-colors"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
