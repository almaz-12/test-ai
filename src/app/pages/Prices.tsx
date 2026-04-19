import { Link } from 'react-router';

export function Prices() {
  const services = [
    {
      name: 'Первичная консультация (Невролог)',
      description: '45 минут',
      price: '2500 ₽'
    },
    {
      name: 'Первичная консультация (Кардиолог)',
      description: '45 минут',
      price: '2500 ₽'
    },
    {
      name: 'Первичная консультация (Терапевт)',
      description: '30 минут',
      price: '2000 ₽'
    },
    {
      name: 'Повторная консультация',
      description: '30 минут',
      price: '1800 ₽'
    },
    {
      name: 'МРТ головного мозга',
      description: 'без контраста',
      price: '4500 ₽'
    },
    {
      name: 'МРТ позвоночника (один отдел)',
      description: 'без контраста',
      price: '4800 ₽'
    },
    {
      name: 'УЗИ органов брюшной полости',
      description: 'комплексное',
      price: '2200 ₽'
    },
    {
      name: 'ЭКГ с расшифровкой',
      description: '12 отведений',
      price: '1200 ₽'
    }
  ];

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
            <span className="text-foreground">Цены</span>
          </nav>
        </div>
      </section>

      {/* Page Content */}
      <section className="py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page Title */}
          <h1 className="text-5xl sm:text-6xl tracking-tight text-foreground mb-12 text-center">
            Цены на услуги
          </h1>

          {/* Price Table */}
          <div className="bg-white rounded-2xl overflow-hidden border border-border shadow-lg">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="px-6 py-4 text-left text-foreground">Название услуги</th>
                    <th className="px-6 py-4 text-left text-foreground">Описание / Примечания</th>
                    <th className="px-6 py-4 text-right text-foreground">Цена</th>
                  </tr>
                </thead>
                <tbody>
                  {services.map((service, index) => (
                    <tr
                      key={index}
                      className={index % 2 === 0 ? 'bg-white' : 'bg-[var(--muted)]'}
                    >
                      <td className="px-6 py-4 text-foreground">{service.name}</td>
                      <td className="px-6 py-4 text-muted-foreground">{service.description}</td>
                      <td className="px-6 py-4 text-right text-[var(--teal-primary)]">{service.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Note */}
          <div className="mt-6 px-4">
            <p className="text-sm text-muted-foreground leading-relaxed">
              * Цены указаны в информационных целях. Итоговая стоимость может варьироваться в зависимости от
              сложности обследования. Уточняйте у администратора.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
