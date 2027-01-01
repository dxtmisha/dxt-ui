import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/DesignName`}),`
`,c.jsx(t.h1,{id:`класс-designname`,children:`Класс DesignName`}),`
`,c.jsxs(t.p,{children:[`Помощник именования компонентов по БЭМ. Конструктор берёт первые два сегмента `,c.jsx(t.code,{children:`design.component`}),`, нормализует их и сохраняет названия дизайна и класса компонента.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэш имён`}),` — независимое состояние каждого экземпляра.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`БЭМ`}),` — модификаторы используют `,c.jsx(t.code,{children:`--`}),`, элементы — `,c.jsx(t.code,{children:`__`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`CSS-переменные`}),` — системные свойства содержат сегмент `,c.jsx(t.code,{children:`-sys-`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor(name: string)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Имя компонента с префиксом дизайна, например d1.button.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(t.p,{children:[`Сегменты могут содержать числа и `,c.jsx(t.code,{children:`undefined`}),`. Объединение не фильтрует значения: `,c.jsx(t.code,{children:`0`}),` сохраняется, а `,c.jsx(t.code,{children:`undefined`}),` создаёт пустой сегмент. При отсутствии сегментов разделитель остаётся в конце. Каждый исходный сегмент обрабатывается `,c.jsx(t.code,{children:`toCamelCase`}),`: например, `,c.jsx(t.code,{children:`d1.buttonGroup`}),` превращается в `,c.jsx(t.code,{children:`d1-buttonGroup`}),`.`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'

const naming = /*#__PURE__*/ new DesignName('d1.buttonGroup')
naming.getName() // 'd1-buttonGroup'
naming.getStatusClass('size', 0) // 'd1-buttonGroup--size--0'
naming.getSubClass('label') // 'd1-buttonGroup__label'
naming.getStyle('width') // '--d1-buttonGroup-sys-width'
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`основные-имена`,children:`Основные имена`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getDesign(): string`}),` — Возвращает первый нормализованный сегмент имени.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getName(): string`}),` — Возвращает нормализованное имя класса компонента.`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`бэм-и-css-переменные`,children:`БЭМ и CSS-переменные`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getStatusClass(...names: (string | number | undefined)[]): string`}),` — Объединяет сегменты модификатора через `,c.jsx(t.code,{children:`--`}),` после имени компонента.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getSubClass(...names: (string | number | undefined)[]): string`}),` — Объединяет сегменты элемента через `,c.jsx(t.code,{children:`__`}),` после имени компонента.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getStyle(...names: (string | number | undefined)[]): string`}),` — Формирует имя CSS-переменной с префиксом `,c.jsx(t.code,{children:`--`}),` и пространством имён `,c.jsx(t.code,{children:`-sys-`}),`.`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};