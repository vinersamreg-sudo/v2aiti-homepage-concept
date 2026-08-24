import { useEffect, useState } from 'react'

const navigation = [
  { label: 'Решения', href: '#solutions' },
  { label: 'Продукты', href: '#products' },
  { label: 'Для кого', href: '#audience' },
  { label: 'Технологии', href: '#technology' },
  { label: 'Контакты', href: '#contacts' },
]

const solutions = [
  {
    index: '01',
    title: 'Риски и решения',
    text: 'Автоматические сценарии проверки заёмщика, интеграции с БКИ и ФССП, работа с заявками.',
    tags: ['Проверка заёмщика', 'БКИ', 'ФССП'],
  },
  {
    index: '02',
    title: 'Привлечение и аналитика',
    text: 'Интеграции с каналами привлечения заёмщиков, сквозная аналитика и автоматические отчёты по KPI.',
    tags: ['Каналы', 'Аналитика', 'KPI'],
  },
  {
    index: '03',
    title: 'Работа с задолженностью',
    text: 'Готовые скрипты и инструменты взаимодействия с должниками в рамках закона 230-ФЗ.',
    tags: ['Сценарии', 'Взыскание', '230-ФЗ'],
  },
  {
    index: '04',
    title: 'Аудит и оптимизация',
    text: 'Автоматический аудит на основе исторических данных и плановых показателей, анализ эффективности сотрудников.',
    tags: ['Аудит', 'Процессы', 'Эффективность'],
  },
]

const products = [
  {
    label: 'Основной продукт',
    name: 'B2IT',
    text: 'Цифровая онлайн-платформа для управления МФО и автоматизации обработки заявок, принятия решений, работы с обращениями и задолженностью.',
    number: '01',
  },
  {
    label: 'Программный продукт',
    name: 'CRM-Платформа',
    text: 'Собирает аналитику по привлечённым клиентам и поддерживает комплексные проверки кредитных возможностей и прескоринг.',
    number: '02',
  },
  {
    label: 'Программный продукт',
    name: 'Аудит',
    text: 'Проводит автоматический аудит компании и анализирует эффективность сотрудников относительно поставленных задач.',
    number: '03',
  },
  {
    label: 'Программный комплекс',
    name: 'Онлайн-Аутсорс',
    text: 'Помогает оптимизировать онлайн-бизнес за счёт переключения части процессов через программный комплекс.',
    number: '04',
  },
]

const technologyGroups = [
  { title: 'Backend', items: ['Python', 'Go', 'PHP', 'Django', 'DRF', 'Celery', 'Yii'] },
  { title: 'Frontend', items: ['JavaScript', 'HTML5 / CSS3', 'ReactJS', 'NextJS', 'Webpack', 'JQuery'] },
  { title: 'Данные', items: ['PostgreSQL', 'Redis', 'MariaDB', 'MS SQL', 'IBM DB2', 'MySQL'] },
  { title: 'Инфраструктура', items: ['Docker', 'docker-compose', 'Nginx', 'Gunicorn', 'RabbitMQ', 'Git'] },
]

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20">
      <path d="M4 10h11M11 5l5 5-5 5" />
    </svg>
  )
}

