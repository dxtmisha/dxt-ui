import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-ui - Оркестратор UI дизайн-системы`}),`
`,c.jsx(t.h1,{id:`dxt-ui`,children:`dxt-ui`}),`
`,c.jsxs(t.p,{children:[`Команда `,c.jsx(t.code,{children:`dxt-ui`}),` является центральным оркестратором для сборки и инициализации библиотеки компонентов пользовательского интерфейса (UI) дизайн-системы. Она координирует генерацию стилей, создание документации, инициализацию структуры компонентов, экспорт пакетов и типизацию API.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Создание и обновление компонентов`}),`: Инициализирует новые компоненты или пакетно обновляет структуру существующих компонентов и SCSS-файлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление экспортом пакета`}),`: Автоматически настраивает `,c.jsx(t.code,{children:`package.json`}),` библиотеки с правильным маппингом экспорта для стилей SASS, плагинов, медиа-ресурсов и TypeScript-типов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единый конвейер сборки`}),`: Последовательно запускает сборку стилей (`,c.jsx(t.code,{children:`Styles`}),`), генерацию документации (`,c.jsx(t.code,{children:`DesignWiki`}),`), экспорт типов и списков медиа.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Очистка кэша`}),`: Скрипт сбрасывает локальные кэши сборки свойств.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сборка SASS и Вики`}),`: Выполняет сборку глобальных SCSS-переменных и компилирует базовую документацию компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инициализация компонентов`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Если передано имя компонента `,c.jsx(t.code,{children:`name`}),`, создается/обновляется структура этого конкретного компонента (HTML-шаблоны, скрипты, SCSS-файлы).`]}),`
`,c.jsx(t.li,{children:`Если имя не передано, пакетно обновляются все зарегистрированные компоненты.`}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обновление package.json`}),`: Записывает пути экспорта для CSS, SASS, Vue-плагинов и типов в файл `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сборка ассетов`}),`: Запускает генерацию вспомогательных файлов медиа, плагинов и списков типов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsxs(t.p,{children:[`Запустите оркестратор через `,c.jsx(t.code,{children:`npx`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-ui
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--name`}),` (`,c.jsx(t.code,{children:`-n`}),`) (Необязательно): Имя конкретного компонента для инициализации или обновления. Если опущено, обновляются все компоненты.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Выполните `,c.jsx(t.code,{children:`npx dxt-ui --help`}),`, чтобы вывести полный список доступных опций.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};