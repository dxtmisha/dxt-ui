import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/StylesRoot - Генератор корневых переменных`}),`
`,c.jsx(t.h1,{id:`класс-stylesroot`,children:`Класс StylesRoot`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`StylesRoot`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`StylesRoot`}),` отвечает за генерацию глобального блока CSS `,c.jsx(t.code,{children:`:root`}),` из токенов дизайна. Он преобразует токены в CSS-переменные и интеллектуально разрешает сложные выражения `,c.jsx(t.code,{children:`calc()`}),` для обеспечения совместимости с браузерами.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация блока Root`}),` — Создает стандартную структуру `,c.jsx(t.code,{children:`:root { ... }`}),`, содержащую все токены дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Преобразование переменных`}),` — Использует `,c.jsx(t.code,{children:`StylesToVar`}),` для трансформации элементов свойств в валидные CSS-переменные.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамическое разрешение вычислений`}),` — Рекурсивно разрешает выражения `,c.jsx(t.code,{children:`calc()`}),`, которые ссылаются на другие переменные, гарантируя, что конечные значения будут предварительно вычислены, где это возможно.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с SCSS`}),` — Автоматически включает необходимые директивы SCSS `,c.jsx(t.code,{children:`@use`}),` для определений свойств.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`StylesRoot(items)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: PropertiesItems`}),` — объект для работы со списком свойств дизайна.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Инициализация PropertiesItems
const items = new PropertiesItems(designData)

// 2. Инициализация StylesRoot
const generator = new StylesRoot(items)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): string[]`}),` — Основная точка входа. Обрабатывает список свойств, разрешает вычисления и возвращает массив строк, представляющих полный блок `,c.jsx(t.code,{children:`:root`}),` с его импортами.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};