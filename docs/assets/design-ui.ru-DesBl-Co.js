import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-ui - Оркестратор UI дизайн-системы`}),`
`,c.jsx(n.h1,{id:`dxt-ui`,children:`dxt-ui`}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`dxt-ui`}),` является центральным оркестратором для сборки и инициализации библиотеки компонентов пользовательского интерфейса (UI) дизайн-системы. Она координирует генерацию стилей, создание документации, инициализацию структуры компонентов, экспорт пакетов и типизацию API.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Создание и обновление компонентов`}),`: Инициализирует новые компоненты или пакетно обновляет структуру существующих компонентов и SCSS-файлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление экспортом пакета`}),`: Автоматически настраивает `,c.jsx(n.code,{children:`package.json`}),` библиотеки с правильным маппингом экспорта для стилей SASS, плагинов, медиа-ресурсов и TypeScript-типов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единый конвейер сборки`}),`: Последовательно запускает сборку стилей (`,c.jsx(n.code,{children:`Styles`}),`), генерацию документации (`,c.jsx(n.code,{children:`DesignWiki`}),`), экспорт типов и списков медиа.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Очистка кэша`}),`: Скрипт сбрасывает локальные кэши сборки свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сборка SASS и Вики`}),`: Выполняет сборку глобальных SCSS-переменных и компилирует базовую документацию компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инициализация компонентов`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Если передано имя компонента `,c.jsx(n.code,{children:`name`}),`, создается/обновляется структура этого конкретного компонента (HTML-шаблоны, скрипты, SCSS-файлы).`]}),`
`,c.jsx(n.li,{children:`Если имя не передано, пакетно обновляются все зарегистрированные компоненты.`}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обновление package.json`}),`: Записывает пути экспорта для CSS, SASS, Vue-плагинов и типов в файл `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сборка ассетов`}),`: Запускает генерацию вспомогательных файлов медиа, плагинов и списков типов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsxs(n.p,{children:[`Запустите оркестратор через `,c.jsx(n.code,{children:`npx`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-ui
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--name`}),` (`,c.jsx(n.code,{children:`-n`}),`) (Необязательно): Имя конкретного компонента для инициализации или обновления. Если опущено, обновляются все компоненты.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Выполните `,c.jsx(n.code,{children:`npx dxt-ui --help`}),`, чтобы вывести полный список доступных опций.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};