import { useState } from 'react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Home() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Appointment request:', formData);
    alert('Спасибо! Ваша заявка принята. Мы свяжемся с вами в ближайшее время.');
    setFormData({ name: '', phone: '', service: '', date: '' });
  };

  const services = [
    {
      title: 'Неврология',
      titleEn: 'Neurology',
      description: 'Диагностика и лечение заболеваний нервной системы с использованием современного оборудования и методик',
      icon: '🧠'
    },
    {
      title: 'Кардиология',
      titleEn: 'Cardiology',
      description: 'Комплексное обследование сердечно-сосудистой системы и эффективное лечение кардиологических заболеваний',
      icon: '❤️'
    },
    {
      title: 'Диагностика',
      titleEn: 'Diagnostics',
      description: 'Современная лабораторная и инструментальная диагностика с быстрыми и точными результатами',
      icon: '🔬'
    }
  ];

  const doctors = [
    {
      name: 'Анна Иванова',
      nameEn: 'Anna Ivanova',
      specialty: 'Невролог',
      specialtyEn: 'Neurologist',
      experience: '15 лет опыта',
      image: 'https://images.unsplash.com/photo-1643297654397-97b3201abc7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxkb2N0b3IlMjBwcm9mZXNzaW9uYWwlMjBoZWFsdGhjYXJlfGVufDF8fHx8MTc3NjI0NDU0M3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Михаил Петров',
      nameEn: 'Mikhail Petrov',
      specialty: 'Кардиолог',
      specialtyEn: 'Cardiologist',
      experience: '12 лет опыта',
      image: 'https://images.unsplash.com/photo-1612943705904-e2e101abcd19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxkb2N0b3IlMjBwcm9mZXNzaW9uYWwlMjBoZWFsdGhjYXJlfGVufDF8fHx8MTc3NjI0NDU0M3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Елена Смирнова',
      nameEn: 'Elena Smirnova',
      specialty: 'Терапевт',
      specialtyEn: 'General Practitioner',
      experience: '10 лет опыта',
      image: 'https://images.unsplash.com/photo-1640909386733-e5260a325c26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxkb2N0b3IlMjBwcm9mZXNzaW9uYWwlMjBoZWFsdGhjYXJlfGVufDF8fHx8MTc3NjI0NDU0M3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Дмитрий Соколов',
      nameEn: 'Dmitry Sokolov',
      specialty: 'Хирург',
      specialtyEn: 'Surgeon',
      experience: '18 лет опыта',
      image: 'https://images.unsplash.com/photo-1615177393114-bd2917a4f74a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxkb2N0b3IlMjBwcm9mZXNzaW9uYWwlMjBoZWFsdGhjYXJlfGVufDF8fHx8MTc3NjI0NDU0M3ww&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--teal-50)] via-white to-[var(--teal-100)] opacity-60"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-32 relative">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--teal-50)] rounded-full border border-[var(--teal-primary)]/20 mb-6">
              <div className="w-2 h-2 bg-[var(--teal-primary)] rounded-full animate-pulse"></div>
              <span className="text-sm text-[var(--teal-primary)]">Современный подход к вашему здоровью</span>
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-7xl tracking-tight text-foreground mb-6 leading-tight">
              Забота о вашем здоровье с
              <span className="block text-[var(--teal-primary)]">AI-точностью</span>
            </h1>
            <p className="text-base sm:text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl">
              Современная диагностика и опытные врачи для вашего здоровья и комфорта. Индивидуальный подход к каждому пациенту.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <button className="bg-[var(--teal-primary)] text-white px-6 sm:px-8 py-4 rounded-2xl hover:bg-[var(--teal-hover)] transition-all duration-300 shadow-lg shadow-[var(--teal-primary)]/30 hover:shadow-xl hover:shadow-[var(--teal-primary)]/40 sm:hover:-translate-y-0.5 text-base sm:text-lg min-h-[44px]">
                Выбрать услугу
              </button>
              <button className="bg-white text-[var(--teal-primary)] px-6 sm:px-8 py-4 rounded-2xl border-2 border-[var(--teal-primary)] hover:bg-[var(--teal-50)] transition-all duration-300 text-base sm:text-lg min-h-[44px]">
                Наши врачи
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Services Section */}
      <section id="services" className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground mb-4">Популярные услуги</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
              Профессиональная медицинская помощь в различных направлениях
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 sm:p-8 rounded-2xl border border-border hover:border-[var(--teal-primary)] transition-all duration-300 hover:shadow-xl hover:shadow-[var(--teal-primary)]/10 hover:-translate-y-1 group"
              >
                <div className="w-14 h-14 bg-[var(--teal-50)] rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-[var(--teal-primary)] transition-colors duration-300">
                  <span className="text-3xl group-hover:scale-110 transition-transform duration-300">{service.icon}</span>
                </div>
                <h3 className="text-xl sm:text-2xl text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                <a href="#" className="inline-flex items-center gap-2 text-[var(--teal-primary)] hover:gap-3 transition-all">
                  <span>Подробнее</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Specialists Section */}
      <section id="doctors" className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl tracking-tight text-foreground mb-4">Наши специалисты</h2>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto px-4">
              Команда опытных врачей, которым можно доверить свое здоровье
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.map((doctor, index) => (
              <div
                key={index}
                className="bg-background rounded-2xl overflow-hidden border border-border hover:border-[var(--teal-primary)] transition-all duration-300 hover:shadow-xl hover:shadow-[var(--teal-primary)]/10 hover:-translate-y-1 group"
              >
                <div className="relative h-72 overflow-hidden bg-gray-100">
                  <ImageWithFallback
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl text-foreground mb-1">{doctor.name}</h3>
                  <p className="text-[var(--teal-primary)] mb-2">{doctor.specialty}</p>
                  <p className="text-sm text-muted-foreground mb-4">{doctor.experience}</p>
                  <button className="w-full bg-[var(--teal-primary)] text-white py-3 rounded-2xl hover:bg-[var(--teal-hover)] transition-colors duration-300 shadow-md shadow-[var(--teal-primary)]/20 min-h-[44px]">
                    Записаться
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appointment Form Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-background">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 lg:p-12 shadow-xl border border-border">
            <div className="text-center mb-8 sm:mb-10">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl tracking-tight text-foreground mb-4">Записаться на прием</h2>
              <p className="text-base sm:text-lg text-muted-foreground">
                Заполните форму и мы свяжемся с вами в ближайшее время
              </p>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block mb-2 text-foreground">Ваше имя</label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full px-5 py-4 rounded-2xl bg-input-background border border-border focus:border-[var(--teal-primary)] focus:ring-2 focus:ring-[var(--teal-primary)]/20 outline-none transition-all text-base"
                  placeholder="Иван Иванов"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block mb-2 text-foreground">Номер телефона</label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  className="w-full px-5 py-4 rounded-2xl bg-input-background border border-border focus:border-[var(--teal-primary)] focus:ring-2 focus:ring-[var(--teal-primary)]/20 outline-none transition-all text-base"
                  placeholder="+7 (900) 123-45-67"
                />
              </div>
              <div>
                <label htmlFor="service" className="block mb-2 text-foreground">Выберите услугу</label>
                <select
                  id="service"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  required
                  className="w-full px-5 py-4 rounded-2xl bg-input-background border border-border focus:border-[var(--teal-primary)] focus:ring-2 focus:ring-[var(--teal-primary)]/20 outline-none transition-all appearance-none cursor-pointer text-base"
                >
                  <option value="">Выберите услугу</option>
                  <option value="neurology">Неврология</option>
                  <option value="cardiology">Кардиология</option>
                  <option value="diagnostics">Диагностика</option>
                  <option value="therapy">Терапия</option>
                  <option value="surgery">Хирургия</option>
                </select>
              </div>
              <div>
                <label htmlFor="date" className="block mb-2 text-foreground">Предпочтительная дата</label>
                <input
                  type="date"
                  id="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                  className="w-full px-5 py-4 rounded-2xl bg-input-background border border-border focus:border-[var(--teal-primary)] focus:ring-2 focus:ring-[var(--teal-primary)]/20 outline-none transition-all cursor-pointer"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[var(--teal-primary)] text-white py-4 rounded-2xl hover:bg-[var(--teal-hover)] transition-all duration-300 shadow-lg shadow-[var(--teal-primary)]/30 hover:shadow-xl hover:shadow-[var(--teal-primary)]/40 hover:-translate-y-0.5"
              >
                Отправить заявку
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Contact Block */}
      <section id="contacts" className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl tracking-tight text-foreground mb-6 sm:mb-8">Контактная информация</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[var(--teal-50)] rounded-2xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg text-foreground mb-1">Адрес</h3>
                    <p className="text-muted-foreground">Санкт-Петербург, ул. Медицинская, 5</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[var(--teal-50)] rounded-2xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg text-foreground mb-1">Телефон</h3>
                    <p className="text-muted-foreground">+7 (812) 123-45-67</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[var(--teal-50)] rounded-2xl flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg text-foreground mb-1">Email</h3>
                    <p className="text-muted-foreground">info@medcenter.ru</p>
                  </div>
                </div>
              </div>
              <button className="mt-6 sm:mt-8 bg-[var(--teal-primary)] text-white px-6 sm:px-8 py-4 rounded-2xl hover:bg-[var(--teal-hover)] transition-all duration-300 shadow-lg shadow-[var(--teal-primary)]/30 inline-flex items-center justify-center gap-2 min-h-[44px] w-full sm:w-auto">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                </svg>
                Посмотреть на карте
              </button>
            </div>
            <div className="h-64 sm:h-80 lg:h-96 bg-[var(--teal-50)] rounded-2xl sm:rounded-3xl border border-border overflow-hidden shadow-xl">
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <svg className="w-16 h-16 mx-auto mb-4 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p className="text-lg">Карта местоположения</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
