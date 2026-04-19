import { useState } from 'react';
import { Link } from 'react-router';

export function Blog() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const categories = [
    { id: 'all', label: 'Все статьи' },
    { id: 'diagnostics', label: 'Диагностика' },
    { id: 'neurology', label: 'Неврология' },
    { id: 'cardiology', label: 'Кардиология' },
    { id: 'prevention', label: 'Профилактика' },
    { id: 'news', label: 'Новости' }
  ];

  const featuredArticle = {
    id: 1,
    category: 'Диагностика',
    categoryId: 'diagnostics',
    title: 'Как подготовиться к МРТ головного мозга: полное руководство',
    description: 'Все, что нужно знать перед МРТ-обследованием: чек-лист подготовки, противопоказания и что ожидать во время процедуры.',
    author: 'Анна Иванова',
    date: '15 октября 2025',
    readTime: '5 мин',
    image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800'
  };

  const articles = [
    {
      id: 2,
      category: 'Неврология',
      categoryId: 'neurology',
      title: '5 ранних признаков инсульта',
      description: 'Узнайте, как распознать симптомы инсульта и что делать в первые минуты',
      author: 'Дмитрий Соколов',
      date: '12 октября 2025',
      readTime: '4 мин',
      image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400'
    },
    {
      id: 3,
      category: 'Неврология',
      categoryId: 'neurology',
      title: 'Мигрень: современные методы лечения',
      description: 'Обзор эффективных подходов к лечению и профилактике мигрени',
      author: 'Наталья Морозова',
      date: '10 октября 2025',
      readTime: '6 мин',
      image: 'https://images.unsplash.com/photo-1584467541268-b040f83be3fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400'
    },
    {
      id: 4,
      category: 'Кардиология',
      categoryId: 'cardiology',
      title: 'Как контролировать артериальное давление',
      description: 'Практические советы по мониторингу и поддержанию здорового давления',
      author: 'Михаил Петров',
      date: '8 октября 2025',
      readTime: '5 мин',
      image: 'https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400'
    },
    {
      id: 5,
      category: 'Профилактика',
      categoryId: 'prevention',
      title: 'Витамин D: почему он важен и как восполнить дефицит',
      description: 'Роль витамина D в организме и признаки его нехватки',
      author: 'Елена Смирнова',
      date: '5 октября 2025',
      readTime: '4 мин',
      image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400'
    },
    {
      id: 6,
      category: 'Диагностика',
      categoryId: 'diagnostics',
      title: 'УЗИ или МРТ: какое исследование выбрать',
      description: 'Сравнение методов диагностики и показания к каждому из них',
      author: 'Анна Иванова',
      date: '3 октября 2025',
      readTime: '7 мин',
      image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400'
    },
    {
      id: 7,
      category: 'Новости',
      categoryId: 'news',
      title: 'Новое оборудование в нашей клинике',
      description: 'МедЦентр приобрел современный аппарат МРТ последнего поколения',
      author: 'Редакция',
      date: '1 октября 2025',
      readTime: '3 мин',
      image: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400'
    }
  ];

  const filteredArticles = articles.filter(article => {
    const matchesCategory = activeCategory === 'all' || article.categoryId === activeCategory;
    const matchesSearch = searchQuery === '' ||
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Спасибо за подписку! Новости будут приходить на ${newsletterEmail}`);
    setNewsletterEmail('');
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
            <span className="text-foreground">Блог</span>
          </nav>
        </div>
      </section>

      {/* Page Header */}
      <section className="relative overflow-hidden bg-white border-b border-border">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--teal-50)] via-white to-[var(--teal-100)] opacity-60"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 relative">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl tracking-tight text-foreground mb-6 leading-tight">
              Блог
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Полезные статьи о здоровье, диагностике и профилактике заболеваний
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
                placeholder="Поиск статей..."
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-border focus:border-[var(--teal-primary)] focus:ring-2 focus:ring-[var(--teal-primary)]/20 outline-none transition-all"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="overflow-x-auto">
            <div className="flex gap-2 min-w-max justify-center">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-6 py-3 rounded-2xl transition-all duration-300 whitespace-nowrap ${
                    activeCategory === category.id
                      ? 'bg-[var(--teal-primary)] text-white shadow-lg shadow-[var(--teal-primary)]/30'
                      : 'bg-white text-muted-foreground hover:bg-[var(--teal-50)] hover:text-[var(--teal-primary)] border border-border'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl overflow-hidden border border-border shadow-lg hover:shadow-xl transition-shadow">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Image */}
              <div className="h-64 md:h-auto bg-gray-200 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[var(--teal-primary)]/20 to-transparent"></div>
                <div className="w-full h-full flex items-center justify-center">
                  <svg className="w-20 h-20 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <span className="inline-block px-4 py-1.5 bg-[var(--teal-primary)] text-white rounded-full text-sm w-fit mb-4">
                  {featuredArticle.category}
                </span>
                <h2 className="text-3xl lg:text-4xl tracking-tight text-foreground mb-4 leading-tight">
                  {featuredArticle.title}
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  {featuredArticle.description}
                </p>
                <div className="flex items-center gap-3 text-sm text-muted-foreground mb-6">
                  <span>{featuredArticle.author}</span>
                  <span>•</span>
                  <span>{featuredArticle.date}</span>
                  <span>•</span>
                  <span>{featuredArticle.readTime}</span>
                </div>
                <Link
                  to="/blog/how-to-prepare-for-mri"
                  className="bg-white text-[var(--teal-primary)] px-6 py-3 rounded-2xl border-2 border-[var(--teal-primary)] hover:bg-[var(--teal-50)] transition-all duration-300 w-fit inline-block"
                >
                  Читать статью
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredArticles.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 bg-[var(--teal-50)] rounded-3xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-2xl text-foreground mb-2">Статьи не найдены</h3>
              <p className="text-muted-foreground">Попробуйте изменить фильтры или поисковой запрос</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  className="bg-white rounded-2xl overflow-hidden border border-border hover:border-[var(--teal-primary)] transition-all duration-300 hover:shadow-xl hover:shadow-[var(--teal-primary)]/10 hover:-translate-y-1 group"
                >
                  {/* Image */}
                  <div className="relative h-48 bg-gray-200 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[var(--teal-primary)]/20 to-transparent"></div>
                    <div className="w-full h-full flex items-center justify-center">
                      <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <span className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm text-[var(--teal-primary)] rounded-full text-xs">
                      {article.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <h3 className="text-xl text-foreground mb-3 leading-tight group-hover:text-[var(--teal-primary)] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-2">
                      {article.description}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4 flex-wrap">
                      <span>{article.author}</span>
                      <span>•</span>
                      <span>{article.date}</span>
                      <span>•</span>
                      <span>{article.readTime}</span>
                    </div>
                    {article.id === 6 ? (
                      <Link
                        to="/blog/how-to-prepare-for-mri"
                        className="text-[var(--teal-primary)] hover:underline inline-flex items-center gap-2 group/link"
                      >
                        <span>Читать далее</span>
                        <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    ) : (
                      <a
                        href="#"
                        className="text-[var(--teal-primary)] hover:underline inline-flex items-center gap-2 group/link"
                      >
                        <span>Читать далее</span>
                        <svg className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Pagination */}
      <section className="py-12 bg-white border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center gap-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              className={`px-4 py-2 rounded-xl transition-all ${
                currentPage === 1
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-white border-2 border-[var(--teal-primary)] text-[var(--teal-primary)] hover:bg-[var(--teal-50)]'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            {[1, 2, 3].map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-10 h-10 rounded-xl transition-all ${
                  currentPage === page
                    ? 'bg-[var(--teal-primary)] text-white shadow-lg shadow-[var(--teal-primary)]/30'
                    : 'bg-white text-muted-foreground hover:bg-[var(--teal-50)] hover:text-[var(--teal-primary)] border border-border'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              disabled={currentPage === 3}
              onClick={() => setCurrentPage(currentPage + 1)}
              className={`px-4 py-2 rounded-xl transition-all ${
                currentPage === 3
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-white border-2 border-[var(--teal-primary)] text-[var(--teal-primary)] hover:bg-[var(--teal-50)]'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Signup Banner */}
      <section className="py-20 bg-background">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-gradient-to-br from-[var(--teal-50)] to-[var(--teal-100)] rounded-3xl p-8 sm:p-12 lg:p-16 border border-[var(--teal-primary)]/20">
            <div className="relative z-10 text-center">
              <div className="w-16 h-16 bg-[var(--teal-primary)]/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-[var(--teal-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-3xl sm:text-4xl tracking-tight text-foreground mb-4">
                Подпишитесь на нашу рассылку
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
                Получайте самые свежие советы по здоровью и новости клиники раз в неделю
              </p>
              <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    required
                    placeholder="Ваш email"
                    className="flex-1 px-5 py-4 rounded-2xl bg-white border border-border focus:border-[var(--teal-primary)] focus:ring-2 focus:ring-[var(--teal-primary)]/20 outline-none transition-all"
                  />
                  <button
                    type="submit"
                    className="bg-[var(--teal-primary)] text-white px-8 py-4 rounded-2xl hover:bg-[var(--teal-hover)] transition-all duration-300 shadow-lg shadow-[var(--teal-primary)]/30 hover:shadow-xl hover:shadow-[var(--teal-primary)]/40 whitespace-nowrap"
                  >
                    Подписаться
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
