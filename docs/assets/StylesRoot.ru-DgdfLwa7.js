import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/StylesRoot - Генератор корневых переменных`}),`
`,c.jsx(n.h1,{id:`класс-stylesroot`,children:`Класс StylesRoot`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`StylesRoot`}),` отвечает за генерацию глобального блока CSS `,c.jsx(n.code,{children:`:root`}),` из токенов дизайна. Он преобразует токены в CSS-переменные и интеллектуально разрешает сложные выражения `,c.jsx(n.code,{children:`calc()`}),` для обеспечения совместимости с браузерами.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация блока Root`}),` — Создает стандартную структуру `,c.jsx(n.code,{children:`:root { ... }`}),`, содержащую все токены дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Преобразование переменных`}),` — Использует `,c.jsx(n.code,{children:`StylesToVar`}),` для трансформации элементов свойств в валидные CSS-переменные.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамическое разрешение вычислений`}),` — Рекурсивно разрешает выражения `,c.jsx(n.code,{children:`calc()`}),`, которые ссылаются на другие переменные, гарантируя, что конечные значения будут предварительно вычислены, где это возможно.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с SCSS`}),` — Автоматически включает необходимые директивы SCSS `,c.jsx(n.code,{children:`@use`}),` для определений свойств.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`StylesRoot(items)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: PropertiesItems`}),` — объект для работы со списком свойств дизайна.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { StylesRoot, PropertiesItems } from '@dxtmisha/scripts'

// 1. Инициализация PropertiesItems
const items = new PropertiesItems(designData)

// 2. Инициализация StylesRoot
const generator = new StylesRoot(items)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): string[]`}),` — Основная точка входа. Обрабатывает список свойств, разрешает вычисления и возвращает массив строк, представляющих полный блок `,c.jsx(n.code,{children:`:root`}),` с его импортами.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};