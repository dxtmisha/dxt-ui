import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToProperty - Преобразование пользовательских свойств CSS`}),`
`,c.jsx(n.h1,{id:`класс-propertiestoproperty`,children:`Класс PropertiesToProperty`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToProperty`}),` форматирует токены дизайна, представляющие стандартные CSS-свойства (такие как background, padding, margin), в нормализованные селекторы свойств в формате kebab-case. Он наследует класс `,c.jsx(n.code,{children:`PropertiesToVar`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Форматирование CSS-свойств`}),` — Преобразует имена свойств в ключи разметки в формате kebab-case.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Унаследованный функционал`}),` — Использует всю логику вычисления переменных, прозрачности и разрешения значений из родительского класса `,c.jsx(n.code,{children:`PropertiesToVar`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование результатов`}),` — Сохраняет свойства в файл кэша `,c.jsx(n.code,{children:`024-property`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PropertiesToProperty, PropertiesItems } from '@dxtmisha/scripts'

const transformer = new PropertiesToProperty(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`вспомогательные-методы`,children:`Вспомогательные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName({ name, item }: PropertyItemsItem): string`}),` — Переопределяет метод разрешения имени для возврата нормализованного имени свойства в формате kebab-case.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};