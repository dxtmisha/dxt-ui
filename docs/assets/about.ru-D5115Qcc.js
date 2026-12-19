import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/# О библиотеке`}),`
`,c.jsx(n.h1,{id:`dxtmishafunctional-basic`,children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/functional-basic`,rel:`nofollow`,children:`@dxtmisha/functional-basic`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),` — небольшая библиотека утилит для повседневной веб-разработки. Она не привязана к фреймворкам и может использоваться в любом TypeScript-проекте — от Vue и React до простого браузерного кода.`]}),`
`,c.jsx(n.h2,{id:`установка`,children:`Установка`}),`
`,c.jsx(n.p,{children:`Чтобы начать использовать библиотеку, установите ее через npm:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm i @dxtmisha/functional-basic
`})}),`
`,c.jsx(n.h2,{id:`для-чего-эта-библиотека`,children:`Для чего эта библиотека?`}),`
`,c.jsx(n.p,{children:`В большинстве веб-проектов возникают одни и те же задачи: запросы к API, работа с датами, куками или состоянием загрузки. Чтобы не копировать одни и те же функции из проекта в проект, мы собрали их в этой библиотеке.`}),`
`,c.jsx(n.p,{children:`Это не сложный фреймворк, а просто набор инструментов: вы можете брать только то, что нужно для конкретной задачи.`}),`
`,c.jsx(n.h2,{id:`что-в-ней-есть`,children:`Что в ней есть?`}),`
`,c.jsx(n.p,{children:`Библиотека содержит инструменты для обычных задач разработчика:`}),`
`,c.jsxs(n.p,{children:[`Для `,c.jsx(n.strong,{children:`работы с сетью`}),` — простой HTTP-клиент с поддержкой хуков, кешированием и индикацией загрузки. Это позволяет выполнять запросы без подключения тяжелых внешних зависимостей.`]}),`
`,c.jsxs(n.p,{children:[`Для `,c.jsx(n.strong,{children:`локализации и географии`}),` — определение страны и языка пользователя, телефонные коды, флаги стран и форматирование данных через `,c.jsx(n.code,{children:`Intl`}),` API. Также есть инструменты для перевода интерфейса.`]}),`
`,c.jsxs(n.p,{children:[`Для `,c.jsx(n.strong,{children:`управления состоянием`}),` — обертки для `,c.jsx(n.code,{children:`localStorage`}),`, `,c.jsx(n.code,{children:`sessionStorage`}),`, `,c.jsx(n.code,{children:`cookie`}),` и URL-хеша. Они помогают сохранять данные между сессиями с поддержкой типизации TypeScript.`]}),`
`,c.jsxs(n.p,{children:[`Для `,c.jsx(n.strong,{children:`SEO`}),` — инструменты для управления `,c.jsx(n.code,{children:`<title>`}),`, Open Graph и Twitter Card. Помогают поддерживать актуальность мета-тегов в браузере и при SSR.`]}),`
`,c.jsxs(n.p,{children:[`Для `,c.jsx(n.strong,{children:`работы с данными`}),` — утилиты для глубокого копирования объектов, обработки массивов, безопасного преобразования типов и форматирования строк.`]}),`
`,c.jsxs(n.p,{children:[`Для `,c.jsx(n.strong,{children:`поиска и фильтрации`}),` — функции для сопоставления текста и удобного поиска по сложным спискам данных.`]}),`
`,c.jsxs(n.p,{children:[`Для `,c.jsx(n.strong,{children:`событий и сообщений`}),` — инструменты для обмена данными между компонентами или вкладками браузера (через `,c.jsx(n.code,{children:`BroadcastChannel`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Для `,c.jsx(n.strong,{children:`DOM и UI`}),` — вспомогательные функции для работы с элементами, атрибутами, изображениями, клипбордом и прокруткой.`]}),`
`,c.jsx(n.h2,{id:`для-кого-это`,children:`Для кого это?`}),`
`,c.jsx(n.p,{children:`Библиотека подходит тем, кто хочет использовать готовые решения для простых задач вместо того, чтобы писать их с нуля в каждом проекте. Она работает как в небольших скриптах, так и в более крупных приложениях.`}),`
`,c.jsxs(n.p,{children:[`Хотя она входит в экосистему `,c.jsx(n.code,{children:`@dxtmisha`}),`, её можно использовать отдельно в любом проекте.`]}),`
`,c.jsx(n.h2,{id:`принципы`,children:`Принципы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Минимализм`}),` — библиотека не использует сторонние пакеты, что упрощает поддержку.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка TypeScript`}),` — все инструменты типизированы для удобства разработки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Понятный API`}),` — названия методов и их поведение стараются быть предсказуемыми.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Наличие тестов`}),` — основные функции проверяются тестами для стабильной работы.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`git`,children:`Git`}),`
`,c.jsx(n.p,{children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/functional-basic`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/functional-basic`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};