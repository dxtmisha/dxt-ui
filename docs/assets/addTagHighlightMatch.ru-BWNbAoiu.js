import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/Поиск и RegExp/addTagHighlightMatch - Подсветка совпадений в строке`}),`
`,l.jsx(n.h1,{id:`addtaghighlightmatch`,children:l.jsx(n.code,{children:`addTagHighlightMatch`})}),`
`,l.jsxs(n.p,{children:[`Утилита для выделения совпадений в строке путём оборачивания их в HTML-тег `,l.jsx(n.code,{children:`<span>`}),` с заданным классом. Использует `,l.jsx(n.code,{children:`getSeparatingSearchExp`}),` для поддержки поиска по нескольким словам (через пробел).`]}),`
`,l.jsxs(n.p,{children:[`Для HTML-вывода внешнего текста передавайте `,l.jsx(n.code,{children:`shouldEscape: true`}),`: экранируется текст, собственные `,l.jsx(n.code,{children:`span`}),` подсветки сохраняются. Режим по умолчанию `,l.jsx(n.code,{children:`shouldEscape: false`}),` предназначен для доверенного содержимого. `,l.jsx(n.code,{children:`value`}),` преобразуется в строку; `,l.jsx(n.code,{children:`search`}),`, отличный от строки или `,l.jsx(n.code,{children:`RegExp`}),`, отключает выделение. В `,l.jsx(n.code,{children:`SearchListData`}),` безопасный режим включён явно.`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`value?: unknown`}),` — Исходное значение для обработки.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`search?: unknown`}),` — Строка поиска (одно или несколько слов через пробел) или регулярное выражение.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`options: AddTagHighlightMatchOptions = {}`}),` — Объект опций:`,`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`className?: string`}),` — CSS-класс, который будет добавлен к тегу `,l.jsx(n.code,{children:`<span>`}),` (по умолчанию `,l.jsx(n.code,{children:`'sys-highlight-match'`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`shouldEscape?: boolean`}),` — Нужно ли экранировать строку перед добавлением подсветки (по умолчанию `,l.jsx(n.code,{children:`false`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`shouldRemoveTag?: boolean`}),` — Нужно ли удалять существующие HTML-теги из строки (по умолчанию `,l.jsx(n.code,{children:`true`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`string`}),` — Строка с добавленными HTML-тегами для подсветки.`]}),`
`,l.jsx(i,{language:`typescript`,code:`
import { addTagHighlightMatch } from '@dxtmisha/functional-basic'

// Подсветка одного слова
addTagHighlightMatch('Hello world', 'hello')
// '<span class="sys-highlight-match">Hello</span> world'

// Подсветка нескольких слов (OR-логика)
addTagHighlightMatch('Apple and Banana', 'apple banana')
// '<span class="sys-highlight-match">Apple</span> and <span class="sys-highlight-match">Banana</span>'

// Кастомный класс
addTagHighlightMatch('Test', 'test', { className: 'text-red' })
// '<span class="text-red">Test</span>'

// Удаление тегов (поведение по умолчанию)
addTagHighlightMatch('<p>Hello <b>world</b></p>', 'world')
// 'Hello <span class="sys-highlight-match">world</span>'

// Сохранение существующих HTML-тегов
addTagHighlightMatch('<p>Hello <b>world</b></p>', 'world', { shouldRemoveTag: false })
// '<p>Hello <b><span class="sys-highlight-match">world</span></b></p>'

// С экранированием и сохранением HTML-тегов как текста
addTagHighlightMatch('<b>bold</b>', 'bold', { shouldEscape: true, shouldRemoveTag: false })
// '&lt;b&gt;<span class="sys-highlight-match">bold</span>&lt;/b&gt;'
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};