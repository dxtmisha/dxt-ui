import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/События и ввод/isMetaKey - Проверка нажатия клавиш-модификаторов`}),`
`,c.jsx(t.h1,{id:`ismetakey`,children:c.jsx(t.code,{children:`isMetaKey`})}),`
`,c.jsx(t.p,{children:`Проверяет, содержит ли событие клавиатуры активные клавиши-модификаторы (Command/Meta, Alt/Option, Control). Полезно для фильтрации ввода, когда нужно игнорировать комбинации клавиш (например, CMD+C, CTRL+V, ALT+TAB).`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: KeyboardEvent | MouseEvent | Event | null`}),` — объект события клавиатуры или мыши.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если нажата любая из клавиш `,c.jsx(t.code,{children:`metaKey`}),`, `,c.jsx(t.code,{children:`altKey`}),` или `,c.jsx(t.code,{children:`ctrlKey`}),`, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Поддерживаемые свойства события:`}),`
Функция проверяет следующие свойства:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`metaKey`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`altKey`})}),`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`ctrlKey`})}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isMetaKey } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isMetaKey(event)) {
    // Игнорировать комбинации клавиш-модификаторов
    return
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};