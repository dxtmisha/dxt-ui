import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/goScroll - Быстрое изменение скролла`}),`
`,c.jsx(n.h1,{id:`goscroll`,children:c.jsx(n.code,{children:`goScroll`})}),`
`,c.jsx(n.p,{children:`Быстро изменяет вертикальную прокрутку контейнера к целевому элементу, если он выходит за пределы видимости (scroll-into-view), либо центрирует его относительно контрольного элемента. Прокрутка изолирована рамками контейнера и не затрагивает родительские окна страницы.`}),`
`,c.jsxs(n.p,{children:[`При SSR, отсутствии целевого элемента или контейнера, отсутствии совпадения с селектором контейнера и отсутствии вертикального переполнения действие не выполняется. `,c.jsx(n.code,{children:`indent`}),` применяется при прокрутке к границе, когда `,c.jsx(n.code,{children:`elementCenter`}),` не передан; центрирование использует опорный элемент без этого дополнительного отступа.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`target?: string | HTMLElement | null`}),` — CSS-селектор для поиска ближайшего контейнера предка или сам элемент-контейнер со скроллом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementTo?: HTMLElement | null`}),` — Целевой элемент, до которого необходимо выполнить прокрутку.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementCenter?: HTMLElement | null`}),` — (Необязательно) Опорный элемент, относительно центра которого нужно отцентрировать целевой элемент.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`indent?: number`}),` — (Необязательно) Дополнительный отступ в пикселях от границы видимости. По умолчанию `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`void`}),` — функция выполняет прокрутку контейнера и ничего не возвращает.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { goScroll } from '@dxtmisha/functional-basic'

const container = document.querySelector<HTMLElement>('.container')
const target = document.querySelector<HTMLElement>('.target')

// Вариант 1: поиск контейнера по селектору через closest
goScroll('.container', target)

// Вариант 2: передача контейнера напрямую с дополнительным отступом
if (container && target) {
  goScroll(container, target, null, 16)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};