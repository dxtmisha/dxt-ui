import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/goScrollSmooth - Плавный скролл к элементу`}),`
`,c.jsx(n.h1,{id:`goscrollsmooth`,children:c.jsx(n.code,{children:`goScrollSmooth`})}),`
`,c.jsx(n.p,{children:`Обеспечивает плавную прокрутку (скролл) окна браузера или контейнера к указанному элементу.`}),`
`,c.jsxs(n.p,{children:[`Функция сначала проверяет наличие поддержки метода `,c.jsx(n.code,{children:`scrollIntoView`}),` у целевого элемента. При его наличии и отсутствии параметра `,c.jsx(n.code,{children:`shift`}),` (смещение) функция использует нативный метод. В противном случае, если требуется смещение `,c.jsx(n.code,{children:`shift`}),` (например, для фиксированной шапки), функция вычисляет `,c.jsx(n.code,{children:`getBoundingClientRect`}),` и использует `,c.jsx(n.code,{children:`window.scrollTo`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Нативная ветвь учитывает `,c.jsx(n.code,{children:`behavior`}),`, `,c.jsx(n.code,{children:`block`}),` и `,c.jsx(n.code,{children:`inline`}),` со значениями по умолчанию `,c.jsx(n.code,{children:`'smooth'`}),`, `,c.jsx(n.code,{children:`'start'`}),` и `,c.jsx(n.code,{children:`'start'`}),`. Ненулевой `,c.jsx(n.code,{children:`shift`}),` или отсутствие `,c.jsx(n.code,{children:`scrollIntoView`}),` выбирает резервную вертикальную прокрутку только окна: используются `,c.jsx(n.code,{children:`behavior`}),` и `,c.jsx(n.code,{children:`block`}),`, а `,c.jsx(n.code,{children:`inline`}),` и вложенные прокручиваемые контейнеры эта ветвь не обрабатывает. Вне DOM-среды или без целевого элемента функция ничего не делает.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: HTMLElement | Element | null`}),` — Целевой элемент (`,c.jsx(n.code,{children:`HTMLElement`}),` или `,c.jsx(n.code,{children:`Element`}),`), до которого нужно прокрутить страницу. Безопасно обрабатывает `,c.jsx(n.code,{children:`null`}),` и `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ScrollIntoViewOptions`}),` — (Необязательно) Параметры прокрутки, передаваемые в `,c.jsx(n.code,{children:`scrollIntoView`}),` (например, `,c.jsx(n.code,{children:`behavior`}),`, `,c.jsx(n.code,{children:`block`}),`, `,c.jsx(n.code,{children:`inline`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`shift?: number`}),` — (Необязательно) Значение отступа (в пикселях) сверху от целевого элемента до верха окна. Полезно для избежания перекрытия элемента фиксированным меню навигации. По умолчанию `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`void`}),` — Функция ничего не возвращает.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { goScrollSmooth } from '@dxtmisha/functional-basic'

const section = document.getElementById('contact-us')

// Простая плавная прокрутка к элементу
goScrollSmooth(section)

// Прокрутка со смещением 60px (учитывая фиксированную шапку)
goScrollSmooth(section, { behavior: 'smooth' }, 60)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};