import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/События и ввод/getKey - Получение кода нажатой клавиши`}),`
`,c.jsx(t.h1,{id:`getkey`,children:c.jsx(t.code,{children:`getKey`})}),`
`,c.jsxs(t.p,{children:[`Возвращает код или имя клавиши, которая была нажата, на основе объекта `,c.jsx(t.code,{children:`KeyboardEvent`}),`. Эта утилита стандартизирует способ извлечения ключа, безопасно пытаясь получить значения свойств в следующем порядке приоритета: `,c.jsx(t.code,{children:`event.key`}),` → `,c.jsx(t.code,{children:`event.code`}),` → строковое значение `,c.jsx(t.code,{children:`event.keyCode`}),`. Если ничего не найдено, возвращает `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:`Nullish-значения игнорируются. Пустая строка key или code сохраняется без перехода к следующему свойству.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: KeyboardEvent | null`}),` — Событие клавиатуры (возникающее при `,c.jsx(t.code,{children:`keydown`}),`, `,c.jsx(t.code,{children:`keyup`}),` или `,c.jsx(t.code,{children:`keypress`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`string | number | undefined`}),` — Название или код нажатой клавиши (например, `,c.jsx(t.code,{children:`'Enter'`}),`, `,c.jsx(t.code,{children:`'Escape'`}),`, `,c.jsx(t.code,{children:`'A'`}),`), либо `,c.jsx(t.code,{children:`undefined`}),`, если значение недоступно.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getKey } from '@dxtmisha/functional-basic'

document.addEventListener('keydown', (event) => {
  const keyName = getKey(event)
  
  if (keyName === 'Escape') {
    console.log('Пользователь нажал Escape! Закрываем меню.')
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};