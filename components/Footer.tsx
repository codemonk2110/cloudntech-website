export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-16 border-t border-white/10">
      <div className="container-section py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
        <div className="flex items-center gap-2">
          <img src="/logo.jpg" alt="CLOUDnTECH Logo" className="h-6 w-6 rounded-sm object-cover" />
          <span>© {year} <span className="brand-text text-teal-400">CLOUDnTECH</span>. All rights reserved.</span>
        </div>
        <nav className="flex items-center gap-4">
          <a href="#about" className="hover:text-white">About</a>
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </nav>
      </div>
    </footer>
  );
}


