import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/События и ввод/isEventStopped - Проверка остановки события`}),`
`,c.jsx(t.h1,{id:`iseventstopped`,children:c.jsx(t.code,{children:`isEventStopped`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, было ли DOM-событие уже остановлено внешним обработчиком через `,c.jsx(t.code,{children:`defaultPrevented`}),` или с помощью `,c.jsx(t.code,{children:`eventStopPropagation`}),`.`]}),`
`,c.jsxs(t.p,{children:[`В отличие от прямой проверки `,c.jsx(t.code,{children:`event.defaultPrevented`}),`, `,c.jsx(t.code,{children:`isEventStopped`}),` также возвращает `,c.jsx(t.code,{children:`true`}),` для неотменяемых событий (например, `,c.jsx(t.code,{children:`input`}),` или `,c.jsx(t.code,{children:`animationstart`}),`), переданных в `,c.jsx(t.code,{children:`eventStopPropagation`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: Event | null`}),` — проверяемый экземпляр DOM-события; при отсутствии или nullish-значении возвращает `,c.jsx(t.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если событие было остановлено или отменено, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eventStopPropagation, isEventStopped } from '@dxtmisha/functional-basic'

input.addEventListener('input', (event) => {
  if (isSpecialInput(event)) {
    eventStopPropagation(event)
  }
})

input.addEventListener('input', (event) => {
  if (isEventStopped(event)) {
    return
  }

  console.log('Обычная обработка ввода')
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};