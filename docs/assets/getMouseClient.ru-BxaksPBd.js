import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/События и ввод/getMouseClient - Получение координат X и Y события`}),`
`,c.jsx(n.h1,{id:`getmouseclient`,children:c.jsx(n.code,{children:`getMouseClient`})}),`
`,c.jsx(n.p,{children:`Извлекает X и Y координаты указателя (мыши или пальца) относительно видимой области окна браузера (viewport) из объекта события.`}),`
`,c.jsxs(n.p,{children:[`Функция обрабатывает как обычные события мыши (`,c.jsx(n.code,{children:`MouseEvent`}),`), так и события касания (`,c.jsx(n.code,{children:`TouchEvent`}),`), обеспечивая единый интерфейс (возвращает объект типа `,c.jsx(n.code,{children:`ImageCoordinator`}),` со свойствами `,c.jsx(n.code,{children:`x`}),` и `,c.jsx(n.code,{children:`y`}),`). Это полезно при создании drag-and-drop интерфейсов, слайдеров и других интерактивных элементов, работающих на разных устройствах.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: MouseEvent | TouchEvent | null`}),` — Объект события (`,c.jsx(n.code,{children:`mousemove`}),`, `,c.jsx(n.code,{children:`touchmove`}),`, `,c.jsx(n.code,{children:`click`}),` и т.д.).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`ImageCoordinator`}),` — Объект, содержащий свойства `,c.jsx(n.code,{children:`x`}),` и `,c.jsx(n.code,{children:`y`}),` (координаты). Если координаты не найдены в событии, возвращается `,c.jsx(n.code,{children:`{ x: 0, y: 0 }`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getMouseClient } from '@dxtmisha/functional-basic'

document.addEventListener('mousemove', (event) => {
  const coords = getMouseClient(event)
  console.log(\`Курсор сейчас на X: \${coords.x}, Y: \${coords.y}\`)
})

document.addEventListener('touchmove', (event) => {
  const coords = getMouseClient(event)
  console.log(\`Палец сейчас на X: \${coords.x}, Y: \${coords.y}\`)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};