function Logo() {
  return (
    <a className="logo" href="#top" aria-label="В2 АЙТИ — наверх">
      <span className="logo-mark" aria-hidden="true">
        <span />
      </span>
      <span className="logo-text">В2 АЙТИ</span>
    </a>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14 },
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen)
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <a className="skip-link" href="#content">К содержанию</a>
      <div className="concept-notice">
        <div className="container">
          <span className="notice-dot" aria-hidden="true" />
          Неофициальный концепт главной страницы. Подготовлен в рамках отклика на вакансию В2 АЙТИ
        </div>
      </div>

      <header className="site-header" id="top">
        <div className="container header-inner">
          <Logo />
          <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Основная навигация">
            {navigation.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <a className="button button-small nav-cta" href="mailto:info@b2aiti.com" onClick={closeMenu}>
              Обсудить задачу
              <ArrowIcon />
            </a>
          </nav>
          <button
            className={`menu-toggle ${menuOpen ? 'is-active' : ''}`}
            type="button"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <main id="content">
        <section className="hero section-dark" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <div className="container hero-layout">
            <div className="hero-copy" data-reveal>
              <p className="eyebrow eyebrow-light">IT-продукты для финансового бизнеса</p>
              <h1 id="hero-title">Автоматизация финансовых процессов — от заявки до работы с задолженностью</h1>
              <p className="hero-lead">
                В2 АЙТИ разрабатывает российские программные продукты для МФО, КПК и банков: обработка заявок,
                прескоринг, аналитика и оптимизация бизнес-процессов.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#products">
                  Посмотреть продукты
                  <ArrowIcon />
                </a>
                <a className="button button-ghost" href="mailto:info@b2aiti.com">
                  Написать в В2 АЙТИ
                </a>
              </div>
            </div>

            <div className="system-visual" data-reveal aria-label="Схема обработки заявки">
              <div className="system-topbar">
                <div>
                  <span className="system-kicker">Контур процесса</span>
                  <strong>B2IT / Заявка</strong>
                </div>
                <span className="system-live"><i /> Рабочий сценарий</span>
              </div>
              <div className="pipeline">
                <div className="pipeline-node is-complete">
                  <span>01</span>
                  <strong>Заявка</strong>
                  <small>Входящие данные</small>
                </div>
                <div className="pipeline-line"><i /></div>
                <div className="pipeline-node is-current">
                  <span>02</span>
                  <strong>Проверка</strong>
                  <small>Автосценарии</small>
                </div>
                <div className="pipeline-line"><i /></div>
                <div className="pipeline-node">
                  <span>03</span>
                  <strong>Решение</strong>
                  <small>Результат проверки</small>
                </div>
              </div>
              <div className="system-details">
                <div className="signal-card">
                  <span>Источники проверки</span>
                  <div className="signal-tags">
                    <b>БКИ</b><b>ФССП</b><b>Открытые данные</b>
                  </div>
                </div>
                <div className="system-rail">
                  <span>Сценарий</span>
                  <strong>Автоматическая проверка</strong>
                  <div className="rail-status"><i /> Выполняется по правилам</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label="Подтверждённые характеристики">
          <div className="container trust-grid">
            <div><span>01</span>Российская разработка и обслуживание</div>
            <div><span>02</span>Лицензионная модель или SaaS</div>
            <div><span>03</span>Интеграции с БКИ и ФССП</div>
            <div><span>04</span>Инструменты в рамках 230-ФЗ</div>
          </div>
        </section>

        <section className="section" id="solutions">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow">Решения</p>
                <h2>Четыре контура автоматизации</h2>
              </div>
              <p>
                От первичной проверки заёмщика до аналитики и работы с задолженностью — каждый контур отвечает
                конкретной задаче финансовой компании.
              </p>
            </div>

            <div className="solutions-grid">
              {solutions.map((solution) => (
                <article className="solution-card" key={solution.index} data-reveal>
                  <div className="card-index">{solution.index}</div>
                  <h3>{solution.title}</h3>
                  <p>{solution.text}</p>
                  <div className="tag-list">
                    {solution.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section products-section" id="products">
          <div className="container">
            <div className="section-heading section-heading-light" data-reveal>
              <div>
                <p className="eyebrow eyebrow-light">Продукты В2 АЙТИ</p>
                <h2>Программные решения под задачи финансового бизнеса</h2>
              </div>
              <p>Компания предоставляет права использования по лицензионному договору или доступ к ПО по модели SaaS.</p>
            </div>

            <div className="product-list">
              {products.map((product) => (
                <article className="product-row" key={product.name} data-reveal>
                  <div className="product-number">{product.number}</div>
                  <div className="product-title">
                    <span>{product.label}</span>
                    <h3>{product.name}</h3>
                  </div>
                  <p>{product.text}</p>
                  <div className="product-arrow" aria-hidden="true"><ArrowIcon /></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section audience-section" id="audience">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow">Для кого</p>
                <h2>Сценарии для участников финансового рынка</h2>
              </div>
              <p>Текущий продуктовый контур компании ориентирован на МФО, кредитные кооперативы и банки.</p>
            </div>

            <div className="audience-grid">
              <article className="audience-card audience-card-primary" data-reveal>
                <span className="audience-label">МФО · МФК · МКК · КПК</span>
                <h3>Управление процессами и поиск точек роста</h3>
                <ul className="check-list">
                  <li>Аудит компании относительно бизнес-показателей</li>
                  <li>Оптимизация внутренних процессов</li>
                  <li>Создание или корректировка бизнес-моделей</li>
                  <li>Работа с заявками и задолженностью</li>
                </ul>
              </article>
              <article className="audience-card" data-reveal>
                <span className="audience-label">Банки</span>
                <h3>Аудит и повышение эффективности процессов</h3>
                <ul className="check-list">
                  <li>Определение сильных и слабых сторон компании</li>
                  <li>Оптимизация внутренних процессов</li>
                  <li>Создание новых или улучшение действующих бизнес-моделей</li>
                  <li>Аудит компании относительно желаемых бизнес-результатов</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section data-section">
          <div className="container data-layout">
            <div className="data-copy" data-reveal>
              <p className="eyebrow">Данные и проверки</p>
              <h2>Данные для автоматических сценариев проверки</h2>
              <p>
                Продукты используют открытые данные, сведения заёмщика и данные устройства для автоматических
                проверок и аналитики.
              </p>
              <div className="data-note">
                <span>Прикладное применение AI</span>
                <p>
                  На текущем сайте AI указан как инструмент оценки благонадёжности и покупательской способности,
                  а также автоматизации взаимодействия с должниками.
                </p>
              </div>
            </div>

            <div className="data-map" data-reveal aria-label="Источники и результаты проверок">
              <div className="data-column">
                <span className="map-title">Источники</span>
                <div className="map-item">Открытые данные<i /></div>
                <div className="map-item">Данные заёмщика<i /></div>
                <div className="map-item">Устройство клиента<i /></div>
              </div>
              <div className="map-core">
                <span>Сценарий</span>
                <strong>Проверка</strong>
                <i />
              </div>
              <div className="data-column data-column-right">
                <span className="map-title">Проверяется</span>
                <div className="map-item"><i />Кредитная история</div>
                <div className="map-item"><i />IP и местоположение</div>
                <div className="map-item"><i />ФССП и документы</div>
              </div>
            </div>
          </div>
        </section>

        <section className="section technology-section" id="technology">
          <div className="container">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow">Технологическая основа</p>
                <h2>Стек подбирается под требования клиента</h2>
              </div>
              <p>
                Компания заявляет персонализированный подход с учётом требований, технической оснащённости и
                финансовых возможностей заказчика.
              </p>
            </div>

            <div className="technology-grid">
              {technologyGroups.map((group) => (
                <article className="technology-card" key={group.title} data-reveal>
                  <h3>{group.title}</h3>
                  <div className="technology-tags">
                    {group.items.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section process-section" id="process">
          <div className="container">
            <div className="section-heading section-heading-light" data-reveal>
              <div>
                <p className="eyebrow eyebrow-light">Начало сотрудничества</p>
                <h2>Три шага до старта работы</h2>
              </div>
              <p>Порядок сотрудничества приведён на текущем сайте компании.</p>
            </div>

            <div className="process-grid">
              <article data-reveal>
                <span>01</span>
                <div className="process-icon" aria-hidden="true">↗</div>
                <h3>Консультация</h3>
                <p>Бесплатно</p>
              </article>
              <article data-reveal>
                <span>02</span>
                <div className="process-icon" aria-hidden="true">≡</div>
                <h3>Договор</h3>
                <p>Оформление за 24 часа</p>
              </article>
              <article data-reveal>
                <span>03</span>
                <div className="process-icon" aria-hidden="true">✓</div>
                <h3>Счёт</h3>
                <p>Постоплата за результат</p>
              </article>
            </div>
          </div>
        </section>

        <section className="section facts-section">
          <div className="container facts-layout">
            <div className="facts-heading" data-reveal>
              <p className="eyebrow">Подтверждённые факты</p>
              <h2>Без выдуманных кейсов и неподтверждённых цифр</h2>
            </div>
            <div className="facts-list" data-reveal>
              <div><span>01</span><p>ООО «В2 АЙТИ» заявляет исключительное право на CRM-Платформу, Онлайн-Аутсорс, Аудит и платформу B2IT.</p></div>
              <div><span>02</span><p>Продукты обозначены как российская разработка, обслуживаемая специалистами РФ на территории России.</p></div>
              <div><span>03</span><p>Права использования предоставляются по лицензионному договору или через доступ к ПО по модели SaaS.</p></div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contacts">
          <div className="container contact-layout" data-reveal>
            <div>
              <p className="eyebrow eyebrow-light">Контакты</p>
              <h2>Обсудите задачу с командой В2 АЙТИ</h2>
              <p>Для получения коммерческого предложения компания предлагает связаться по email.</p>
            </div>
            <div className="contact-actions">
              <a className="button button-primary" href="mailto:info@b2aiti.com">
                info@b2aiti.com
                <ArrowIcon />
              </a>
              <a className="contact-phone" href="tel:+79050181737">+7 (905) 018-17-37</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <Logo />
          <div className="footer-address">
            <span>ООО «В2 АЙТИ»</span>
            <p>443093, г. Самара, ул. Мориса Тореза, 1А, офис 513А</p>
          </div>
          <div className="footer-links">
            <a href="https://в2айти.рф" target="_blank" rel="noreferrer">Текущий сайт компании</a>
            <a href="mailto:info@b2aiti.com">Email</a>
            <a href="tel:+79050181737">Телефон</a>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>Неофициальный концепт главной страницы. Подготовлен в рамках отклика на вакансию В2 АЙТИ.</p>
          <a href="#top">Наверх ↑</a>
        </div>
      </footer>
    </>
  )
}

export default App
