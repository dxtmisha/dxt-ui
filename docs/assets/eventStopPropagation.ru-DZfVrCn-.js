import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/События и ввод/eventStopPropagation - Остановка всплытия события`}),`
`,c.jsx(n.h1,{id:`eventstoppropagation`,children:c.jsx(n.code,{children:`eventStopPropagation`})}),`
`,c.jsxs(n.p,{children:[`Останавливает дальнейшее распространение события в DOM-дереве (всплытие / перехват), отменяет стандартное действие браузера по умолчанию и помечает событие как остановленное для `,c.jsx(n.code,{children:`isEventStopped`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Функция оборачивает вызовы `,c.jsx(n.code,{children:`event.preventDefault()`}),`, `,c.jsx(n.code,{children:`event.stopPropagation()`}),` и регистрирует объект события во внутреннем `,c.jsx(n.code,{children:`WeakSet`}),`, благодаря чему `,c.jsx(n.code,{children:`isEventStopped(event)`}),` возвращает `,c.jsx(n.code,{children:`true`}),` даже для неотменяемых событий.`]}),`
`,c.jsxs(n.p,{children:[`Безопасно игнорирует `,c.jsx(n.code,{children:`null`}),` и `,c.jsx(n.code,{children:`undefined`}),`. Отмена действия подчиняется нативным правилам: не действует для неотменяемых событий и пассивных обработчиков. Остальные обработчики на том же элементе продолжают выполняться.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: Event | null`}),` — Экземпляр события DOM, который необходимо остановить; пропущенные и nullish-значения игнорируются.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { eventStopPropagation } from '@dxtmisha/functional-basic'

const link = document.createElement('a')
link.href = 'https://example.com'
link.onclick = (event) => {
  // Отменит переход по ссылке и остановит всплытие клика к родителям
  eventStopPropagation(event)
  console.log('Клик перехвачен!')
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};