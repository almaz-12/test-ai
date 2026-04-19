import { useState } from 'react';
import { Link } from 'react-router';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[var(--teal-primary)] rounded-2xl flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <span className="text-xl tracking-tight text-foreground">МедЦентр</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <Link to="/services" className="text-muted-foreground hover:text-[var(--teal-primary)] transition-colors">Услуги</Link>
              <Link to="/doctors" className="text-muted-foreground hover:text-[var(--teal-primary)] transition-colors">Врачи</Link>
              <Link to="/prices" className="text-muted-foreground hover:text-[var(--teal-primary)] transition-colors">Цены</Link>
              <Link to="/blog" className="text-muted-foreground hover:text-[var(--teal-primary)] transition-colors">Блог</Link>
              <Link to="/contacts" className="text-muted-foreground hover:text-[var(--teal-primary)] transition-colors">Контакты</Link>
            </nav>

            {/* CTA Button */}
            <button className="hidden lg:block bg-[var(--teal-primary)] text-white px-6 py-3 rounded-2xl hover:bg-[var(--teal-hover)] transition-all duration-300 shadow-lg shadow-[var(--teal-primary)]/20 hover:shadow-xl hover:shadow-[var(--teal-primary)]/30">
              Записаться на прием
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-3 text-foreground min-w-[44px] min-h-[44px] flex items-center justify-center"
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <nav className="lg:hidden py-4 border-t border-border">
              <div className="flex flex-col gap-2">
                <Link to="/services" className="text-muted-foreground hover:text-[var(--teal-primary)] transition-colors py-3 px-4 rounded-xl hover:bg-[var(--teal-50)]">Услуги</Link>
                <Link to="/doctors" className="text-muted-foreground hover:text-[var(--teal-primary)] transition-colors py-3 px-4 rounded-xl hover:bg-[var(--teal-50)]">Врачи</Link>
                <Link to="/prices" className="text-muted-foreground hover:text-[var(--teal-primary)] transition-colors py-3 px-4 rounded-xl hover:bg-[var(--teal-50)]">Цены</Link>
                <Link to="/blog" className="text-muted-foreground hover:text-[var(--teal-primary)] transition-colors py-3 px-4 rounded-xl hover:bg-[var(--teal-50)]">Блог</Link>
                <Link to="/contacts" className="text-muted-foreground hover:text-[var(--teal-primary)] transition-colors py-3 px-4 rounded-xl hover:bg-[var(--teal-50)]">Контакты</Link>
                <button className="bg-[var(--teal-primary)] text-white px-6 py-4 rounded-2xl hover:bg-[var(--teal-hover)] transition-colors mt-2">
                  Записаться на прием
                </button>
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-[var(--teal-primary)] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white rounded-2xl flex items-center justify-center">
                <svg className="w-6 h-6 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <span className="text-2xl tracking-tight">МедЦентр</span>
            </div>
            <p className="text-white/80 mb-6 max-w-md mx-auto">
              Современная медицина для вашего здоровья и комфорта
            </p>
            <div className="flex items-center justify-center gap-6 mb-6 text-sm">
              <Link to="/about" className="text-white/80 hover:text-white transition-colors">О центре</Link>
              <Link to="/services" className="text-white/80 hover:text-white transition-colors">Услуги</Link>
              <Link to="/prices" className="text-white/80 hover:text-white transition-colors">Цены</Link>
              <Link to="/blog" className="text-white/80 hover:text-white transition-colors">Блог</Link>
            </div>
            <div className="border-t border-white/20 pt-6">
              <p className="text-white/60 text-sm">
                &copy; 2026 МедЦентр. Все права защищены.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
