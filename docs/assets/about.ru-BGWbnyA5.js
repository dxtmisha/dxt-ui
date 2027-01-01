import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/properties/# О файле properties.json`}),`
`,c.jsx(t.h1,{id:`конфигурация-propertiesjson`,children:`Конфигурация (properties.json)`}),`
`,c.jsxs(t.p,{children:[`Файл `,c.jsx(t.code,{children:`properties.json`}),` является декларативным манифестом вашего компонента. В нем вы описываете структуру, стили, состояния и параметры, которые затем автоматически преобразуются в готовый SCSS-код и типизированные TypeScript-интерфейсы (`,c.jsx(t.code,{children:`props.ts`}),`).`]}),`
`,c.jsx(t.h2,{id:`как-работать-с-этим-файлом`,children:`Как работать с этим файлом?`}),`
`,c.jsxs(t.p,{children:[`Вместо того чтобы вручную писать сотни строк CSS для каждого псевдокласса или медиа-запроса, вы наполняете `,c.jsx(t.strong,{children:`дерево свойств`}),`. Система анализирует этот файл и выполняет всю рутинную работу:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация стилей (SCSS)`}),`: Создает классы по методологии BEM, переменные и темы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация интерфейса (Props)`}),`: Формирует публичные свойства компонента для Vue/React.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронизация`}),`: Гарантирует, что стили и программный интерфейс всегда соответствуют друг другу.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`основная-концепция`,children:`Основная концепция`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Токены (Tokens)`}),`: Узлы дерева JSON, описывающие конкретные CSS-свойства или вложенные объекты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Типы и Флаги (_type, _var...)`}),`: Служебные параметры, определяющие логику обработки узла (генерация переменной, состояния или экспорт в Props).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ссылки (Links)`}),`: Система `,c.jsx(t.code,{children:`{...}`}),`, позволяющая заимствовать значения из других токенов или глобальных переменных дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Маркеры и Шорткаты`}),`: Специальные префиксы (`,c.jsx(t.code,{children:`~`}),`, `,c.jsx(t.code,{children:`group|`}),`) и подстановки (`,c.jsx(t.code,{children:`?`}),`, `,c.jsx(t.code,{children:`??`}),`), ускоряющие написание сложных конфигураций.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};