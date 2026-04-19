import { Link } from 'react-router';

export function BlogArticle() {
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
            <Link to="/blog" className="text-muted-foreground hover:text-[var(--teal-primary)] transition-colors">
              Блог
            </Link>
            <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-foreground">Как подготовиться к МРТ головного мозга</span>
          </nav>
        </div>
      </section>

      {/* Article Container */}
      <article className="py-16 bg-background">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Article Header */}
          <header className="mb-12">
            <span className="inline-block px-4 py-1.5 bg-[var(--teal-primary)] text-white rounded-full text-sm mb-6">
              Диагностика
            </span>
            <h1 className="text-4xl sm:text-5xl tracking-tight text-foreground mb-6 leading-tight">
              Как подготовиться к МРТ головного мозга: полное руководство
            </h1>
            <div className="flex items-center gap-3 text-muted-foreground mb-6">
              <span>Анна Иванова</span>
              <span>•</span>
              <span>15 октября 2025</span>
              <span>•</span>
              <span>5 минут чтения</span>
            </div>
            <div className="border-t border-border"></div>
          </header>

          {/* Featured Image */}
          <div className="mb-12">
            <div className="relative h-96 sm:h-[400px] bg-gradient-to-br from-[var(--teal-50)] via-white to-[var(--teal-100)] rounded-2xl overflow-hidden border border-border flex items-center justify-center">
              <div className="text-center">
                <svg className="w-20 h-20 mx-auto mb-4 text-[var(--teal-primary)]/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
                <p className="text-lg text-muted-foreground">МРТ-сканер</p>
              </div>
            </div>
          </div>

          {/* Article Body */}
          <div className="prose prose-lg max-w-none">
            {/* Introduction */}
            <p className="text-lg text-foreground leading-relaxed mb-6" style={{ lineHeight: '1.7' }}>
              Магнитно-резонансная томография (МРТ) — это безопасная и безболезненная диагностическая процедура.
              В отличие от компьютерной томографии, МРТ не использует ионизирующее излучение, что делает её одним
              из самых безопасных методов исследования внутренних органов и тканей. В этой статье мы подробно
              расскажем, как правильно подготовиться к процедуре МРТ головного мозга.
            </p>

            {/* Section 1 */}
            <h2 className="text-3xl tracking-tight text-foreground mt-12 mb-6">
              Как подготовиться к МРТ
            </h2>

            <p className="text-lg text-foreground leading-relaxed mb-6" style={{ lineHeight: '1.7' }}>
              Подготовка к МРТ головного мозга не требует специальной диеты или голодания. Однако существует
              несколько важных правил, которые необходимо соблюдать для получения качественных снимков и вашей
              безопасности во время процедуры.
            </p>

            <p className="text-lg text-foreground leading-relaxed mb-6" style={{ lineHeight: '1.7' }}>
              Магнитное поле МРТ-сканера очень сильное, поэтому критически важно удалить все металлические предметы
              перед входом в кабинет. Даже небольшие металлические частицы могут создать артефакты на изображениях
              или, в худшем случае, стать источником опасности.
            </p>

            {/* Bulleted List */}
            <div className="bg-[var(--teal-50)] rounded-2xl p-6 sm:p-8 mb-8">
              <h3 className="text-xl text-foreground mb-4">Основные правила подготовки:</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[var(--teal-primary)] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg text-foreground leading-relaxed">
                    Снимите все металлические украшения, часы, заколки и съемные зубные протезы
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[var(--teal-primary)] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg text-foreground leading-relaxed">
                    Обязательно сообщите врачу о наличии кардиостимулятора, имплантов или металлических осколков
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[var(--teal-primary)] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg text-foreground leading-relaxed">
                    Оставьте банковские карты, телефон и ключи в специальном сейфе
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[var(--teal-primary)] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg text-foreground leading-relaxed">
                    Наденьте удобную одежду без металлических молний и пуговиц
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 bg-[var(--teal-primary)] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-lg text-foreground leading-relaxed">
                    Возьмите с собой результаты предыдущих обследований, если они есть
                  </span>
                </li>
              </ul>
            </div>

            {/* Section 2 */}
            <h2 className="text-3xl tracking-tight text-foreground mt-12 mb-6">
              Что происходит во время сканирования
            </h2>

            <p className="text-lg text-foreground leading-relaxed mb-6" style={{ lineHeight: '1.7' }}>
              Процедура МРТ головного мозга обычно длится от 20 до 45 минут. Вас попросят лечь на специальный
              подвижный стол, который затем переместится внутрь томографа. Во время исследования очень важно
              сохранять полную неподвижность, так как даже небольшое движение может ухудшить качество снимков.
            </p>

            <p className="text-lg text-foreground leading-relaxed mb-6" style={{ lineHeight: '1.7' }}>
              Аппарат МРТ издает характерные громкие звуки — это нормально и не должно вас беспокоить. Вам
              предложат наушники или беберуши для комфорта. В руках у вас будет специальная кнопка — нажмите
              её, если почувствуете себя плохо или захотите остановить процедуру.
            </p>

            <p className="text-lg text-foreground leading-relaxed mb-6" style={{ lineHeight: '1.7' }}>
              Медицинский персонал находится в соседнем помещении и наблюдает за вами через стекло. Связь
              поддерживается через переговорное устройство, так что вы всегда можете сообщить о своих ощущениях.
            </p>

            {/* Section 3 */}
            <h2 className="text-3xl tracking-tight text-foreground mt-12 mb-6">
              После процедуры
            </h2>

            <p className="text-lg text-foreground leading-relaxed mb-6" style={{ lineHeight: '1.7' }}>
              После завершения МРТ вы можете сразу вернуться к обычной жизни — процедура не требует периода
              восстановления. Результаты обследования обычно готовы в течение 24-48 часов. Врач-радиолог
              проанализирует снимки и подготовит подробное заключение, которое затем передадут вашему лечащему
              врачу или отправят вам напрямую.
            </p>

            <p className="text-lg text-foreground leading-relaxed mb-8" style={{ lineHeight: '1.7' }}>
              Если вам делали МРТ с контрастным веществом, рекомендуется пить больше воды в течение дня после
              процедуры, чтобы помочь организму быстрее вывести контраст.
            </p>

            {/* Blockquote */}
            <blockquote className="border-l-4 border-[var(--teal-primary)] pl-6 py-4 my-8 bg-[var(--teal-50)]/50 rounded-r-2xl">
              <p className="text-lg text-foreground italic leading-relaxed mb-2" style={{ lineHeight: '1.7' }}>
                «Большинство пациентов могут возобновить нормальную деятельность сразу после сканирования»
              </p>
              <footer className="text-muted-foreground">— Доктор Анна Иванова</footer>
            </blockquote>

            <p className="text-lg text-foreground leading-relaxed mb-6" style={{ lineHeight: '1.7' }}>
              МРТ головного мозга — это важное исследование, которое помогает выявить множество заболеваний
              на ранних стадиях. Правильная подготовка обеспечит максимально точные результаты и комфорт
              во время процедуры.
            </p>
          </div>

          {/* Back to Articles Link */}
          <div className="mt-12 pt-8 border-t border-border">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-[var(--teal-primary)] hover:gap-3 transition-all group"
            >
              <svg className="w-5 h-5 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span>Вернуться ко всем статьям</span>
            </Link>
          </div>
        </div>
      </article>

      {/* CTA Card */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-gradient-to-br from-[var(--teal-50)] to-[var(--teal-100)] rounded-3xl p-8 sm:p-12 border border-[var(--teal-primary)]/20 text-center">
            <div className="relative z-10">
              <div className="w-16 h-16 bg-[var(--teal-primary)]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-3xl sm:text-4xl tracking-tight text-foreground mb-4">
                Нужно сделать МРТ?
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Запишитесь на прием сегодня и получите скидку 15% на первое посещение
              </p>
              <button className="bg-[var(--teal-primary)] text-white px-8 py-4 rounded-2xl hover:bg-[var(--teal-hover)] transition-all duration-300 shadow-lg shadow-[var(--teal-primary)]/30 hover:shadow-xl hover:shadow-[var(--teal-primary)]/40 hover:-translate-y-0.5">
                Записаться на МРТ
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
