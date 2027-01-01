import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/События и ввод/isMetaKey - Проверка нажатия клавиш-модификаторов`}),`
`,c.jsx(n.h1,{id:`ismetakey`,children:c.jsx(n.code,{children:`isMetaKey`})}),`
`,c.jsx(n.p,{children:`Проверяет, содержит ли событие клавиатуры активные клавиши-модификаторы (Command/Meta, Alt/Option, Control). Полезно для фильтрации ввода, когда нужно игнорировать комбинации клавиш (например, CMD+C, CTRL+V, ALT+TAB).`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: KeyboardEvent | MouseEvent | Event | null`}),` — объект события клавиатуры или мыши.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если нажата любая из клавиш `,c.jsx(n.code,{children:`metaKey`}),`, `,c.jsx(n.code,{children:`altKey`}),` или `,c.jsx(n.code,{children:`ctrlKey`}),`, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Поддерживаемые свойства события:`}),`
Функция проверяет следующие свойства:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`metaKey`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`altKey`})}),`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`ctrlKey`})}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isMetaKey } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isMetaKey(event)) {
    // Игнорировать комбинации клавиш-модификаторов
    return
  }
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};