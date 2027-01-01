import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/goScrollTo - Скролл контейнера к элементу`}),`
`,c.jsx(t.h1,{id:`goscrollto`,children:c.jsx(t.code,{children:`goScrollTo`})}),`
`,c.jsxs(t.p,{children:[`Выполняет прокрутку указанного элемента-контейнера так, чтобы целевой элемент (находящийся внутри) стал видимым. Функция вычисляет координаты (`,c.jsx(t.code,{children:`getBoundingClientRect`}),`) контейнера и целевого элемента с учётом рамок (`,c.jsx(t.code,{children:`clientTop`}),` и `,c.jsx(t.code,{children:`clientLeft`}),`), а затем применяет метод `,c.jsx(t.code,{children:`scrollBy`}),` (с автоматическим фолбэком на `,c.jsx(t.code,{children:`scrollTop`}),` / `,c.jsx(t.code,{children:`scrollLeft`}),` при его отсутствии).`]}),`
`,c.jsxs(t.p,{children:[`Левый верхний угол цели выравнивается по внутреннему левому верхнему краю контейнера по обеим осям, даже если цель уже видима. Резервное присваивание `,c.jsx(t.code,{children:`scrollTop`}),` / `,c.jsx(t.code,{children:`scrollLeft`}),` меняет положение сразу. При SSR и отсутствии элементов действие не выполняется.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`container?: HTMLElement | Element | null`}),` — Корневой элемент-контейнер со скроллом. Безопасно обрабатывает `,c.jsx(t.code,{children:`null`}),` и `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementTo?: HTMLElement | Element | null`}),` — Целевой элемент (обычно внутри контейнера), к которому необходимо прокрутить.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`behavior?: ScrollBehavior`}),` — (Необязательно) Стиль прокрутки, по умолчанию `,c.jsx(t.code,{children:`'smooth'`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`void`}),` — Осуществляет побочный эффект прокрутки и ничего не возвращает.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { goScrollTo } from '@dxtmisha/functional-basic'

const list = document.getElementById('item-list')
const targetItem = document.getElementById('item-42')

// Применяем плавную прокрутку списка к 42-му элементу
goScrollTo(list, targetItem)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};