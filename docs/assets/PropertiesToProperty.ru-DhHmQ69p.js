import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToProperty - Преобразование пользовательских свойств CSS`}),`
`,c.jsx(n.h1,{id:`класс-propertiestoproperty`,children:`Класс PropertiesToProperty`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesToProperty`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToProperty`}),` форматирует токены дизайна, представляющие стандартные CSS-свойства (такие как background, padding, margin), в нормализованные селекторы свойств в формате kebab-case. Он наследует класс `,c.jsx(n.code,{children:`PropertiesToVar`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Форматирование CSS-свойств`}),` — Преобразует имена свойств в ключи разметки в формате kebab-case.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Унаследованный функционал`}),` — Использует всю логику вычисления переменных, прозрачности и разрешения значений из родительского класса `,c.jsx(n.code,{children:`PropertiesToVar`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование результатов`}),` — Сохраняет свойства в файл кэша `,c.jsx(n.code,{children:`024-property`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToProperty(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`вспомогательные-методы`,children:`Вспомогательные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName({ name, item }: PropertyItemsItem): string`}),` — Переопределяет метод разрешения имени для возврата нормализованного имени свойства в формате kebab-case.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};