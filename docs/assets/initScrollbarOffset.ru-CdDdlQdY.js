import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/initScrollbarOffset - Инициализация отступа скроллбара`}),`
`,c.jsx(n.h1,{id:`initscrollbaroffset`,children:c.jsx(n.code,{children:`initScrollbarOffset`})}),`
`,c.jsxs(n.p,{children:[`Измеряет ширину полосы прокрутки через `,c.jsx(n.code,{children:`ScrollbarWidth.get()`}),` и записывает значение в пикселях в CSS-переменную `,c.jsx(n.code,{children:`--sys-scrollbar-offset`}),` на `,c.jsx(n.code,{children:`document.body`}),`.`]}),`
`,c.jsx(n.p,{children:`Значение можно использовать для компенсации места, занятого скроллбаром, при блокировке прокрутки страницы для оверлея.`}),`
`,c.jsxs(n.p,{children:[`Вне DOM-среды или при отсутствии `,c.jsx(n.code,{children:`document.body`}),` функция завершается без измерения и записи. Появления body она не ожидает. Нулевая ширина даёт `,c.jsx(n.code,{children:`0px`}),`, дробные значения сохраняются. Ошибка измерения отклоняет возвращённый промис.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),`
Функция не принимает аргументов.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`Promise<void>`}),` — Завершается после записи CSS-переменной либо раннего выхода без DOM/body. Значение не возвращается.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { initScrollbarOffset } from '@dxtmisha/functional-basic'

// Инициализация при загрузке приложения
await initScrollbarOffset()

// Теперь в CSS доступен размер скроллбара
// body[data-scroll-locked] { padding-right: var(--sys-scrollbar-offset, 0px); }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};