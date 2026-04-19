import { useState } from 'react';
import { Link } from 'react-router';

export function Contacts() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
    agreeToPolicy: true
  });

  const [requisitesOpen, setRequisitesOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    alert('Спасибо! Мы свяжемся с вами в течение 15 минут.');
    setFormData({ name: '', phone: '', message: '', agreeToPolicy: true });
  };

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
            <span className="text-foreground">Контакты</span>
          </nav>
        </div>
      </section>

      {/* Page Header */}
      <section className="relative overflow-hidden bg-white border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--teal-50)] via-white to-[var(--teal-100)] opacity-60"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative">
          <h1 className="text-5xl sm:text-6xl tracking-tight text-foreground">
            Контакты
          </h1>
        </div>
      </section>

      {/* Two Column Layout */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* LEFT COLUMN - Contact Information */}
            <div className="bg-white rounded-2xl p-8 sm:p-10 border border-border shadow-lg h-fit">
              <h2 className="text-3xl tracking-tight text-foreground mb-8">Контактная информация</h2>

              <div className="space-y-8">
                {/* Address */}
                <div>
                  <div className="flex items-start gap-4 mb-2">
                    <div className="w-12 h-12 bg-[var(--teal-50)] rounded-2xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg text-foreground mb-1">Адрес</h3>
                      <p className="text-muted-foreground">Санкт-Петербург, ул. Медицинская, 5</p>
                      <p className="text-sm text-muted-foreground mt-1">Вход со двора, 2 этаж</p>
                    </div>
                  </div>
                </div>

                {/* Metro */}
                <div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[var(--teal-50)] rounded-2xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg text-foreground mb-1">Метро</h3>
                      <p className="text-muted-foreground">Станция «Медицинская» (7 минут пешком)</p>
                    </div>
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[var(--teal-50)] rounded-2xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg text-foreground mb-2">Телефон</h3>
                      <a href="tel:+78121234567" className="text-muted-foreground hover:text-[var(--teal-primary)] transition-colors block mb-1">
                        +7 (812) 123-45-67 <span className="text-sm">(основной)</span>
                      </a>
                      <a href="tel:+79219876543" className="text-muted-foreground hover:text-[var(--teal-primary)] transition-colors block">
                        +7 (921) 987-65-43 <span className="text-sm">(WhatsApp/Telegram)</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[var(--teal-50)] rounded-2xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg text-foreground mb-1">Email</h3>
                      <a href="mailto:info@medcenter.ru" className="text-muted-foreground hover:text-[var(--teal-primary)] transition-colors">
                        info@medcenter.ru
                      </a>
                    </div>
                  </div>
                </div>

                {/* Working Hours */}
                <div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[var(--teal-50)] rounded-2xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg text-foreground mb-2">Время работы</h3>
                      <div className="space-y-1 text-muted-foreground">
                        <p>Понедельник – Пятница: 8:00 – 21:00</p>
                        <p>Суббота: 9:00 – 18:00</p>
                        <p>Воскресенье: 10:00 – 16:00</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* For Legal Entities */}
                <div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-[var(--teal-50)] rounded-2xl flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg text-foreground mb-1">Для юридических лиц</h3>
                      <a href="mailto:partner@medcenter.ru" className="text-muted-foreground hover:text-[var(--teal-primary)] transition-colors">
                        partner@medcenter.ru
                      </a>
                    </div>
                  </div>
                </div>

                {/* Social Media */}
                <div className="pt-6 border-t border-border">
                  <h3 className="text-lg text-foreground mb-4">Мы в социальных сетях</h3>
                  <div className="flex gap-3">
                    <a
                      href="https://t.me/medcenter"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-[#0088cc] rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                    >
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161c-.18 1.897-.962 6.502-1.359 8.627-.168.9-.5 1.201-.82 1.23-.697.064-1.226-.461-1.901-.903-1.056-.692-1.653-1.123-2.678-1.799-1.185-.781-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.139-5.062 3.345-.479.329-.913.489-1.302.481-.428-.008-1.252-.241-1.865-.44-.752-.244-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.831-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635.099-.002.321.023.465.14.121.099.154.232.17.326.016.094.036.308.02.474z"/>
                      </svg>
                    </a>
                    <a
                      href="https://wa.me/79219876543"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-[#25D366] rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                    >
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                      </svg>
                    </a>
                    <a
                      href="https://vk.com/medcenter"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 bg-[#0077FF] rounded-full flex items-center justify-center hover:scale-110 transition-transform"
                    >
                      <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M15.684 0H8.316C1.592 0 0 1.592 0 8.316v7.368C0 22.408 1.592 24 8.316 24h7.368C22.408 24 24 22.408 24 15.684V8.316C24 1.592 22.391 0 15.684 0zm3.692 17.123h-1.744c-.66 0-.864-.525-2.05-1.727-1.033-1-1.49-1.135-1.744-1.135-.356 0-.458.102-.458.593v1.575c0 .424-.135.678-1.253.678-1.846 0-3.896-1.118-5.335-3.202C4.624 10.857 4.03 8.57 4.03 8.096c0-.254.102-.491.593-.491h1.744c.44 0 .61.203.78.677.863 2.49 2.303 4.675 2.896 4.675.22 0 .322-.102.322-.66V9.721c-.068-1.186-.695-1.287-.695-1.71 0-.203.17-.407.44-.407h2.744c.373 0 .508.203.508.643v3.473c0 .372.17.508.271.508.22 0 .407-.136.813-.542 1.254-1.406 2.151-3.574 2.151-3.574.119-.254.322-.491.763-.491h1.744c.525 0 .644.27.525.643-.22 1.017-2.354 4.031-2.354 4.031-.186.305-.254.44 0 .78.186.254.796.78 1.203 1.253.745.847 1.32 1.558 1.473 2.05.17.49-.085.744-.576.744z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN - Contact Form */}
            <div className="bg-white rounded-2xl p-8 sm:p-10 border border-border shadow-lg h-fit">
              <h2 className="text-3xl tracking-tight text-foreground mb-4">Остались вопросы?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Оставьте свои данные и мы перезвоним вам в течение 15 минут
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block mb-2 text-foreground">Ваше имя</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full px-5 py-4 rounded-2xl bg-input-background border border-border focus:border-[var(--teal-primary)] focus:ring-2 focus:ring-[var(--teal-primary)]/20 outline-none transition-all"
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
                    className="w-full px-5 py-4 rounded-2xl bg-input-background border border-border focus:border-[var(--teal-primary)] focus:ring-2 focus:ring-[var(--teal-primary)]/20 outline-none transition-all"
                    placeholder="+7 (900) 123-45-67"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block mb-2 text-foreground">Ваш вопрос или удобное время</label>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={5}
                    className="w-full px-5 py-4 rounded-2xl bg-input-background border border-border focus:border-[var(--teal-primary)] focus:ring-2 focus:ring-[var(--teal-primary)]/20 outline-none transition-all resize-none"
                    placeholder="Напишите ваш вопрос или укажите удобное время для звонка"
                  />
                </div>

                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="agreeToPolicy"
                    checked={formData.agreeToPolicy}
                    onChange={(e) => setFormData({ ...formData, agreeToPolicy: e.target.checked })}
                    required
                    className="mt-1 w-5 h-5 rounded border-border text-[var(--teal-primary)] focus:ring-2 focus:ring-[var(--teal-primary)]/20 cursor-pointer"
                  />
                  <label htmlFor="agreeToPolicy" className="text-sm text-muted-foreground cursor-pointer">
                    Я согласен с{' '}
                    <a href="#" className="text-[var(--teal-primary)] hover:underline">
                      политикой конфиденциальности
                    </a>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[var(--teal-primary)] text-white py-4 rounded-2xl hover:bg-[var(--teal-hover)] transition-all duration-300 shadow-lg shadow-[var(--teal-primary)]/30 hover:shadow-xl hover:shadow-[var(--teal-primary)]/40 hover:-translate-y-0.5"
                >
                  Отправить сообщение
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl tracking-tight text-foreground mb-8 text-center">Как нас найти</h2>
          <div className="relative h-[400px] bg-[var(--teal-50)] rounded-3xl border border-border overflow-hidden shadow-xl">
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-lg">
                <svg className="w-10 h-10 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-2xl text-foreground mb-2">Интерактивная карта</h3>
              <p className="text-lg text-muted-foreground mb-6">Yandex Maps / Google Maps</p>
              <div className="flex gap-4">
                <button className="bg-[var(--teal-primary)] text-white px-6 py-3 rounded-2xl hover:bg-[var(--teal-hover)] transition-colors">
                  Открыть в Яндекс.Картах
                </button>
                <button className="bg-white text-[var(--teal-primary)] px-6 py-3 rounded-2xl border-2 border-[var(--teal-primary)] hover:bg-[var(--teal-50)] transition-colors">
                  Google Maps
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Requisites Section */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-border overflow-hidden shadow-lg">
            <button
              onClick={() => setRequisitesOpen(!requisitesOpen)}
              className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-[var(--teal-50)]/50 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[var(--teal-50)] rounded-2xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-2xl text-foreground">Реквизиты организации</h2>
                  <p className="text-sm text-muted-foreground">Нажмите для просмотра</p>
                </div>
              </div>
              <svg
                className={`w-6 h-6 text-[var(--teal-primary)] transition-transform duration-300 ${
                  requisitesOpen ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {requisitesOpen && (
              <div className="px-8 pb-8 border-t border-border">
                <div className="grid sm:grid-cols-2 gap-6 pt-6">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Полное наименование</p>
                    <p className="text-foreground">ООО «МедЦентр»</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">ИНН</p>
                    <p className="text-foreground">7812345678</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">ОГРН</p>
                    <p className="text-foreground">1234567890123</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Лицензия</p>
                    <p className="text-foreground">ЛО-78-01-123456 от 15.03.2020</p>
                  </div>
                  <div className="sm:col-span-2">
                    <p className="text-sm text-muted-foreground mb-1">Юридический адрес</p>
                    <p className="text-foreground">190000, Санкт-Петербург, ул. Медицинская, д. 5</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
