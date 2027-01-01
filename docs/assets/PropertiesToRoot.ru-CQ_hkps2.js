import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToRoot - Преобразование контекста корневого селектора CSS`}),`
`,c.jsx(n.h1,{id:`класс-propertiestoroot`,children:`Класс PropertiesToRoot`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesToRoot`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToRoot`}),` преобразует токены дизайна, обозначающие поведение корневой области видимости CSS (с использованием идентификатора `,c.jsx(n.code,{children:`PropertyType.root`}),`), в селекторы с ссылкой на родителя. Он наследует класс `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синтез корневых селекторов`}),` — Добавляет родительский селектор `,c.jsx(n.code,{children:`&`}),` к именам токенов дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Контекст области видимости`}),` — Связывает переменные с основным контейнером компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование результатов`}),` — Сохраняет разрешенные корневые свойства в файл кэша `,c.jsx(n.code,{children:`038-root`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToRoot(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`жизненный-цикл-и-вспомогательные-методы`,children:`Жизненный цикл и вспомогательные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для получения всех переменных типа `,c.jsx(n.code,{children:`root`}),` и форматирования их селекторов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(design: string, component: string, name: string): string`}),` — Объединяет ссылки на макет дизайна и имя компонента, возвращая выражения селекторов в формате `,c.jsx(n.code,{children:`[resolved-link] &`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};