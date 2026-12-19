import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/События и ввод/isEventStopped - Проверка остановки события`}),`
`,c.jsx(n.h1,{id:`iseventstopped`,children:c.jsx(n.code,{children:`isEventStopped`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, было ли DOM-событие уже остановлено внешним обработчиком через `,c.jsx(n.code,{children:`defaultPrevented`}),` или с помощью `,c.jsx(n.code,{children:`eventStopPropagation`}),`.`]}),`
`,c.jsxs(n.p,{children:[`В отличие от прямой проверки `,c.jsx(n.code,{children:`event.defaultPrevented`}),`, `,c.jsx(n.code,{children:`isEventStopped`}),` также возвращает `,c.jsx(n.code,{children:`true`}),` для неотменяемых событий (например, `,c.jsx(n.code,{children:`input`}),` или `,c.jsx(n.code,{children:`animationstart`}),`), переданных в `,c.jsx(n.code,{children:`eventStopPropagation`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: Event | null`}),` — проверяемый экземпляр DOM-события; при отсутствии или nullish-значении возвращает `,c.jsx(n.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если событие было остановлено или отменено, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { eventStopPropagation, isEventStopped } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};