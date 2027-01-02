import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/initScrollbarOffset - Инициализация отступа скроллбара`}),`
`,c.jsx(t.h1,{id:`initscrollbaroffset`,children:c.jsx(t.code,{children:`initScrollbarOffset`})}),`
`,c.jsxs(t.p,{children:[`Измеряет ширину полосы прокрутки через `,c.jsx(t.code,{children:`ScrollbarWidth.get()`}),` и записывает значение в пикселях в CSS-переменную `,c.jsx(t.code,{children:`--sys-scrollbar-offset`}),` на `,c.jsx(t.code,{children:`document.body`}),`.`]}),`
`,c.jsx(t.p,{children:`Значение можно использовать для компенсации места, занятого скроллбаром, при блокировке прокрутки страницы для оверлея.`}),`
`,c.jsxs(t.p,{children:[`Вне DOM-среды или при отсутствии `,c.jsx(t.code,{children:`document.body`}),` функция завершается без измерения и записи. Появления body она не ожидает. Нулевая ширина даёт `,c.jsx(t.code,{children:`0px`}),`, дробные значения сохраняются. Ошибка измерения отклоняет возвращённый промис.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),`
Функция не принимает аргументов.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`Promise<void>`}),` — Завершается после записи CSS-переменной либо раннего выхода без DOM/body. Значение не возвращается.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { initScrollbarOffset } from '@dxtmisha/functional-basic'

// Инициализация при загрузке приложения
await initScrollbarOffset()

// Теперь в CSS доступен размер скроллбара
// body[data-scroll-locked] { padding-right: var(--sys-scrollbar-offset, 0px); }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};