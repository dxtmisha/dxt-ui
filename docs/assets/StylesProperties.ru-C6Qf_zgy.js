import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/StylesProperties - Диспетчер преобразования свойств`}),`
`,c.jsx(t.h1,{id:`класс-stylesproperties`,children:`Класс StylesProperties`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`StylesProperties`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`StylesProperties`}),` выступает в роли центрального диспетчера для преобразования свойств дизайна в SCSS. Он обходит ветви свойств и делегирует фактическое преобразование специализированным классам `,c.jsx(t.code,{children:`StylesTo*`}),` в зависимости от типа переменной свойства.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Диспетчеризация по типу`}),` — Автоматически выбирает нужный преобразователь (например, `,c.jsx(t.code,{children:`StylesToVar`}),`, `,c.jsx(t.code,{children:`StylesToProperty`}),`, `,c.jsx(t.code,{children:`StylesToSelector`}),`) на основе `,c.jsx(t.code,{children:`PropertyType`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рекурсивная обработка`}),` — Обрабатывает вложенные структуры свойств, рекурсивно инициализируя себя для подветвей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление вспомогательными блоками`}),` — Интеллектуально оборачивает селекторы и псевдоэлементы в блоки `,c.jsx(t.code,{children:`& { ... }`}),`, когда они являются частью более крупной вложенной структуры.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отслеживание отступов`}),` — Управляет и увеличивает уровни отступов при переходе во вложенные ветви свойств.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение состояния`}),` — Отслеживает, обрабатывается ли первый элемент в блоке, для правильного управления вертикальными отступами.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`StylesProperties(space, property, parent)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`space: string`}),` — строка отступа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`property: PropertyItemsItem`}),` — текущая обрабатываемая ветвь дерева свойств.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parent?: PropertyItem`}),` — родительский элемент свойства (необязательно).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Инициализация StylesProperties
const dispatcher = new StylesProperties(indentation, propertyBranch, parentItem)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): string[]`}),` — Основная точка входа. Обходит свойства в текущей ветке и возвращает массив строк SCSS, представляющих преобразованные правила.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};