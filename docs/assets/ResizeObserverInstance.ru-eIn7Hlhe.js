import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/ResizeObserverInstance - Общий наблюдатель размеров`}),`
`,c.jsx(t.h1,{id:`класс-resizeobserverinstance`,children:`Класс ResizeObserverInstance`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ResizeObserverInstance`}),` — `,c.jsxs(t.strong,{children:[`безопасный для SSR менеджер, разделяющий один `,c.jsx(t.code,{children:`ResizeObserver`})]}),` между подписчиками. Обновления выполняются раз за кадр с раздельными фазами чтения и записи, чтобы не вызывать повторные пересчёты layout.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getInstance(): ResizeObserverInstance`}),` — общий экземпляр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`observe(target, subscriber) / unobserve(target, subscriber)`}),` — подписка и отписка от элемента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sync(currentTargets, nextTargets, subscriber)`}),` — приводит отслеживаемые элементы к новому набору.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unobserveAll(currentTargets, subscriber)`}),` — снимает подписчика со всех элементов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cancel(subscriber)`}),` — убирает подписчика из очереди.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disconnect()`}),` — отключает наблюдатель и очищает очередь.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`подписчик`,children:`Подписчик`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ResizeObserverBatchItem`}),` содержит `,c.jsx(t.code,{children:`measure(): boolean`}),` для чтения DOM и `,c.jsx(t.code,{children:`apply(): void`}),` для записи результата.`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ResizeObserverInstance } from '@dxtmisha/constructor'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};