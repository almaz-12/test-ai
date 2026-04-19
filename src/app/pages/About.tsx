import { Link } from 'react-router';

export function About() {
  return (
    <>
      {/* Breadcrumb Navigation */}
      <section className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm">
            <Link to="/" className="text-muted-foreground hover:text-[var(--teal-primary)] transition-colors">
              Главная
            </Link>
            <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-foreground">О центре</span>
          </nav>
        </div>
      </section>

      {/* Page Content */}
      <section className="py-20 bg-background">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Title */}
          <h1 className="text-5xl sm:text-6xl tracking-tight text-foreground mb-12">
            О МедЦентре
          </h1>

          {/* Text Content */}
          <div className="space-y-6 mb-12">
            <p className="text-lg text-foreground leading-relaxed" style={{ lineHeight: '1.7' }}>
              МедЦентр был основан в 2015 году с миссией предоставления качественной и доступной медицинской
              помощи взрослым в Санкт-Петербурге. Мы объединяем современное диагностическое оборудование с
              командой опытных специалистов более чем по 15 медицинским направлениям. Наш подход основан на
              доказательной медицине и индивидуальном плане лечения для каждого пациента.
            </p>

            <p className="text-lg text-foreground leading-relaxed" style={{ lineHeight: '1.7' }}>
              Клиника оснащена современными аппаратами МРТ и КТ, отделением ультразвуковой диагностики и
              комфортным стационаром дневного пребывания. Мы работаем с ведущими страховыми компаниями, а
              также предлагаем доступные цены для самоплательщиков. Ваше здоровье — наш приоритет.
            </p>
          </div>

          {/* Image Placeholder */}
          <div className="relative h-[300px] bg-gray-100 rounded-2xl overflow-hidden border border-border flex items-center justify-center">
            <div className="text-center">
              <svg className="w-20 h-20 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <p className="text-lg text-muted-foreground">Фото клиники / Интерьер</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
