import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToState - Преобразование селекторов модификаторов состояний`}),`
`,c.jsx(n.h1,{id:`класс-propertiestostate`,children:`Класс PropertiesToState`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesToState`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToState`}),` обрабатывает состояния токенов дизайна (типа `,c.jsx(n.code,{children:`PropertyType.state`}),`) и преобразует их имена в SCSS-селекторы модификаторов (такие как `,c.jsx(n.code,{children:`&--state`}),` или `,c.jsx(n.code,{children:`&.parent--state`}),`). Он наследует класс `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синтез селекторов состояний`}),` — Генерирует форматы модификаторов классов SCSS (`,c.jsx(n.code,{children:`&--modifier`}),`), представляющие визуальные состояния компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Разрешение вложенных состояний`}),` — Оценивает родительскую иерархию для чистого вложения подсостояний в области вложенных модификаторов (например, `,c.jsx(n.code,{children:`&.parent--modifier`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование результатов`}),` — Сохраняет селекторы состояний в файл кэша `,c.jsx(n.code,{children:`032-state`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToState(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`жизненный-цикл-и-вспомогательные-методы`,children:`Жизненный цикл и вспомогательные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для поиска всех переменных типа `,c.jsx(n.code,{children:`state`}),` и перезаписи их селекторов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(name: string, item: PropertyItem, parents: PropertyItemsItem['parents']): string`}),` — Форматирует имена модификаторов, добавляя BEM-модификатор (`,c.jsx(n.code,{children:`&--`}),` или `,c.jsx(n.code,{children:`&.parent--`}),`) на основе конфигурации верхнего уровня и предков пути.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};