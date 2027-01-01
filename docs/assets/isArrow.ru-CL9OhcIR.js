import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/События и ввод/isArrow - Проверка нажатия клавиш со стрелками`}),`
`,c.jsx(n.h1,{id:`isarrow`,children:c.jsx(n.code,{children:`isArrow`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, является ли нажатая клавиша или строка имени клавиши одной из клавиш направления со стрелками (`,c.jsx(n.code,{children:`ArrowUp`}),`, `,c.jsx(n.code,{children:`ArrowDown`}),`, `,c.jsx(n.code,{children:`ArrowLeft`}),` или `,c.jsx(n.code,{children:`ArrowRight`}),`). Функция полезна при реализации 1D/2D-навигации с клавиатуры с поддержкой доступности (a11y), защитой IME-ввода и совместимостью со старыми браузерами.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: KeyboardEvent | Event | string | null`}),` — объект события клавиатуры или строка имени клавиши.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если клавиша соответствует одной из стрелок (и для объекта события не активна IME-композиция), иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Поддерживаемые значения и свойства события:`}),`
Функция проверяет следующие значения для максимальной совместимости:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Строка / `,c.jsx(n.code,{children:`event.key`}),` / `,c.jsx(n.code,{children:`event.code`}),`: `,c.jsx(n.code,{children:`'ArrowUp'`}),`, `,c.jsx(n.code,{children:`'ArrowDown'`}),`, `,c.jsx(n.code,{children:`'ArrowLeft'`}),`, `,c.jsx(n.code,{children:`'ArrowRight'`})]}),`
`,c.jsxs(n.li,{children:[`Устаревший `,c.jsx(n.code,{children:`event.keyCode`}),`: `,c.jsx(n.code,{children:`37`}),` (влево), `,c.jsx(n.code,{children:`38`}),` (вверх), `,c.jsx(n.code,{children:`39`}),` (вправо), `,c.jsx(n.code,{children:`40`}),` (вниз)`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isArrow } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isArrow(event)) {
    event.preventDefault()
    // Выполнить направленную навигацию
  }
}

// Либо проверить строку направления напрямую
isArrow('ArrowRight') // true
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};