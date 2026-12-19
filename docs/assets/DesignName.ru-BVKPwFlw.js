import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Classes/DesignName`}),`
`,c.jsx(n.h1,{id:`класс-designname`,children:`Класс DesignName`}),`
`,c.jsxs(n.p,{children:[`Помощник именования компонентов по БЭМ. Конструктор берёт первые два сегмента `,c.jsx(n.code,{children:`design.component`}),`, нормализует их и сохраняет названия дизайна и класса компонента.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэш имён`}),` — независимое состояние каждого экземпляра.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`БЭМ`}),` — модификаторы используют `,c.jsx(n.code,{children:`--`}),`, элементы — `,c.jsx(n.code,{children:`__`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`CSS-переменные`}),` — системные свойства содержат сегмент `,c.jsx(n.code,{children:`-sys-`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor(name: string)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — Имя компонента с префиксом дизайна, например d1.button.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(n.p,{children:[`Сегменты могут содержать числа и `,c.jsx(n.code,{children:`undefined`}),`. Объединение не фильтрует значения: `,c.jsx(n.code,{children:`0`}),` сохраняется, а `,c.jsx(n.code,{children:`undefined`}),` создаёт пустой сегмент. При отсутствии сегментов разделитель остаётся в конце. Каждый исходный сегмент обрабатывается `,c.jsx(n.code,{children:`toCamelCase`}),`: например, `,c.jsx(n.code,{children:`d1.buttonGroup`}),` превращается в `,c.jsx(n.code,{children:`d1-buttonGroup`}),`.`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'

const naming = /*#__PURE__*/ new DesignName('d1.buttonGroup')
naming.getName() // 'd1-buttonGroup'
naming.getStatusClass('size', 0) // 'd1-buttonGroup--size--0'
naming.getSubClass('label') // 'd1-buttonGroup__label'
naming.getStyle('width') // '--d1-buttonGroup-sys-width'
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`основные-имена`,children:`Основные имена`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getDesign(): string`}),` — Возвращает первый нормализованный сегмент имени.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getName(): string`}),` — Возвращает нормализованное имя класса компонента.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`бэм-и-css-переменные`,children:`БЭМ и CSS-переменные`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getStatusClass(...names: (string | number | undefined)[]): string`}),` — Объединяет сегменты модификатора через `,c.jsx(n.code,{children:`--`}),` после имени компонента.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getSubClass(...names: (string | number | undefined)[]): string`}),` — Объединяет сегменты элемента через `,c.jsx(n.code,{children:`__`}),` после имени компонента.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getStyle(...names: (string | number | undefined)[]): string`}),` — Формирует имя CSS-переменной с префиксом `,c.jsx(n.code,{children:`--`}),` и пространством имён `,c.jsx(n.code,{children:`-sys-`}),`.`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};