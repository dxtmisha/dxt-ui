import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/nitro-basic/# О библиотеке`}),`
`,c.jsx(t.h1,{id:`dxtmishanitro-basic`,children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/nitro-basic`,rel:`nofollow`,children:`@dxtmisha/nitro-basic`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/nitro-basic`}),` — это базовая библиотека утилит, предназначенная для создания надежных приложений с серверным рендерингом (SSR) на базе Vue 3 и Nitro. Она предоставляет набор инструментов для синхронизации состояния между сервером и клиентом, управления маршрутизацией и упрощения процесса разработки SSR-приложений.`]}),`
`,c.jsx(t.h2,{id:`установка`,children:`Установка`}),`
`,c.jsx(t.p,{children:`Чтобы начать использовать библиотеку, установите ее через npm:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm i @dxtmisha/nitro-basic
`})}),`
`,c.jsx(t.h2,{id:`для-чего-эта-библиотека`,children:`Для чего эта библиотека?`}),`
`,c.jsx(t.p,{children:`Разработка приложений с SSR (Server-Side Rendering) требует особого внимания к деталям: от изоляции состояний разных пользователей на сервере до предотвращения ошибок гидратации (hydration mismatch) на клиенте.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/nitro-basic`}),` берет на себя рутинные задачи по настройке окружения Nitro и Vue, обеспечивая единый механизм инициализации хранилищ, API-клиентов и маршрутизации. Она служит связующим звеном между мощными возможностями Nitro и реактивностью Vue 3.`]}),`
`,c.jsx(t.h2,{id:`что-в-ней-есть`,children:`Что в ней есть?`}),`
`,c.jsx(t.p,{children:`Библиотека включает в себя инструменты для решения ключевых задач SSR:`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Инициализация окружения`}),` — функции `,c.jsx(t.code,{children:`uiCreateServerApp`}),` и `,c.jsx(t.code,{children:`uiCreateClientApp`}),` предоставляют стандартизированный способ запуска приложения в разных средах, автоматически настраивая необходимые плагины и сервисы.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Управление состоянием и хранилищами`}),` — инструменты для работы с серверным хранилищем (`,c.jsx(t.code,{children:`initServerStorage`}),`) и cookie (`,c.jsx(t.code,{children:`initCookieStorage`}),`). Они гарантируют, что данные, полученные на сервере, будут доступны компонентам Vue через механизм `,c.jsx(t.code,{children:`provide/inject`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Синхронизация маршрутизации`}),` — утилиты для создания и инициализации роутера (`,c.jsx(t.code,{children:`uiCreateSsrRouter`}),`, `,c.jsx(t.code,{children:`initServerRouter`}),`), которые обеспечивают правильный переход по URL на стороне сервера и плавную передачу управления клиенту.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Гидратация данных`}),` — автоматическая генерация JSON-скриптов (`,c.jsx(t.code,{children:`initScriptsJson`}),`) для передачи состояния `,c.jsx(t.code,{children:`ServerStorage`}),` и данных `,c.jsx(t.code,{children:`Api`}),` с сервера на клиент, что исключает повторные запросы к API при загрузке страницы.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Интеграция с API`}),` — средства для настройки заголовков и источника (origin) запросов, позволяющие использовать абсолютные URL при серверных вызовах и сохранять авторизацию через проброс cookie.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Nitro Плагины`}),` — готовые функции для расширения возможностей Nitro, такие как кэширование API ответов на уровне сервера.`]}),`
`,c.jsx(t.h2,{id:`для-кого-это`,children:`Для кого это?`}),`
`,c.jsx(t.p,{children:`Библиотека создана для разработчиков, которые строят свои решения на стеке Vue 3 + Nitro (или Nuxt-подобные архитектуры) и нуждаются в низкоуровневых, но гибких инструментах для управления жизненным циклом SSR-приложения.`}),`
`,c.jsx(t.h2,{id:`принципы`,children:`Принципы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасность SSR`}),` — все инструменты спроектированы так, чтобы исключить утечки данных между запросами разных пользователей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Бесшовная гидратация`}),` — минимизация различий между серверным и клиентским состоянием.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Модульность`}),` — возможность использовать как комплексные функции создания приложения, так и отдельные атомарные утилиты инициализации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция`}),` — глубокая совместимость с экосистемой `,c.jsx(t.code,{children:`@dxtmisha/functional`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`git`,children:`Git`}),`
`,c.jsx(t.p,{children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/nitro-basic`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/nitro-basic`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};