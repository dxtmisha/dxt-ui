import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/События и ввод/eventStopPropagation - Остановка всплытия события`}),`
`,c.jsx(t.h1,{id:`eventstoppropagation`,children:c.jsx(t.code,{children:`eventStopPropagation`})}),`
`,c.jsxs(t.p,{children:[`Останавливает дальнейшее распространение события в DOM-дереве (всплытие / перехват), отменяет стандартное действие браузера по умолчанию и помечает событие как остановленное для `,c.jsx(t.code,{children:`isEventStopped`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Функция оборачивает вызовы `,c.jsx(t.code,{children:`event.preventDefault()`}),`, `,c.jsx(t.code,{children:`event.stopPropagation()`}),` и регистрирует объект события во внутреннем `,c.jsx(t.code,{children:`WeakSet`}),`, благодаря чему `,c.jsx(t.code,{children:`isEventStopped(event)`}),` возвращает `,c.jsx(t.code,{children:`true`}),` даже для неотменяемых событий.`]}),`
`,c.jsxs(t.p,{children:[`Безопасно игнорирует `,c.jsx(t.code,{children:`null`}),` и `,c.jsx(t.code,{children:`undefined`}),`. Отмена действия подчиняется нативным правилам: не действует для неотменяемых событий и пассивных обработчиков. Остальные обработчики на том же элементе продолжают выполняться.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: Event | null`}),` — Экземпляр события DOM, который необходимо остановить; пропущенные и nullish-значения игнорируются.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eventStopPropagation } from '@dxtmisha/functional-basic'

const link = document.createElement('a')
link.href = 'https://example.com'
link.onclick = (event) => {
  // Отменит переход по ссылке и остановит всплытие клика к родителям
  eventStopPropagation(event)
  console.log('Клик перехвачен!')
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};