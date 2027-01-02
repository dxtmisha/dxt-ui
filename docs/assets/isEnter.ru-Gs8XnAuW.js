import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/События и ввод/isEnter - Проверка нажатия Enter или Space`}),`
`,c.jsx(t.h1,{id:`isenter`,children:c.jsx(t.code,{children:`isEnter`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, является ли нажатая клавиша `,c.jsx(t.code,{children:`Enter`}),` или `,c.jsx(t.code,{children:`Space`}),` (клавиша действия WAI-ARIA) вне полей ввода текста. Функция используется для клавиатурной активации интерактивных элементов (кнопок, ссылок, карточек).`]}),`
`,c.jsxs(t.p,{children:[`Если фокус находится внутри поля ввода (`,c.jsx(t.code,{children:`input`}),`, `,c.jsx(t.code,{children:`textarea`}),`, `,c.jsx(t.code,{children:`select`}),`, `,c.jsx(t.code,{children:`contenteditable`}),`), функция возвращает `,c.jsx(t.code,{children:`false`}),`, чтобы не блокировать ввод текста и пробелов, если это поведение явно не переопределено параметром `,c.jsx(t.code,{children:`isInputElement`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: KeyboardEvent | Event | null`}),` — объект события клавиатуры.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isInputElement?: boolean`}),` — принудительный флаг: `,c.jsx(t.code,{children:`true`}),` — считать элемент полем ввода (вернёт `,c.jsx(t.code,{children:`false`}),`), `,c.jsx(t.code,{children:`false`}),` — разрешить обработку даже внутри полей ввода. Если не передан, определяется автоматически через `,c.jsx(t.code,{children:`isInput(event.target)`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если нажат `,c.jsx(t.code,{children:`Enter`}),` или `,c.jsx(t.code,{children:`Space`}),` вне поля ввода (или при явном разрешении), иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Поддерживаемые свойства события:`}),`
Функция проверяет следующие свойства события:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key`}),`: `,c.jsx(t.code,{children:`'Enter'`}),`, `,c.jsx(t.code,{children:`' '`}),`, `,c.jsx(t.code,{children:`'Spacebar'`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code`}),`: `,c.jsx(t.code,{children:`'Enter'`}),`, `,c.jsx(t.code,{children:`'NumpadEnter'`}),`, `,c.jsx(t.code,{children:`'Space'`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`keyCode`}),`: `,c.jsx(t.code,{children:`13`}),`, `,c.jsx(t.code,{children:`32`})]}),`
`,c.jsxs(t.li,{children:[`Защита от IME: если `,c.jsx(t.code,{children:`event.isComposing === true`}),`, функция всегда возвращает `,c.jsx(t.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { isEnter } from '@dxtmisha/functional-basic'

const onKeyDown = (event: KeyboardEvent) => {
  if (isEnter(event)) {
    console.log('Нажат Enter или Space')
    // Выполнить действие
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};