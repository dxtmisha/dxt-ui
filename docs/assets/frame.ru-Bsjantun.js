import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Асинхронность и таймеры/frame - Циклический requestAnimationFrame`}),`
`,c.jsx(n.h1,{id:`frame`,children:c.jsx(n.code,{children:`frame`})}),`
`,c.jsxs(n.p,{children:[`Утилита, которая циклически вызывает `,c.jsx(n.code,{children:`requestAnimationFrame`}),` для выполнения покадровой анимации в браузере.`]}),`
`,c.jsx(n.p,{children:`Она полезна для создания плавных анимаций, поскольку браузер самостоятельно оптимизирует частоту кадров (обычно 60 FPS) и не рисует анимацию, когда вкладка неактивна.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`SSR поведение:`}),`
В средах без DOM (например, SSR) `,c.jsx(n.code,{children:`requestAnimationFrame`}),` не используется. Функция выполняет `,c.jsx(n.code,{children:`callback`}),` один раз синхронно и сразу вызывает `,c.jsx(n.code,{children:`end`}),` (цикл через `,c.jsx(n.code,{children:`next`}),` не запускается), чтобы предотвратить переполнение стека и блокировку потока на сервере.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: (timestamp: DOMHighResTimeStamp) => void`}),` — Функция, которая отрисовывает или обновляет анимацию на каждом кадре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`next?: (timestamp: DOMHighResTimeStamp) => boolean`}),` — Функция-условие. Если она возвращает `,c.jsx(n.code,{children:`true`}),` (только в браузере), анимация продолжится в следующем кадре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`end?: () => void`}),` — Функция, которая будет вызвана один раз, когда цикл анимации завершен.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { frame } from '@dxtmisha/functional-basic'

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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};