import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToState - Преобразование селекторов модификаторов состояний`}),`
`,c.jsx(t.h1,{id:`класс-propertiestostate`,children:`Класс PropertiesToState`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesToState`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesToState`}),` обрабатывает состояния токенов дизайна (типа `,c.jsx(t.code,{children:`PropertyType.state`}),`) и преобразует их имена в SCSS-селекторы модификаторов (такие как `,c.jsx(t.code,{children:`&--state`}),` или `,c.jsx(t.code,{children:`&.parent--state`}),`). Он наследует класс `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синтез селекторов состояний`}),` — Генерирует форматы модификаторов классов SCSS (`,c.jsx(t.code,{children:`&--modifier`}),`), представляющие визуальные состояния компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разрешение вложенных состояний`}),` — Оценивает родительскую иерархию для чистого вложения подсостояний в области вложенных модификаторов (например, `,c.jsx(t.code,{children:`&.parent--modifier`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование результатов`}),` — Сохраняет селекторы состояний в файл кэша `,c.jsx(t.code,{children:`032-state`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToState(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`жизненный-цикл-и-вспомогательные-методы`,children:`Жизненный цикл и вспомогательные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для поиска всех переменных типа `,c.jsx(t.code,{children:`state`}),` и перезаписи их селекторов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(name: string, item: PropertyItem, parents: PropertyItemsItem['parents']): string`}),` — Форматирует имена модификаторов, добавляя BEM-модификатор (`,c.jsx(t.code,{children:`&--`}),` или `,c.jsx(t.code,{children:`&.parent--`}),`) на основе конфигурации верхнего уровня и предков пути.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};