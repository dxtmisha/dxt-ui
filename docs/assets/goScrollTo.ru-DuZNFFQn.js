import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/goScrollTo - Скролл контейнера к элементу`}),`
`,c.jsx(n.h1,{id:`goscrollto`,children:c.jsx(n.code,{children:`goScrollTo`})}),`
`,c.jsxs(n.p,{children:[`Выполняет прокрутку указанного элемента-контейнера так, чтобы целевой элемент (находящийся внутри) стал видимым. Функция вычисляет координаты (`,c.jsx(n.code,{children:`getBoundingClientRect`}),`) контейнера и целевого элемента с учётом рамок (`,c.jsx(n.code,{children:`clientTop`}),` и `,c.jsx(n.code,{children:`clientLeft`}),`), а затем применяет метод `,c.jsx(n.code,{children:`scrollBy`}),` (с автоматическим фолбэком на `,c.jsx(n.code,{children:`scrollTop`}),` / `,c.jsx(n.code,{children:`scrollLeft`}),` при его отсутствии).`]}),`
`,c.jsxs(n.p,{children:[`Левый верхний угол цели выравнивается по внутреннему левому верхнему краю контейнера по обеим осям, даже если цель уже видима. Резервное присваивание `,c.jsx(n.code,{children:`scrollTop`}),` / `,c.jsx(n.code,{children:`scrollLeft`}),` меняет положение сразу. При SSR и отсутствии элементов действие не выполняется.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`container?: HTMLElement | Element | null`}),` — Корневой элемент-контейнер со скроллом. Безопасно обрабатывает `,c.jsx(n.code,{children:`null`}),` и `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementTo?: HTMLElement | Element | null`}),` — Целевой элемент (обычно внутри контейнера), к которому необходимо прокрутить.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`behavior?: ScrollBehavior`}),` — (Необязательно) Стиль прокрутки, по умолчанию `,c.jsx(n.code,{children:`'smooth'`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`void`}),` — Осуществляет побочный эффект прокрутки и ничего не возвращает.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { goScrollTo } from '@dxtmisha/functional-basic'

const list = document.getElementById('item-list')
const targetItem = document.getElementById('item-42')

// Применяем плавную прокрутку списка к 42-му элементу
goScrollTo(list, targetItem)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};