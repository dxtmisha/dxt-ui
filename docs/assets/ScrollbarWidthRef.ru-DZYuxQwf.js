import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Classes/ScrollbarWidthRef - Ширина скролла`}),`
`,c.jsx(n.h1,{id:`класс-scrollbarwidthref`,children:`Класс ScrollbarWidthRef`}),`
`,c.jsxs(n.p,{children:[`Реактивная обёртка асинхронного измерения полосы прокрутки. В DOM-среде независимо запрашивает флаг и ширину в пикселях через `,c.jsx(n.code,{children:`ScrollbarWidth`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Начальное состояние`}),` — `,c.jsx(n.code,{children:`item`}),` равен undefined, `,c.jsx(n.code,{children:`width`}),` равен 0.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Независимые результаты`}),` — флаг и ширина могут разрешиться в любом порядке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR`}),` — вне DOM измерения браузера не запрашиваются.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor()`})}),`
`,c.jsx(n.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`is`}),` означает, что флаг определён: и `,c.jsx(n.code,{children:`true`}),`, и `,c.jsx(n.code,{children:`false`}),` переводят готовность в true. Это не гарантирует завершения независимого Promise ширины. Обёртка измеряет один раз при создании и не подписывается на resize. Публичных методов, кроме конструктора, нет.`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ScrollbarWidthRef } from '@dxtmisha/functional'

const scrollbar = /*#__PURE__*/ new ScrollbarWidthRef()
const ready = scrollbar.is
const width = scrollbar.width
`})}),`
`,c.jsx(n.h2,{id:`свойства`,children:`Свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: Ref<boolean | undefined>`}),` — Результат ScrollbarWidth.is(): true для измеренной ширины не равной -1 и не больше 8 пикселей; изначально undefined.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`width: Ref<number>`}),` — Ширина в пикселях; изначально 0, обновляется независимо.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is: ComputedRef<boolean>`}),` — Истина после определения item независимо от значения флага и готовности ширины.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.p,{children:`Публичных методов нет; используйте описанные выше свойства.`})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};