import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Асинхронность и таймеры/frame - Циклический requestAnimationFrame`}),`
`,c.jsx(t.h1,{id:`frame`,children:c.jsx(t.code,{children:`frame`})}),`
`,c.jsxs(t.p,{children:[`Утилита, которая циклически вызывает `,c.jsx(t.code,{children:`requestAnimationFrame`}),` для выполнения покадровой анимации в браузере.`]}),`
`,c.jsx(t.p,{children:`Она полезна для создания плавных анимаций, поскольку браузер самостоятельно оптимизирует частоту кадров (обычно 60 FPS) и не рисует анимацию, когда вкладка неактивна.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`SSR поведение:`}),`
В средах без DOM (например, SSR) `,c.jsx(t.code,{children:`requestAnimationFrame`}),` не используется. Функция выполняет `,c.jsx(t.code,{children:`callback`}),` один раз синхронно и сразу вызывает `,c.jsx(t.code,{children:`end`}),` (цикл через `,c.jsx(t.code,{children:`next`}),` не запускается), чтобы предотвратить переполнение стека и блокировку потока на сервере.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (timestamp: DOMHighResTimeStamp) => void`}),` — Функция, которая отрисовывает или обновляет анимацию на каждом кадре.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`next?: (timestamp: DOMHighResTimeStamp) => boolean`}),` — Функция-условие. Если она возвращает `,c.jsx(t.code,{children:`true`}),` (только в браузере), анимация продолжится в следующем кадре.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`end?: () => void`}),` — Функция, которая будет вызвана один раз, когда цикл анимации завершен.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { frame } from '@dxtmisha/functional-basic'

const element = document.getElementById('box')
let position = 0

// Анимация: сдвигаем блок на 1px каждый кадр, пока позиция < 100
frame(
  // callback (обновление кадра)
  () => {
    position += 1
    if (element) {
      element.style.transform = \`translateX(\${position}px)\`
    }
  },
  // next (продолжать ли)
  () => position < 100,
  // end (когда закончено)
  () => console.log('Анимация завершена!')
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};