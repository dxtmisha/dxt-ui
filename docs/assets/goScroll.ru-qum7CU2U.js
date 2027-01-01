import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/goScroll - Быстрое изменение скролла`}),`
`,c.jsx(t.h1,{id:`goscroll`,children:c.jsx(t.code,{children:`goScroll`})}),`
`,c.jsx(t.p,{children:`Быстро изменяет вертикальную прокрутку контейнера к целевому элементу, если он выходит за пределы видимости (scroll-into-view), либо центрирует его относительно контрольного элемента. Прокрутка изолирована рамками контейнера и не затрагивает родительские окна страницы.`}),`
`,c.jsxs(t.p,{children:[`При SSR, отсутствии целевого элемента или контейнера, отсутствии совпадения с селектором контейнера и отсутствии вертикального переполнения действие не выполняется. `,c.jsx(t.code,{children:`indent`}),` применяется при прокрутке к границе, когда `,c.jsx(t.code,{children:`elementCenter`}),` не передан; центрирование использует опорный элемент без этого дополнительного отступа.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`target?: string | HTMLElement | null`}),` — CSS-селектор для поиска ближайшего контейнера предка или сам элемент-контейнер со скроллом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementTo?: HTMLElement | null`}),` — Целевой элемент, до которого необходимо выполнить прокрутку.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementCenter?: HTMLElement | null`}),` — (Необязательно) Опорный элемент, относительно центра которого нужно отцентрировать целевой элемент.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`indent?: number`}),` — (Необязательно) Дополнительный отступ в пикселях от границы видимости. По умолчанию `,c.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`void`}),` — функция выполняет прокрутку контейнера и ничего не возвращает.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { goScroll } from '@dxtmisha/functional-basic'

const container = document.querySelector<HTMLElement>('.container')
const target = document.querySelector<HTMLElement>('.target')

// Вариант 1: поиск контейнера по селектору через closest
goScroll('.container', target)

// Вариант 2: передача контейнера напрямую с дополнительным отступом
if (container && target) {
  goScroll(container, target, null, 16)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};