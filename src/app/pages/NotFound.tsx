import { Link } from 'react-router';

export function NotFound() {
  return (
    <div className="min-h-[calc(100vh-250px)] flex items-center justify-center bg-background py-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-12">
          {/* Illustration Placeholder */}
          <div className="inline-flex items-center justify-center w-32 h-32 bg-[var(--teal-50)] rounded-3xl mb-8 relative">
            <svg className="w-16 h-16 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>

          {/* 404 Large Text */}
          <h1 className="text-[120px] leading-none tracking-tight bg-gradient-to-br from-[var(--teal-primary)] to-[var(--teal-light)] bg-clip-text text-transparent mb-6">
            404
          </h1>

          {/* Subheading */}
          <h2 className="text-3xl sm:text-4xl tracking-tight text-foreground mb-6">
            Страница не найдена
          </h2>

          {/* Message */}
          <p className="text-lg text-muted-foreground mb-10 leading-relaxed max-w-lg mx-auto">
            К сожалению, страница, которую вы ищете, не существует или была перемещена.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="bg-[var(--teal-primary)] text-white px-8 py-4 rounded-2xl hover:bg-[var(--teal-hover)] transition-all duration-300 shadow-lg shadow-[var(--teal-primary)]/30 hover:shadow-xl hover:shadow-[var(--teal-primary)]/40 hover:-translate-y-0.5 inline-flex items-center justify-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span>Вернуться на главную</span>
          </Link>
          <Link
            to="/contacts"
            className="bg-white text-[var(--teal-primary)] px-8 py-4 rounded-2xl border-2 border-[var(--teal-primary)] hover:bg-[var(--teal-50)] transition-all duration-300 inline-flex items-center justify-center gap-2"
          >
            <span>Связаться с нами</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
}
