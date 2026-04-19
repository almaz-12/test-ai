import { useState } from 'react';
import { Link } from 'react-router';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function NeurologyService() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: ''
  });

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Neurology appointment request:', formData);
    alert('Спасибо! Ваша заявка на консультацию невролога принята. Мы свяжемся с вами в ближайшее время.');
    setFormData({ name: '', phone: '', date: '' });
  };

  const includedItems = [
    'Первичный осмотр и сбор анамнеза',
    'Оценка неврологического статуса (рефлексы, координация, чувствительность)',
    'Анализ результатов МРТ/КТ (при наличии)',
    'Индивидуальный план лечения и рекомендации',
    'Направление на дополнительные обследования при необходимости'
  ];

  const neurologists = [
    {
      name: 'Анна Иванова',
      specialty: 'Невролог',
      experience: '15 лет опыта',
      description: 'Специализация: мигрени, головокружения, нарушения сна',
      image: 'https://images.unsplash.com/photo-1643297654397-97b3201abc7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxkb2N0b3IlMjBwcm9mZXNzaW9uYWwlMjBoZWFsdGhjYXJlfGVufDF8fHx8MTc3NjI0NDU0M3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Дмитрий Соколов',
      specialty: 'Невролог, к.м.н.',
      experience: '18 лет опыта',
      description: 'Специализация: заболевания периферической нервной системы',
      image: 'https://images.unsplash.com/photo-1615177393114-bd2917a4f74a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxkb2N0b3IlMjBwcm9mZXNzaW9uYWwlMjBoZWFsdGhjYXJlfGVufDF8fHx8MTc3NjI0NDU0M3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Елена Смирнова',
      specialty: 'Невролог',
      experience: '10 лет опыта',
      description: 'Специализация: сосудистые заболевания головного мозга',
      image: 'https://images.unsplash.com/photo-1640909386733-e5260a325c26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxkb2N0b3IlMjBwcm9mZXNzaW9uYWwlMjBoZWFsdGhjYXJlfGVufDF8fHx8MTc3NjI0NDU0M3ww&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const faqs = [
    {
      question: 'Сколько длится консультация?',
      answer: 'Первичная консультация невролога длится 45-60 минут. Это время необходимо для детального осмотра, сбора анамнеза и разработки индивидуального плана лечения. Повторные консультации обычно занимают 30-40 минут.'
    },
    {
      question: 'Нужно ли приносить результаты МРТ?',
      answer: 'Если у вас есть результаты МРТ, КТ или других обследований, обязательно возьмите их с собой. Это поможет врачу более точно оценить ваше состояние и при необходимости скорректировать план обследования. Если результатов нет, врач может назначить необходимые исследования на консультации.'
    },
    {
      question: 'Требуется ли направление от терапевта?',
      answer: 'Направление от терапевта не требуется. Вы можете записаться на консультацию к неврологу самостоятельно. Однако если у вас есть направление, возьмите его с собой — оно может содержать полезную информацию о вашем состоянии.'
    }
  ];

  return (
    <>
      {/* Breadcrumb Navigation */}
      <section className="bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
            <Link to="/" className="text-muted-foreground hover:text-[var(--teal-primary)] transition-colors">
              Главная
            </Link>
            <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <Link to="/services" className="text-muted-foreground hover:text-[var(--teal-primary)] transition-colors">
              Услуги
            </Link>
            <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-foreground">Неврология</span>
          </nav>
        </div>
      </section>

      {/* Hero Section - Two Column */}
      <section className="py-12 sm:py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 lg:gap-12 items-start">
            {/* Left Column */}
            <div className="w-full bg-white p-6 sm:p-8 lg:p-10 rounded-2xl border border-border shadow-lg">
              <div className="w-16 sm:w-20 h-16 sm:h-20 bg-[var(--teal-50)] rounded-2xl flex items-center justify-center mb-5">
                <span className="text-4xl sm:text-5xl">🧠</span>
              </div>
              <h1 className="text-2xl sm:text-4xl lg:text-5xl tracking-tight text-foreground mb-5">
                Консультация невролога
              </h1>
              <div className="flex items-baseline gap-2 mb-5">
                <span className="text-2xl sm:text-3xl text-[var(--teal-primary)]">от 2500 ₽</span>
              </div>
              <button className="w-full bg-[var(--teal-primary)] text-white py-4 rounded-2xl hover:bg-[var(--teal-hover)] transition-all duration-300 shadow-lg shadow-[var(--teal-primary)]/30 hover:shadow-xl hover:shadow-[var(--teal-primary)]/40 sm:hover:-translate-y-0.5 min-h-[48px]">
                Записаться на прием
              </button>

              {/* Quick Info */}
              <div className="mt-8 pt-8 border-t border-border space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[var(--teal-50)] rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Длительность</p>
                    <p className="text-foreground">45-60 минут</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[var(--teal-50)] rounded-xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Подготовка</p>
                    <p className="text-foreground">Не требуется</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="w-full">
              <h2 className="text-2xl sm:text-3xl tracking-tight text-foreground mb-5 sm:mb-6">О консультации</h2>
              <div className="prose prose-lg max-w-none">
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-4">
                  Консультация невролога — это комплексное обследование, которое включает в себя детальный осмотр,
                  изучение медицинской истории и разработку индивидуального плана лечения.
                </p>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-4">
                  Наши специалисты используют современные методы диагностики для выявления заболеваний нервной системы
                  на ранних стадиях. Мы поможем вам при головных болях, головокружениях, нарушениях сна, онемении
                  конечностей и других неврологических симптомах.
                </p>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                  По результатам консультации вы получите подробные рекомендации по лечению, при необходимости —
                  направления на дополнительные обследования и рецепты на необходимые препараты.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What's Included Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl tracking-tight text-foreground mb-8 sm:mb-12 text-center sm:text-center">Что входит в консультацию</h2>
          <div className="bg-background rounded-2xl p-6 sm:p-8 lg:p-10 border border-border">
            <ul className="space-y-4 sm:space-y-5 pl-1">
              {includedItems.map((item, index) => (
                <li key={index} className="flex items-start gap-3 sm:gap-4">
                  <div className="w-6 h-6 bg-[var(--teal-primary)] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-base sm:text-lg text-foreground" style={{ lineHeight: '1.5' }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Appointment Form Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 lg:p-12 shadow-xl border border-border">
            <div className="text-center mb-8 sm:mb-10">
              <h2 className="text-xl sm:text-3xl lg:text-4xl tracking-tight text-foreground mb-3 sm:mb-4">Записаться на консультацию невролога</h2>
              <p className="text-sm sm:text-base lg:text-lg text-muted-foreground">
                Заполните форму и мы свяжемся с вами для подтверждения записи
              </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block mb-2 text-sm sm:text-base text-foreground">Ваше имя</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-4 sm:px-5 py-3 sm:py-4 text-base rounded-2xl bg-input-background border border-border focus:border-[var(--teal-primary)] focus:ring-2 focus:ring-[var(--teal-primary)]/20 outline-none transition-all min-h-[48px]"
                  placeholder="Иван Иванов"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block mb-2 text-sm sm:text-base text-foreground">Номер телефона</label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className="w-full px-4 sm:px-5 py-3 sm:py-4 text-base rounded-2xl bg-input-background border border-border focus:border-[var(--teal-primary)] focus:ring-2 focus:ring-[var(--teal-primary)]/20 outline-none transition-all min-h-[48px]"
                  placeholder="+7 (900) 123-45-67"
                />
              </div>
              <div>
                <label htmlFor="date" className="block mb-2 text-sm sm:text-base text-foreground">Предпочтительная дата</label>
                <input
                  type="date"
                  id="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                  className="w-full px-4 sm:px-5 py-3 sm:py-4 text-base rounded-2xl bg-input-background border border-border focus:border-[var(--teal-primary)] focus:ring-2 focus:ring-[var(--teal-primary)]/20 outline-none transition-all cursor-pointer min-h-[48px]"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[var(--teal-primary)] text-white py-4 rounded-2xl hover:bg-[var(--teal-hover)] transition-all duration-300 shadow-lg shadow-[var(--teal-primary)]/30 hover:shadow-xl hover:shadow-[var(--teal-primary)]/40 sm:hover:-translate-y-0.5 min-h-[48px]"
              >
                Отправить заявку
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Our Neurologists Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12 lg:mb-16">
            <h2 className="text-2xl sm:text-4xl lg:text-5xl tracking-tight text-foreground mb-3 sm:mb-4">Наши неврологи</h2>
            <p className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto">
              Опытные специалисты с многолетней практикой лечения неврологических заболеваний
            </p>
          </div>
          <div className="space-y-4 sm:space-y-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
            {neurologists.map((doctor, index) => (
              <div
                key={index}
                className="bg-background rounded-2xl border border-border hover:border-[var(--teal-primary)] transition-all duration-300 hover:shadow-xl hover:shadow-[var(--teal-primary)]/10 sm:hover:-translate-y-1 overflow-hidden"
              >
                {/* Mobile: Horizontal Layout */}
                <div className="sm:hidden p-4">
                  <div className="flex gap-4 mb-4">
                    <div className="w-[60px] h-[60px] rounded-full overflow-hidden flex-shrink-0 bg-gray-100">
                      <ImageWithFallback
                        src={doctor.image}
                        alt={doctor.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base text-foreground mb-1 truncate">{doctor.name}</h3>
                      <p className="text-sm text-[var(--teal-primary)] mb-1">{doctor.specialty}</p>
                      <p className="text-sm text-muted-foreground">{doctor.experience}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{doctor.description}</p>
                  <button className="w-full bg-[var(--teal-primary)] text-white py-3 rounded-2xl hover:bg-[var(--teal-hover)] transition-colors duration-300 shadow-md shadow-[var(--teal-primary)]/20 min-h-[48px]">
                    Записаться к врачу
                  </button>
                </div>

                {/* Desktop: Vertical Layout */}
                <div className="hidden sm:block">
                  <div className="relative h-80 overflow-hidden bg-gray-100">
                    <ImageWithFallback
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl text-foreground mb-1">{doctor.name}</h3>
                    <p className="text-[var(--teal-primary)] mb-2">{doctor.specialty}</p>
                    <p className="text-sm text-muted-foreground mb-3">{doctor.experience}</p>
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{doctor.description}</p>
                    <button className="w-full bg-[var(--teal-primary)] text-white py-3 rounded-2xl hover:bg-[var(--teal-hover)] transition-colors duration-300 shadow-md shadow-[var(--teal-primary)]/20 min-h-[48px]">
                      Записаться к врачу
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl tracking-tight text-foreground mb-3 sm:mb-4">Часто задаваемые вопросы</h2>
            <p className="text-sm sm:text-base lg:text-lg text-muted-foreground">
              Ответы на популярные вопросы о консультации невролога
            </p>
          </div>
          <div className="space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left hover:bg-[var(--teal-50)]/50 transition-colors min-h-[48px]"
                >
                  <span className="text-sm sm:text-base lg:text-lg text-foreground pr-3 sm:pr-4">{faq.question}</span>
                  <svg
                    className={`w-5 h-5 text-[var(--teal-primary)] flex-shrink-0 transition-transform duration-300 ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === index && (
                  <div className="px-4 sm:px-6 pb-4 sm:pb-5">
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-gradient-to-br from-[var(--teal-primary)] to-[var(--teal-hover)] rounded-2xl sm:rounded-3xl p-6 sm:p-12 lg:p-16 shadow-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent"></div>
            <div className="relative z-10 text-center">
              <h2 className="text-xl sm:text-3xl lg:text-4xl text-white mb-3 sm:mb-4 tracking-tight">
                Остались вопросы?
              </h2>
              <p className="text-sm sm:text-base lg:text-xl text-white/90 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
                Позвоните нам, и наши специалисты ответят на все ваши вопросы и помогут выбрать удобное время для визита
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                <a
                  href="tel:+78121234567"
                  className="bg-white text-[var(--teal-primary)] px-6 sm:px-8 py-4 rounded-2xl hover:bg-white/95 transition-all duration-300 shadow-lg hover:shadow-xl sm:hover:-translate-y-0.5 inline-flex items-center justify-center gap-3 min-h-[48px] text-sm sm:text-base"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>+7 (812) 123-45-67</span>
                </a>
                <Link
                  to="/services"
                  className="bg-white/10 backdrop-blur-sm text-white border-2 border-white px-6 sm:px-8 py-4 rounded-2xl hover:bg-white/20 transition-all duration-300 inline-flex items-center justify-center gap-2 min-h-[48px] text-sm sm:text-base"
                >
                  <span>Все услуги</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
