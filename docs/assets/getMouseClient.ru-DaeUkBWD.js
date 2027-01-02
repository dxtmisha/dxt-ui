import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/События и ввод/getMouseClient - Получение координат X и Y события`}),`
`,c.jsx(t.h1,{id:`getmouseclient`,children:c.jsx(t.code,{children:`getMouseClient`})}),`
`,c.jsx(t.p,{children:`Извлекает X и Y координаты указателя (мыши или пальца) относительно видимой области окна браузера (viewport) из объекта события.`}),`
`,c.jsxs(t.p,{children:[`Функция обрабатывает как обычные события мыши (`,c.jsx(t.code,{children:`MouseEvent`}),`), так и события касания (`,c.jsx(t.code,{children:`TouchEvent`}),`), обеспечивая единый интерфейс (возвращает объект типа `,c.jsx(t.code,{children:`ImageCoordinator`}),` со свойствами `,c.jsx(t.code,{children:`x`}),` и `,c.jsx(t.code,{children:`y`}),`). Это полезно при создании drag-and-drop интерфейсов, слайдеров и других интерактивных элементов, работающих на разных устройствах.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: MouseEvent | TouchEvent | null`}),` — Объект события (`,c.jsx(t.code,{children:`mousemove`}),`, `,c.jsx(t.code,{children:`touchmove`}),`, `,c.jsx(t.code,{children:`click`}),` и т.д.).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`ImageCoordinator`}),` — Объект, содержащий свойства `,c.jsx(t.code,{children:`x`}),` и `,c.jsx(t.code,{children:`y`}),` (координаты). Если координаты не найдены в событии, возвращается `,c.jsx(t.code,{children:`{ x: 0, y: 0 }`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getMouseClient } from '@dxtmisha/functional-basic'

document.addEventListener('mousemove', (event) => {
  const coords = getMouseClient(event)
  console.log(\`Курсор сейчас на X: \${coords.x}, Y: \${coords.y}\`)
})

document.addEventListener('touchmove', (event) => {
  const coords = getMouseClient(event)
  console.log(\`Палец сейчас на X: \${coords.x}, Y: \${coords.y}\`)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};