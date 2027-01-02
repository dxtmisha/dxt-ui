import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/События и ввод/getMouseClientX - Получение координаты X события`}),`
`,c.jsx(t.h1,{id:`getmouseclientx`,children:c.jsx(t.code,{children:`getMouseClientX`})}),`
`,c.jsx(t.p,{children:`Извлекает X-координату (по горизонтали) указателя (мыши или пальца) относительно видимой области окна браузера (viewport) из объекта события.`}),`
`,c.jsxs(t.p,{children:[`Функция обрабатывает как обычные события мыши (`,c.jsx(t.code,{children:`MouseEvent`}),`), так и события касания (`,c.jsx(t.code,{children:`TouchEvent`}),`), отдавая приоритет свойству `,c.jsx(t.code,{children:`clientX`}),`. Если `,c.jsx(t.code,{children:`clientX`}),` не найден в самом событии, проверяется первое касание в `,c.jsx(t.code,{children:`targetTouches`}),`, `,c.jsx(t.code,{children:`touches`}),` и `,c.jsx(t.code,{children:`changedTouches`}),`, именно в таком порядке. Резервный `,c.jsx(t.code,{children:`changedTouches`}),` поддерживает `,c.jsx(t.code,{children:`touchend`}),`, когда активных касаний уже нет. Пропущенное или null-событие возвращает `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: MouseEvent | TouchEvent | null`}),` — Объект события (`,c.jsx(t.code,{children:`mousemove`}),`, `,c.jsx(t.code,{children:`touchmove`}),`, `,c.jsx(t.code,{children:`click`}),` и т.д.).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`number`}),` — X координата курсора/касания. В случае её отсутствия возвращается `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getMouseClientX } from '@dxtmisha/functional-basic'

document.addEventListener('click', (event) => {
  const x = getMouseClientX(event)
  console.log(\`Пользователь кликнул на расстоянии \${x}px от левого края окна\`)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};