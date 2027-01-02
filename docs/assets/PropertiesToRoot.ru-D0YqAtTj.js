import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToRoot - Преобразование контекста корневого селектора CSS`}),`
`,c.jsx(t.h1,{id:`класс-propertiestoroot`,children:`Класс PropertiesToRoot`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesToRoot`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesToRoot`}),` преобразует токены дизайна, обозначающие поведение корневой области видимости CSS (с использованием идентификатора `,c.jsx(t.code,{children:`PropertyType.root`}),`), в селекторы с ссылкой на родителя. Он наследует класс `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синтез корневых селекторов`}),` — Добавляет родительский селектор `,c.jsx(t.code,{children:`&`}),` к именам токенов дизайна.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Контекст области видимости`}),` — Связывает переменные с основным контейнером компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование результатов`}),` — Сохраняет разрешенные корневые свойства в файл кэша `,c.jsx(t.code,{children:`038-root`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToRoot(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`жизненный-цикл-и-вспомогательные-методы`,children:`Жизненный цикл и вспомогательные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для получения всех переменных типа `,c.jsx(t.code,{children:`root`}),` и форматирования их селекторов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(design: string, component: string, name: string): string`}),` — Объединяет ссылки на макет дизайна и имя компонента, возвращая выражения селекторов в формате `,c.jsx(t.code,{children:`[resolved-link] &`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};