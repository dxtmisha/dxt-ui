import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/StylesProperties - Диспетчер преобразования свойств`}),`
`,c.jsx(n.h1,{id:`класс-stylesproperties`,children:`Класс StylesProperties`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`StylesProperties`}),` выступает в роли центрального диспетчера для преобразования свойств дизайна в SCSS. Он обходит ветви свойств и делегирует фактическое преобразование специализированным классам `,c.jsx(n.code,{children:`StylesTo*`}),` в зависимости от типа переменной свойства.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Диспетчеризация по типу`}),` — Автоматически выбирает нужный преобразователь (например, `,c.jsx(n.code,{children:`StylesToVar`}),`, `,c.jsx(n.code,{children:`StylesToProperty`}),`, `,c.jsx(n.code,{children:`StylesToSelector`}),`) на основе `,c.jsx(n.code,{children:`PropertyType`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивная обработка`}),` — Обрабатывает вложенные структуры свойств, рекурсивно инициализируя себя для подветвей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление вспомогательными блоками`}),` — Интеллектуально оборачивает селекторы и псевдоэлементы в блоки `,c.jsx(n.code,{children:`& { ... }`}),`, когда они являются частью более крупной вложенной структуры.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отслеживание отступов`}),` — Управляет и увеличивает уровни отступов при переходе во вложенные ветви свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение состояния`}),` — Отслеживает, обрабатывается ли первый элемент в блоке, для правильного управления вертикальными отступами.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`StylesProperties(space, property, parent)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`space: string`}),` — строка отступа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`property: PropertyItemsItem`}),` — текущая обрабатываемая ветвь дерева свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parent?: PropertyItem`}),` — родительский элемент свойства (необязательно).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { StylesProperties } from '@dxtmisha/scripts'

// 1. Инициализация StylesProperties
const dispatcher = new StylesProperties(indentation, propertyBranch, parentItem)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): string[]`}),` — Основная точка входа. Обходит свойства в текущей ветке и возвращает массив строк SCSS, представляющих преобразованные правила.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};