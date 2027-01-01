import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/initScrollbarOffset - Инициализация отступа скроллбара`}),`
`,c.jsx(r.h1,{id:`initscrollbaroffset`,children:c.jsx(r.code,{children:`initScrollbarOffset`})}),`
`,c.jsxs(r.p,{children:[`Измеряет ширину полосы прокрутки через `,c.jsx(r.code,{children:`ScrollbarWidth.get()`}),` и записывает значение в пикселях в CSS-переменную `,c.jsx(r.code,{children:`--sys-scrollbar-offset`}),` на `,c.jsx(r.code,{children:`document.body`}),`.`]}),`
`,c.jsx(r.p,{children:`Значение можно использовать для компенсации места, занятого скроллбаром, при блокировке прокрутки страницы для оверлея.`}),`
`,c.jsxs(r.p,{children:[`Вне DOM-среды или при отсутствии `,c.jsx(r.code,{children:`document.body`}),` функция завершается без измерения и записи. Появления body она не ожидает. Нулевая ширина даёт `,c.jsx(r.code,{children:`0px`}),`, дробные значения сохраняются. Ошибка измерения отклоняет возвращённый промис.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Параметры:`}),`
Функция не принимает аргументов.`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`Promise<void>`}),` — Завершается после записи CSS-переменной либо раннего выхода без DOM/body. Значение не возвращается.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { initScrollbarOffset } from '@dxtmisha/functional-basic'

// Инициализация при загрузке приложения
await initScrollbarOffset()

// Теперь в CSS доступен размер скроллбара
// body[data-scroll-locked] { padding-right: var(--sys-scrollbar-offset, 0px); }
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};