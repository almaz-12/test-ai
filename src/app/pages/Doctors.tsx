import { useState } from 'react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Doctors() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const specialties = [
    { id: 'all', label: 'Все', labelEn: 'All' },
    { id: 'neurology', label: 'Неврология', labelEn: 'Neurology' },
    { id: 'cardiology', label: 'Кардиология', labelEn: 'Cardiology' },
    { id: 'diagnostics', label: 'Диагностика', labelEn: 'Diagnostics' },
    { id: 'therapy', label: 'Терапия', labelEn: 'Therapy' },
    { id: 'ophthalmology', label: 'Офтальмология', labelEn: 'Ophthalmology' },
    { id: 'dentistry', label: 'Стоматология', labelEn: 'Dentistry' }
  ];

  const doctors = [
    {
      id: 1,
      name: 'Анна Иванова',
      nameEn: 'Anna Ivanova',
      specialty: 'Невролог',
      specialtyEn: 'Neurologist',
      specialtyId: 'neurology',
      experience: '15 лет опыта',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1643297654397-97b3201abc7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxkb2N0b3IlMjBwcm9mZXNzaW9uYWwlMjBoZWFsdGhjYXJlfGVufDF8fHx8MTc3NjI0NDU0M3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 2,
      name: 'Михаил Петров',
      nameEn: 'Mikhail Petrov',
      specialty: 'Кардиолог',
      specialtyEn: 'Cardiologist',
      specialtyId: 'cardiology',
      experience: '12 лет опыта',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1612943705904-e2e101abcd19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw4fHxkb2N0b3IlMjBwcm9mZXNzaW9uYWwlMjBoZWFsdGhjYXJlfGVufDF8fHx8MTc3NjI0NDU0M3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 3,
      name: 'Елена Смирнова',
      nameEn: 'Elena Smirnova',
      specialty: 'Терапевт',
      specialtyEn: 'General Practitioner',
      specialtyId: 'therapy',
      experience: '10 лет опыта',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1640909386733-e5260a325c26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxkb2N0b3IlMjBwcm9mZXNzaW9uYWwlMjBoZWFsdGhjYXJlfGVufDF8fHx8MTc3NjI0NDU0M3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 4,
      name: 'Дмитрий Соколов',
      nameEn: 'Dmitry Sokolov',
      specialty: 'Хирург',
      specialtyEn: 'Surgeon',
      specialtyId: 'therapy',
      experience: '18 лет опыта',
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1615177393114-bd2917a4f74a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw3fHxkb2N0b3IlMjBwcm9mZXNzaW9uYWwlMjBoZWFsdGhjYXJlfGVufDF8fHx8MTc3NjI0NDU0M3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 5,
      name: 'Ольга Козлова',
      nameEn: 'Olga Kozlova',
      specialty: 'Офтальмолог',
      specialtyEn: 'Ophthalmologist',
      specialtyId: 'ophthalmology',
      experience: '14 лет опыта',
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1643297653753-2d3f459edc6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxkb2N0b3IlMjBwcm9mZXNzaW9uYWwlMjBoZWFsdGhjYXJlfGVufDF8fHx8MTc3NjI0NDU0M3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 6,
      name: 'Александр Волков',
      nameEn: 'Alexander Volkov',
      specialty: 'Стоматолог',
      specialtyEn: 'Dentist',
      specialtyId: 'dentistry',
      experience: '9 лет опыта',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1612276529731-4b21494e6d71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw5fHxkb2N0b3IlMjBwcm9mZXNzaW9uYWwlMjBoZWFsdGhjYXJlfGVufDF8fHx8MTc3NjI0NDU0M3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 7,
      name: 'Наталья Морозова',
      nameEn: 'Natalia Morozova',
      specialty: 'Невролог',
      specialtyEn: 'Neurologist',
      specialtyId: 'neurology',
      experience: '11 лет опыта',
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1666886573681-a8fbe983a3fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBwcm9mZXNzaW9uYWwlMjBoZWFsdGhjYXJlfGVufDF8fHx8MTc3NjI0NDU0M3ww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      id: 8,
      name: 'Игорь Новиков',
      nameEn: 'Igor Novikov',
      specialty: 'Кардиолог',
      specialtyEn: 'Cardiologist',
      specialtyId: 'cardiology',
      experience: '16 лет опыта',
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1614105687119-93b4f75e8ca9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxMHx8ZG9jdG9yJTIwcHJvZmVzc2lvbmFsJTIwaGVhbHRoY2FyZXxlbnwxfHx8fDE3NzYyNDQ1NDN8MA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesFilter = activeFilter === 'all' || doctor.specialtyId === activeFilter;
    const matchesSearch = searchQuery === '' ||
      doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            className={`w-4 h-4 ${
              star <= Math.floor(rating)
                ? 'text-yellow-400 fill-yellow-400'
                : star - 0.5 <= rating
                ? 'text-yellow-400'
                : 'text-gray-300'
            }`}
            fill={star - 0.5 <= rating && star > Math.floor(rating) ? 'url(#half)' : 'currentColor'}
            stroke="currentColor"
            strokeWidth={0.5}
            viewBox="0 0 24 24"
          >
            {star - 0.5 <= rating && star > Math.floor(rating) && (
              <defs>
                <linearGradient id="half">
                  <stop offset="50%" stopColor="currentColor" />
                  <stop offset="50%" stopColor="#d1d5db" />
                </linearGradient>
              </defs>
            )}
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        ))}
        <span className="text-sm text-foreground ml-1">{rating.toFixed(1)}</span>
      </div>
    );
  };

  return (
    <>
      {/* Page Header */}
      <section className="relative overflow-hidden bg-white border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--teal-50)] via-white to-[var(--teal-100)] opacity-60"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl tracking-tight text-foreground mb-6 leading-tight">
              Наши специалисты
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Опытные врачи по 15+ медицинским направлениям готовы помочь вам
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar and Search */}
      <section className="py-8 bg-background border-b border-border sticky top-20 z-40 backdrop-blur-md bg-background/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search Bar */}
          <div className="mb-6">
            <div className="relative max-w-2xl mx-auto">
              <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Поиск по имени врача или специальности"
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-border focus:border-[var(--teal-primary)] focus:ring-2 focus:ring-[var(--teal-primary)]/20 outline-none transition-all"
              />
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="overflow-x-auto">
            <div className="flex gap-2 min-w-max">
              {specialties.map((specialty) => (
                <button
                  key={specialty.id}
                  onClick={() => setActiveFilter(specialty.id)}
                  className={`px-6 py-3 rounded-2xl transition-all duration-300 whitespace-nowrap ${
                    activeFilter === specialty.id
                      ? 'bg-[var(--teal-primary)] text-white shadow-lg shadow-[var(--teal-primary)]/30'
                      : 'bg-white text-muted-foreground hover:bg-[var(--teal-50)] hover:text-[var(--teal-primary)] border border-border'
                  }`}
                >
                  {specialty.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredDoctors.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-[var(--teal-50)] rounded-3xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-2xl text-foreground mb-2">Врачи не найдены</h3>
              <p className="text-muted-foreground">Попробуйте изменить фильтры или поисковой запрос</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredDoctors.map((doctor) => (
                <div
                  key={doctor.id}
                  className="bg-white rounded-2xl p-6 border border-border hover:border-[var(--teal-primary)] transition-all duration-300 hover:shadow-xl hover:shadow-[var(--teal-primary)]/10 hover:-translate-y-1"
                >
                  <div className="flex flex-col items-center text-center mb-4">
                    <div className="w-24 h-24 rounded-full overflow-hidden mb-4 ring-4 ring-[var(--teal-50)]">
                      <ImageWithFallback
                        src={doctor.image}
                        alt={doctor.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="text-lg text-foreground mb-1">{doctor.name}</h3>
                    <p className="text-[var(--teal-primary)] mb-2">{doctor.specialty}</p>
                    <p className="text-sm text-muted-foreground mb-3">{doctor.experience}</p>
                    {renderStars(doctor.rating)}
                  </div>
                  <div className="space-y-2 pt-4 border-t border-border">
                    <button className="w-full bg-[var(--teal-primary)] text-white py-3 rounded-2xl hover:bg-[var(--teal-hover)] transition-colors duration-300 shadow-md shadow-[var(--teal-primary)]/20">
                      Записаться
                    </button>
                    <button className="w-full bg-white text-[var(--teal-primary)] py-3 rounded-2xl border-2 border-[var(--teal-primary)] hover:bg-[var(--teal-50)] transition-colors duration-300">
                      Смотреть профиль
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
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
                Не можете найти нужного специалиста?
              </h2>
              <p className="text-xl text-white/90 mb-2 max-w-2xl mx-auto leading-relaxed">
                Позвоните нам для бесплатной консультации
              </p>
              <a href="tel:+78121234567" className="text-2xl text-white mb-8 inline-block">
                +7 (812) 123-45-67
              </a>
              <div className="mt-6">
                <a
                  href="tel:+78121234567"
                  className="bg-white text-[var(--teal-primary)] px-8 py-4 rounded-2xl hover:bg-white/95 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 inline-flex items-center gap-3"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>Позвонить сейчас</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
