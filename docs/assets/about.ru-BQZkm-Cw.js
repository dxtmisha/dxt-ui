import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/nitro-basic/# О библиотеке`}),`
`,c.jsx(n.h1,{id:`dxtmishanitro-basic`,children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/nitro-basic`,rel:`nofollow`,children:`@dxtmisha/nitro-basic`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/nitro-basic`}),` — это базовая библиотека утилит, предназначенная для создания надежных приложений с серверным рендерингом (SSR) на базе Vue 3 и Nitro. Она предоставляет набор инструментов для синхронизации состояния между сервером и клиентом, управления маршрутизацией и упрощения процесса разработки SSR-приложений.`]}),`
`,c.jsx(n.h2,{id:`установка`,children:`Установка`}),`
`,c.jsx(n.p,{children:`Чтобы начать использовать библиотеку, установите ее через npm:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm i @dxtmisha/nitro-basic
`})}),`
`,c.jsx(n.h2,{id:`для-чего-эта-библиотека`,children:`Для чего эта библиотека?`}),`
`,c.jsx(n.p,{children:`Разработка приложений с SSR (Server-Side Rendering) требует особого внимания к деталям: от изоляции состояний разных пользователей на сервере до предотвращения ошибок гидратации (hydration mismatch) на клиенте.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/nitro-basic`}),` берет на себя рутинные задачи по настройке окружения Nitro и Vue, обеспечивая единый механизм инициализации хранилищ, API-клиентов и маршрутизации. Она служит связующим звеном между мощными возможностями Nitro и реактивностью Vue 3.`]}),`
`,c.jsx(n.h2,{id:`что-в-ней-есть`,children:`Что в ней есть?`}),`
`,c.jsx(n.p,{children:`Библиотека включает в себя инструменты для решения ключевых задач SSR:`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Инициализация окружения`}),` — функции `,c.jsx(n.code,{children:`uiCreateServerApp`}),` и `,c.jsx(n.code,{children:`uiCreateClientApp`}),` предоставляют стандартизированный способ запуска приложения в разных средах, автоматически настраивая необходимые плагины и сервисы.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Управление состоянием и хранилищами`}),` — инструменты для работы с серверным хранилищем (`,c.jsx(n.code,{children:`initServerStorage`}),`) и cookie (`,c.jsx(n.code,{children:`initCookieStorage`}),`). Они гарантируют, что данные, полученные на сервере, будут доступны компонентам Vue через механизм `,c.jsx(n.code,{children:`provide/inject`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Синхронизация маршрутизации`}),` — утилиты для создания и инициализации роутера (`,c.jsx(n.code,{children:`uiCreateSsrRouter`}),`, `,c.jsx(n.code,{children:`initServerRouter`}),`), которые обеспечивают правильный переход по URL на стороне сервера и плавную передачу управления клиенту.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Гидратация данных`}),` — автоматическая генерация JSON-скриптов (`,c.jsx(n.code,{children:`initScriptsJson`}),`) для передачи состояния `,c.jsx(n.code,{children:`ServerStorage`}),` и данных `,c.jsx(n.code,{children:`Api`}),` с сервера на клиент, что исключает повторные запросы к API при загрузке страницы.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Интеграция с API`}),` — средства для настройки заголовков и источника (origin) запросов, позволяющие использовать абсолютные URL при серверных вызовах и сохранять авторизацию через проброс cookie.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Nitro Плагины`}),` — готовые функции для расширения возможностей Nitro, такие как кэширование API ответов на уровне сервера.`]}),`
`,c.jsx(n.h2,{id:`для-кого-это`,children:`Для кого это?`}),`
`,c.jsx(n.p,{children:`Библиотека создана для разработчиков, которые строят свои решения на стеке Vue 3 + Nitro (или Nuxt-подобные архитектуры) и нуждаются в низкоуровневых, но гибких инструментах для управления жизненным циклом SSR-приложения.`}),`
`,c.jsx(n.h2,{id:`принципы`,children:`Принципы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасность SSR`}),` — все инструменты спроектированы так, чтобы исключить утечки данных между запросами разных пользователей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Бесшовная гидратация`}),` — минимизация различий между серверным и клиентским состоянием.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Модульность`}),` — возможность использовать как комплексные функции создания приложения, так и отдельные атомарные утилиты инициализации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция`}),` — глубокая совместимость с экосистемой `,c.jsx(n.code,{children:`@dxtmisha/functional`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`git`,children:`Git`}),`
`,c.jsx(n.p,{children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/nitro-basic`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/nitro-basic`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};