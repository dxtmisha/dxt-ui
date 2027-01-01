import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Поиск и RegExp/addTagHighlightMatch - Подсветка совпадений в строке`}),`
`,l.jsx(t.h1,{id:`addtaghighlightmatch`,children:l.jsx(t.code,{children:`addTagHighlightMatch`})}),`
`,l.jsxs(t.p,{children:[`Утилита для выделения совпадений в строке путём оборачивания их в HTML-тег `,l.jsx(t.code,{children:`<span>`}),` с заданным классом. Использует `,l.jsx(t.code,{children:`getSeparatingSearchExp`}),` для поддержки поиска по нескольким словам (через пробел).`]}),`
`,l.jsxs(t.p,{children:[`Для HTML-вывода внешнего текста передавайте `,l.jsx(t.code,{children:`shouldEscape: true`}),`: экранируется текст, собственные `,l.jsx(t.code,{children:`span`}),` подсветки сохраняются. Режим по умолчанию `,l.jsx(t.code,{children:`shouldEscape: false`}),` предназначен для доверенного содержимого. `,l.jsx(t.code,{children:`value`}),` преобразуется в строку; `,l.jsx(t.code,{children:`search`}),`, отличный от строки или `,l.jsx(t.code,{children:`RegExp`}),`, отключает выделение. В `,l.jsx(t.code,{children:`SearchListData`}),` безопасный режим включён явно.`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`value?: unknown`}),` — Исходное значение для обработки.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`search?: unknown`}),` — Строка поиска (одно или несколько слов через пробел) или регулярное выражение.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`options: AddTagHighlightMatchOptions = {}`}),` — Объект опций:`,`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`className?: string`}),` — CSS-класс, который будет добавлен к тегу `,l.jsx(t.code,{children:`<span>`}),` (по умолчанию `,l.jsx(t.code,{children:`'sys-highlight-match'`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`shouldEscape?: boolean`}),` — Нужно ли экранировать строку перед добавлением подсветки (по умолчанию `,l.jsx(t.code,{children:`false`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`shouldRemoveTag?: boolean`}),` — Нужно ли удалять существующие HTML-теги из строки (по умолчанию `,l.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`string`}),` — Строка с добавленными HTML-тегами для подсветки.`]}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};