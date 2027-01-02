import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/goScrollSmooth - Плавный скролл к элементу`}),`
`,c.jsx(t.h1,{id:`goscrollsmooth`,children:c.jsx(t.code,{children:`goScrollSmooth`})}),`
`,c.jsx(t.p,{children:`Обеспечивает плавную прокрутку (скролл) окна браузера или контейнера к указанному элементу.`}),`
`,c.jsxs(t.p,{children:[`Функция сначала проверяет наличие поддержки метода `,c.jsx(t.code,{children:`scrollIntoView`}),` у целевого элемента. При его наличии и отсутствии параметра `,c.jsx(t.code,{children:`shift`}),` (смещение) функция использует нативный метод. В противном случае, если требуется смещение `,c.jsx(t.code,{children:`shift`}),` (например, для фиксированной шапки), функция вычисляет `,c.jsx(t.code,{children:`getBoundingClientRect`}),` и использует `,c.jsx(t.code,{children:`window.scrollTo`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Нативная ветвь учитывает `,c.jsx(t.code,{children:`behavior`}),`, `,c.jsx(t.code,{children:`block`}),` и `,c.jsx(t.code,{children:`inline`}),` со значениями по умолчанию `,c.jsx(t.code,{children:`'smooth'`}),`, `,c.jsx(t.code,{children:`'start'`}),` и `,c.jsx(t.code,{children:`'start'`}),`. Ненулевой `,c.jsx(t.code,{children:`shift`}),` или отсутствие `,c.jsx(t.code,{children:`scrollIntoView`}),` выбирает резервную вертикальную прокрутку только окна: используются `,c.jsx(t.code,{children:`behavior`}),` и `,c.jsx(t.code,{children:`block`}),`, а `,c.jsx(t.code,{children:`inline`}),` и вложенные прокручиваемые контейнеры эта ветвь не обрабатывает. Вне DOM-среды или без целевого элемента функция ничего не делает.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: HTMLElement | Element | null`}),` — Целевой элемент (`,c.jsx(t.code,{children:`HTMLElement`}),` или `,c.jsx(t.code,{children:`Element`}),`), до которого нужно прокрутить страницу. Безопасно обрабатывает `,c.jsx(t.code,{children:`null`}),` и `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ScrollIntoViewOptions`}),` — (Необязательно) Параметры прокрутки, передаваемые в `,c.jsx(t.code,{children:`scrollIntoView`}),` (например, `,c.jsx(t.code,{children:`behavior`}),`, `,c.jsx(t.code,{children:`block`}),`, `,c.jsx(t.code,{children:`inline`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`shift?: number`}),` — (Необязательно) Значение отступа (в пикселях) сверху от целевого элемента до верха окна. Полезно для избежания перекрытия элемента фиксированным меню навигации. По умолчанию `,c.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`void`}),` — Функция ничего не возвращает.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { goScrollSmooth } from '@dxtmisha/functional-basic'

const section = document.getElementById('contact-us')

// Простая плавная прокрутка к элементу
goScrollSmooth(section)

// Прокрутка со смещением 60px (учитывая фиксированную шапку)
goScrollSmooth(section, { behavior: 'smooth' }, 60)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};