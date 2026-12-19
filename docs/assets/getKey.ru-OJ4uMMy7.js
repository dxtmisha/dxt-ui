import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/События и ввод/getKey - Получение кода нажатой клавиши`}),`
`,c.jsx(n.h1,{id:`getkey`,children:c.jsx(n.code,{children:`getKey`})}),`
`,c.jsxs(n.p,{children:[`Возвращает код или имя клавиши, которая была нажата, на основе объекта `,c.jsx(n.code,{children:`KeyboardEvent`}),`. Эта утилита стандартизирует способ извлечения ключа, безопасно пытаясь получить значения свойств в следующем порядке приоритета: `,c.jsx(n.code,{children:`event.key`}),` → `,c.jsx(n.code,{children:`event.code`}),` → строковое значение `,c.jsx(n.code,{children:`event.keyCode`}),`. Если ничего не найдено, возвращает `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:`Nullish-значения игнорируются. Пустая строка key или code сохраняется без перехода к следующему свойству.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: KeyboardEvent | null`}),` — Событие клавиатуры (возникающее при `,c.jsx(n.code,{children:`keydown`}),`, `,c.jsx(n.code,{children:`keyup`}),` или `,c.jsx(n.code,{children:`keypress`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`string | number | undefined`}),` — Название или код нажатой клавиши (например, `,c.jsx(n.code,{children:`'Enter'`}),`, `,c.jsx(n.code,{children:`'Escape'`}),`, `,c.jsx(n.code,{children:`'A'`}),`), либо `,c.jsx(n.code,{children:`undefined`}),`, если значение недоступно.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getKey } from '@dxtmisha/functional-basic'

document.addEventListener('keydown', (event) => {
  const keyName = getKey(event)
  
  if (keyName === 'Escape') {
    console.log('Пользователь нажал Escape! Закрываем меню.')
  }
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};