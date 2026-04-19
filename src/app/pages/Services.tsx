import { Link } from 'react-router';

export function Services() {
  const services = [
    {
      title: 'Неврология',
      titleEn: 'Neurology',
      description: 'Диагностика и лечение заболеваний нервной системы, головные боли, нарушения сна, головокружения',
      icon: '🧠',
      price: 'от 2500 ₽',
      link: '/services/neurology'
    },
    {
      title: 'Кардиология',
      titleEn: 'Cardiology',
      description: 'Обследование сердечно-сосудистой системы, ЭКГ, УЗИ сердца, холтер-мониторинг',
      icon: '❤️',
      price: 'от 3000 ₽',
      link: null
    },
    {
      title: 'Лучевая диагностика',
      titleEn: 'Diagnostic Imaging',
      description: 'МРТ, КТ, рентгенография — современное оборудование для точной диагностики',
      icon: '🔬',
      price: 'от 4500 ₽',
      link: null
    },
    {
      title: 'Терапия',
      titleEn: 'Therapy',
      description: 'Консультация терапевта, диспансеризация, лечение простудных и хронических заболеваний',
      icon: '🩺',
      price: 'от 2000 ₽',
      link: null
    },
    {
      title: 'Офтальмология',
      titleEn: 'Ophthalmology',
      description: 'Проверка зрения, лечение глазных заболеваний, подбор очков и контактных линз',
      icon: '👁️',
      price: 'от 2200 ₽',
      link: null
    },
    {
      title: 'Стоматология',
      titleEn: 'Dentistry',
      description: 'Лечение и профилактика зубов, имплантация, отбеливание, эстетическая стоматология',
      icon: '🦷',
      price: 'от 1800 ₽',
      link: null
    }
  ];

  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden bg-white border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--teal-50)] via-white to-[var(--teal-100)] opacity-60"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl tracking-tight text-foreground mb-6 leading-tight">
              Наши услуги
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Полный спектр медицинских услуг с использованием современного оборудования и передовых методик лечения.
              Профессиональный подход и забота о каждом пациенте.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl border border-border hover:border-[var(--teal-primary)] transition-all duration-300 hover:shadow-xl hover:shadow-[var(--teal-primary)]/10 hover:-translate-y-1 group"
              >
                <div className="w-16 h-16 bg-[var(--teal-50)] rounded-2xl flex items-center justify-center mb-6 group-hover:bg-[var(--teal-primary)] transition-colors duration-300">
                  <span className="text-4xl group-hover:scale-110 transition-transform duration-300">{service.icon}</span>
                </div>
                <h3 className="text-2xl text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed min-h-[72px]">{service.description}</p>
                <div className="flex items-center justify-between mb-6 pb-6 border-b border-border">
                  <span className="text-[var(--teal-primary)] text-xl">{service.price}</span>
                </div>
                <div className="flex gap-3">
                  <button className="flex-1 bg-[var(--teal-primary)] text-white py-3 rounded-2xl hover:bg-[var(--teal-hover)] transition-colors duration-300 shadow-md shadow-[var(--teal-primary)]/20">
                    Записаться
                  </button>
                  {service.link ? (
                    <Link
                      to={service.link}
                      className="px-4 py-3 rounded-2xl border-2 border-[var(--teal-primary)] text-[var(--teal-primary)] hover:bg-[var(--teal-50)] transition-colors duration-300 inline-flex items-center gap-2"
                    >
                      <span className="hidden sm:inline">Подробнее</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  ) : (
                    <button className="px-4 py-3 rounded-2xl border-2 border-[var(--teal-primary)] text-[var(--teal-primary)] hover:bg-[var(--teal-50)] transition-colors duration-300 inline-flex items-center gap-2">
                      <span className="hidden sm:inline">Подробнее</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call-to-Action Banner */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-gradient-to-br from-[var(--teal-primary)] to-[var(--teal-hover)] rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent"></div>
            <div className="relative z-10 text-center">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl text-white mb-4 tracking-tight">
                Не знаете к какому врачу обратиться?
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
                Получите бесплатную консультацию по телефону. Наши специалисты помогут определить необходимого врача и запишут на прием.
              </p>
              <button className="bg-white text-[var(--teal-primary)] px-8 py-4 rounded-2xl hover:bg-white/95 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 inline-flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>Заказать звонок</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-[var(--teal-50)] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-xl text-foreground mb-2">Лицензированные специалисты</h3>
              <p className="text-muted-foreground">Все врачи имеют высшую квалификацию</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[var(--teal-50)] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl text-foreground mb-2">Работаем 24/7</h3>
              <p className="text-muted-foreground">Круглосуточная экстренная помощь</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-[var(--teal-50)] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <h3 className="text-xl text-foreground mb-2">Современное оборудование</h3>
              <p className="text-muted-foreground">Высокоточная диагностика</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
