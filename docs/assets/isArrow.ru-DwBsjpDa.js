import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/События и ввод/isArrow - Проверка нажатия клавиш со стрелками`}),`
`,c.jsx(t.h1,{id:`isarrow`,children:c.jsx(t.code,{children:`isArrow`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, является ли нажатая клавиша или строка имени клавиши одной из клавиш направления со стрелками (`,c.jsx(t.code,{children:`ArrowUp`}),`, `,c.jsx(t.code,{children:`ArrowDown`}),`, `,c.jsx(t.code,{children:`ArrowLeft`}),` или `,c.jsx(t.code,{children:`ArrowRight`}),`). Функция полезна при реализации 1D/2D-навигации с клавиатуры с поддержкой доступности (a11y), защитой IME-ввода и совместимостью со старыми браузерами.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: KeyboardEvent | Event | string | null`}),` — объект события клавиатуры или строка имени клавиши.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если клавиша соответствует одной из стрелок (и для объекта события не активна IME-композиция), иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Поддерживаемые значения и свойства события:`}),`
Функция проверяет следующие значения для максимальной совместимости:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Строка / `,c.jsx(t.code,{children:`event.key`}),` / `,c.jsx(t.code,{children:`event.code`}),`: `,c.jsx(t.code,{children:`'ArrowUp'`}),`, `,c.jsx(t.code,{children:`'ArrowDown'`}),`, `,c.jsx(t.code,{children:`'ArrowLeft'`}),`, `,c.jsx(t.code,{children:`'ArrowRight'`})]}),`
`,c.jsxs(t.li,{children:[`Устаревший `,c.jsx(t.code,{children:`event.keyCode`}),`: `,c.jsx(t.code,{children:`37`}),` (влево), `,c.jsx(t.code,{children:`38`}),` (вверх), `,c.jsx(t.code,{children:`39`}),` (вправо), `,c.jsx(t.code,{children:`40`}),` (вниз)`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isArrow } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isArrow(event)) {
    event.preventDefault()
    // Выполнить направленную навигацию
  }
}

// Либо проверить строку направления напрямую
isArrow('ArrowRight') // true
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};