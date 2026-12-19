import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToStyle - Преобразование пользовательских групп стилей`}),`
`,c.jsx(n.h1,{id:`класс-propertiestostyle`,children:`Класс PropertiesToStyle`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToStyle`}),` обрабатывает токены дизайна, поддерживающие дополнительные пользовательские значения, оборачивая их в выделенные узлы структур стилей. Он наследует класс `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синтез пользовательских селекторов`}),` — Создает переопределения пользовательских состояний под единым ключом `,c.jsx(n.code,{children:`custom`}),` внутри карт значений свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамическое преобразование свойств`}),` — Переписывает свойства с директивой `,c.jsx(n.code,{children:`style`}),` для их поведения в качестве переменных состояний.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование результатов`}),` — Сохраняет обработанные переопределения стилей в файл кэша `,c.jsx(n.code,{children:`016-style`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PropertiesToStyle, PropertiesItems } from '@dxtmisha/scripts'

const transformer = new PropertiesToStyle(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`шаги-жизненного-цикла`,children:`Шаги жизненного цикла`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для обхода свойств, проверки маркеров `,c.jsx(n.code,{children:`style`}),` и внедрения записей стилей `,c.jsx(n.code,{children:`custom`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};