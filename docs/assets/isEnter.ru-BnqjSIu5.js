import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/События и ввод/isEnter - Проверка нажатия Enter или Space`}),`
`,c.jsx(n.h1,{id:`isenter`,children:c.jsx(n.code,{children:`isEnter`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, является ли нажатая клавиша `,c.jsx(n.code,{children:`Enter`}),` или `,c.jsx(n.code,{children:`Space`}),` (клавиша действия WAI-ARIA) вне полей ввода текста. Функция используется для клавиатурной активации интерактивных элементов (кнопок, ссылок, карточек).`]}),`
`,c.jsxs(n.p,{children:[`Если фокус находится внутри поля ввода (`,c.jsx(n.code,{children:`input`}),`, `,c.jsx(n.code,{children:`textarea`}),`, `,c.jsx(n.code,{children:`select`}),`, `,c.jsx(n.code,{children:`contenteditable`}),`), функция возвращает `,c.jsx(n.code,{children:`false`}),`, чтобы не блокировать ввод текста и пробелов, если это поведение явно не переопределено параметром `,c.jsx(n.code,{children:`isInputElement`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: KeyboardEvent | Event | null`}),` — объект события клавиатуры.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isInputElement?: boolean`}),` — принудительный флаг: `,c.jsx(n.code,{children:`true`}),` — считать элемент полем ввода (вернёт `,c.jsx(n.code,{children:`false`}),`), `,c.jsx(n.code,{children:`false`}),` — разрешить обработку даже внутри полей ввода. Если не передан, определяется автоматически через `,c.jsx(n.code,{children:`isInput(event.target)`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если нажат `,c.jsx(n.code,{children:`Enter`}),` или `,c.jsx(n.code,{children:`Space`}),` вне поля ввода (или при явном разрешении), иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Поддерживаемые свойства события:`}),`
Функция проверяет следующие свойства события:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key`}),`: `,c.jsx(n.code,{children:`'Enter'`}),`, `,c.jsx(n.code,{children:`' '`}),`, `,c.jsx(n.code,{children:`'Spacebar'`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code`}),`: `,c.jsx(n.code,{children:`'Enter'`}),`, `,c.jsx(n.code,{children:`'NumpadEnter'`}),`, `,c.jsx(n.code,{children:`'Space'`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keyCode`}),`: `,c.jsx(n.code,{children:`13`}),`, `,c.jsx(n.code,{children:`32`})]}),`
`,c.jsxs(n.li,{children:[`Защита от IME: если `,c.jsx(n.code,{children:`event.isComposing === true`}),`, функция всегда возвращает `,c.jsx(n.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { isEnter } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isEnter(event)) {
    console.log('Нажат Enter или Space')
    // Выполнить действие
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};