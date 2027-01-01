import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/ScrollbarWidthRef - Ширина скролла`}),`
`,c.jsx(t.h1,{id:`класс-scrollbarwidthref`,children:`Класс ScrollbarWidthRef`}),`
`,c.jsxs(t.p,{children:[`Реактивная обёртка асинхронного измерения полосы прокрутки. В DOM-среде независимо запрашивает флаг и ширину в пикселях через `,c.jsx(t.code,{children:`ScrollbarWidth`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Начальное состояние`}),` — `,c.jsx(t.code,{children:`item`}),` равен undefined, `,c.jsx(t.code,{children:`width`}),` равен 0.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Независимые результаты`}),` — флаг и ширина могут разрешиться в любом порядке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR`}),` — вне DOM измерения браузера не запрашиваются.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor()`})}),`
`,c.jsx(t.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`is`}),` означает, что флаг определён: и `,c.jsx(t.code,{children:`true`}),`, и `,c.jsx(t.code,{children:`false`}),` переводят готовность в true. Это не гарантирует завершения независимого Promise ширины. Обёртка измеряет один раз при создании и не подписывается на resize. Публичных методов, кроме конструктора, нет.`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ScrollbarWidthRef } from '@dxtmisha/functional'

const scrollbar = /*#__PURE__*/ new ScrollbarWidthRef()
const ready = scrollbar.is
const width = scrollbar.width
`})}),`
`,c.jsx(t.h2,{id:`свойства`,children:`Свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: Ref<boolean | undefined>`}),` — Результат ScrollbarWidth.is(): true для измеренной ширины не равной -1 и не больше 8 пикселей; изначально undefined.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`width: Ref<number>`}),` — Ширина в пикселях; изначально 0, обновляется независимо.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is: ComputedRef<boolean>`}),` — Истина после определения item независимо от значения флага и готовности ширины.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.p,{children:`Публичных методов нет; используйте описанные выше свойства.`})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};