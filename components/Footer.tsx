export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black/50 backdrop-blur-md border-t border-white/10 py-8 mt-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-sm text-gray-400">© {year} Just Because Labs LLC. All rights reserved.</p>
            <p className="text-xs text-gray-500 mt-1">Because vibes are everything.</p>
          </div>
          <nav className="flex flex-col items-center gap-2 text-sm sm:flex-row sm:gap-6">
            <a href="https://tote.fyi" target="_blank" rel="noopener" className="text-gray-400 hover:text-purple-400 transition-colors">
              Tote, save and organize anything
            </a>
            <a href="/portfolio" className="text-gray-400 hover:text-purple-400 transition-colors">
              Portfolio
            </a>
            <a href="/contact" className="text-gray-400 hover:text-purple-400 transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
