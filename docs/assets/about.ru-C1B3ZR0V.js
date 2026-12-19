import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/properties/# О файле properties.json`}),`
`,c.jsx(n.h1,{id:`конфигурация-propertiesjson`,children:`Конфигурация (properties.json)`}),`
`,c.jsxs(n.p,{children:[`Файл `,c.jsx(n.code,{children:`properties.json`}),` является декларативным манифестом вашего компонента. В нем вы описываете структуру, стили, состояния и параметры, которые затем автоматически преобразуются в готовый SCSS-код и типизированные TypeScript-интерфейсы (`,c.jsx(n.code,{children:`props.ts`}),`).`]}),`
`,c.jsx(n.h2,{id:`как-работать-с-этим-файлом`,children:`Как работать с этим файлом?`}),`
`,c.jsxs(n.p,{children:[`Вместо того чтобы вручную писать сотни строк CSS для каждого псевдокласса или медиа-запроса, вы наполняете `,c.jsx(n.strong,{children:`дерево свойств`}),`. Система анализирует этот файл и выполняет всю рутинную работу:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация стилей (SCSS)`}),`: Создает классы по методологии BEM, переменные и темы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация интерфейса (Props)`}),`: Формирует публичные свойства компонента для Vue/React.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронизация`}),`: Гарантирует, что стили и программный интерфейс всегда соответствуют друг другу.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`основная-концепция`,children:`Основная концепция`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Токены (Tokens)`}),`: Узлы дерева JSON, описывающие конкретные CSS-свойства или вложенные объекты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Типы и Флаги (_type, _var...)`}),`: Служебные параметры, определяющие логику обработки узла (генерация переменной, состояния или экспорт в Props).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ссылки (Links)`}),`: Система `,c.jsx(n.code,{children:`{...}`}),`, позволяющая заимствовать значения из других токенов или глобальных переменных дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Маркеры и Шорткаты`}),`: Специальные префиксы (`,c.jsx(n.code,{children:`~`}),`, `,c.jsx(n.code,{children:`group|`}),`) и подстановки (`,c.jsx(n.code,{children:`?`}),`, `,c.jsx(n.code,{children:`??`}),`), ускоряющие написание сложных конфигураций.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};