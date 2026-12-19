import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/События и ввод/getMouseClientY - Получение координаты Y события`}),`
`,c.jsx(n.h1,{id:`getmouseclienty`,children:c.jsx(n.code,{children:`getMouseClientY`})}),`
`,c.jsx(n.p,{children:`Извлекает Y-координату (по вертикали) указателя (мыши или пальца) относительно видимой области окна браузера (viewport) из объекта события.`}),`
`,c.jsxs(n.p,{children:[`Функция обрабатывает как обычные события мыши (`,c.jsx(n.code,{children:`MouseEvent`}),`), так и события касания (`,c.jsx(n.code,{children:`TouchEvent`}),`), отдавая приоритет свойству `,c.jsx(n.code,{children:`clientY`}),`. Если `,c.jsx(n.code,{children:`clientY`}),` не найден в самом событии, проверяется первое касание последовательно в `,c.jsx(n.code,{children:`targetTouches`}),`, `,c.jsx(n.code,{children:`touches`}),` и `,c.jsx(n.code,{children:`changedTouches`}),`. Последний вариант также поддерживает `,c.jsx(n.code,{children:`touchend`}),`, когда списки активных касаний пусты.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: MouseEvent | TouchEvent | null`}),` — Объект события (`,c.jsx(n.code,{children:`mousemove`}),`, `,c.jsx(n.code,{children:`touchmove`}),`, `,c.jsx(n.code,{children:`click`}),` и т.д.).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`number`}),` — Y координата курсора/касания. В случае её отсутствия возвращается `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getMouseClientY } from '@dxtmisha/functional-basic'

document.addEventListener('click', (event) => {
  const y = getMouseClientY(event)
  console.log(\`Пользователь кликнул на расстоянии \${y}px от верхнего края окна\`)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};