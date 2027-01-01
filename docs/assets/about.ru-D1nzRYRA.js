import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/# О библиотеке`}),`
`,c.jsx(t.h1,{id:`dxtmishafunctional-basic`,children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/functional-basic`,rel:`nofollow`,children:`@dxtmisha/functional-basic`})}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),` — небольшая библиотека утилит для повседневной веб-разработки. Она не привязана к фреймворкам и может использоваться в любом TypeScript-проекте — от Vue и React до простого браузерного кода.`]}),`
`,c.jsx(t.h2,{id:`установка`,children:`Установка`}),`
`,c.jsx(t.p,{children:`Чтобы начать использовать библиотеку, установите ее через npm:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm i @dxtmisha/functional-basic
`})}),`
`,c.jsx(t.h2,{id:`для-чего-эта-библиотека`,children:`Для чего эта библиотека?`}),`
`,c.jsx(t.p,{children:`В большинстве веб-проектов возникают одни и те же задачи: запросы к API, работа с датами, куками или состоянием загрузки. Чтобы не копировать одни и те же функции из проекта в проект, мы собрали их в этой библиотеке.`}),`
`,c.jsx(t.p,{children:`Это не сложный фреймворк, а просто набор инструментов: вы можете брать только то, что нужно для конкретной задачи.`}),`
`,c.jsx(t.h2,{id:`что-в-ней-есть`,children:`Что в ней есть?`}),`
`,c.jsx(t.p,{children:`Библиотека содержит инструменты для обычных задач разработчика:`}),`
`,c.jsxs(t.p,{children:[`Для `,c.jsx(t.strong,{children:`работы с сетью`}),` — простой HTTP-клиент с поддержкой хуков, кешированием и индикацией загрузки. Это позволяет выполнять запросы без подключения тяжелых внешних зависимостей.`]}),`
`,c.jsxs(t.p,{children:[`Для `,c.jsx(t.strong,{children:`локализации и географии`}),` — определение страны и языка пользователя, телефонные коды, флаги стран и форматирование данных через `,c.jsx(t.code,{children:`Intl`}),` API. Также есть инструменты для перевода интерфейса.`]}),`
`,c.jsxs(t.p,{children:[`Для `,c.jsx(t.strong,{children:`управления состоянием`}),` — обертки для `,c.jsx(t.code,{children:`localStorage`}),`, `,c.jsx(t.code,{children:`sessionStorage`}),`, `,c.jsx(t.code,{children:`cookie`}),` и URL-хеша. Они помогают сохранять данные между сессиями с поддержкой типизации TypeScript.`]}),`
`,c.jsxs(t.p,{children:[`Для `,c.jsx(t.strong,{children:`SEO`}),` — инструменты для управления `,c.jsx(t.code,{children:`<title>`}),`, Open Graph и Twitter Card. Помогают поддерживать актуальность мета-тегов в браузере и при SSR.`]}),`
`,c.jsxs(t.p,{children:[`Для `,c.jsx(t.strong,{children:`работы с данными`}),` — утилиты для глубокого копирования объектов, обработки массивов, безопасного преобразования типов и форматирования строк.`]}),`
`,c.jsxs(t.p,{children:[`Для `,c.jsx(t.strong,{children:`поиска и фильтрации`}),` — функции для сопоставления текста и удобного поиска по сложным спискам данных.`]}),`
`,c.jsxs(t.p,{children:[`Для `,c.jsx(t.strong,{children:`событий и сообщений`}),` — инструменты для обмена данными между компонентами или вкладками браузера (через `,c.jsx(t.code,{children:`BroadcastChannel`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Для `,c.jsx(t.strong,{children:`DOM и UI`}),` — вспомогательные функции для работы с элементами, атрибутами, изображениями, клипбордом и прокруткой.`]}),`
`,c.jsx(t.h2,{id:`для-кого-это`,children:`Для кого это?`}),`
`,c.jsx(t.p,{children:`Библиотека подходит тем, кто хочет использовать готовые решения для простых задач вместо того, чтобы писать их с нуля в каждом проекте. Она работает как в небольших скриптах, так и в более крупных приложениях.`}),`
`,c.jsxs(t.p,{children:[`Хотя она входит в экосистему `,c.jsx(t.code,{children:`@dxtmisha`}),`, её можно использовать отдельно в любом проекте.`]}),`
`,c.jsx(t.h2,{id:`принципы`,children:`Принципы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Минимализм`}),` — библиотека не использует сторонние пакеты, что упрощает поддержку.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка TypeScript`}),` — все инструменты типизированы для удобства разработки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Понятный API`}),` — названия методов и их поведение стараются быть предсказуемыми.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Наличие тестов`}),` — основные функции проверяются тестами для стабильной работы.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`git`,children:`Git`}),`
`,c.jsx(t.p,{children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/functional-basic`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/functional-basic`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};