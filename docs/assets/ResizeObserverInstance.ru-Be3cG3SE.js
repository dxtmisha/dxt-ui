import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ResizeObserverInstance - Общий наблюдатель размеров`}),`
`,c.jsx(n.h1,{id:`класс-resizeobserverinstance`,children:`Класс ResizeObserverInstance`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`ResizeObserverInstance`}),` — `,c.jsxs(n.strong,{children:[`безопасный для SSR менеджер, разделяющий один `,c.jsx(n.code,{children:`ResizeObserver`})]}),` между подписчиками. Обновления выполняются раз за кадр с раздельными фазами чтения и записи, чтобы не вызывать повторные пересчёты layout.`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getInstance(): ResizeObserverInstance`}),` — общий экземпляр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`observe(target, subscriber) / unobserve(target, subscriber)`}),` — подписка и отписка от элемента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sync(currentTargets, nextTargets, subscriber)`}),` — приводит отслеживаемые элементы к новому набору.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unobserveAll(currentTargets, subscriber)`}),` — снимает подписчика со всех элементов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cancel(subscriber)`}),` — убирает подписчика из очереди.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disconnect()`}),` — отключает наблюдатель и очищает очередь.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`подписчик`,children:`Подписчик`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ResizeObserverBatchItem`}),` содержит `,c.jsx(n.code,{children:`measure(): boolean`}),` для чтения DOM и `,c.jsx(n.code,{children:`apply(): void`}),` для записи результата.`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ResizeObserverInstance } from '@dxtmisha/constructor'

let width = 0

const subscriber = {
  measure: () => {
    width = element.clientWidth
    return true
  },
  apply: () => element.style.setProperty('--width', \`\${width}px\`)
}

const observer = ResizeObserverInstance.getInstance()

observer.observe(element, subscriber)
observer.unobserve(element, subscriber)
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};