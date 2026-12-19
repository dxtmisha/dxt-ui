import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/ScrollbarWidth - Ширина скроллбара`}),`
`,c.jsx(n.h1,{id:`класс-scrollbarwidth`,children:`Класс ScrollbarWidth`}),`
`,c.jsxs(n.p,{children:[`Статический класс для асинхронного определения ширины полосы прокрутки браузера. Результат кэшируется в `,c.jsx(n.code,{children:`DataStorage`}),` и пересчитывается только один раз за сессию.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование`}),` — ширина измеряется только один раз, затем берётся из кэша.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Асинхронное измерение`}),` — считывает размеры временного элемента в `,c.jsx(n.code,{children:`requestAnimationFrame`}),` перед отрисовкой кадра; затем удаляет элемент.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Определение оверлейного скролла`}),` — `,c.jsx(n.code,{children:`is()`}),` проверяет, является ли скролл «наложенным» (ширина ≤ 8px), характерно для macOS и мобильных устройств.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Класс является `,c.jsx(n.strong,{children:`статическим`}),`. Методы можно вызывать напрямую без создания экземпляра объекта.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Особенности:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование`}),` — данные сохраняются в `,c.jsx(n.code,{children:`DataStorage`}),` и не пересчитываются при повторных вызовах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Персистентность`}),` — значение сохраняется между перезагрузками страницы (session storage).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { ScrollbarWidth } from '@dxtmisha/functional-basic'

// Вызов статического метода
const width = await ScrollbarWidth.get()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` если скролл оверлейный (ширина ≤ 8px, macOS / мобильные).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): Promise<number>`}),` — ширина скролла в пикселях. При первом вызове измеряет через временный DOM-элемент.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCalculate(): boolean`}),` — возвращает флаг, указывающий, идёт ли в данный момент расчёт ширины.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStorage(): DataStorage<number>`}),` — возвращает экземпляр `,c.jsx(n.code,{children:`DataStorage`}),` для хранения ширины скролла.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Одновременные вызовы `,c.jsx(n.code,{children:`get()`}),` и `,c.jsx(n.code,{children:`is()`}),` используют одно измерение. Вызывайте их после появления `,c.jsx(n.code,{children:`document.body`}),`. Без DOM `,c.jsx(n.code,{children:`get()`}),` возвращает `,c.jsx(n.code,{children:`0`}),`, а `,c.jsx(n.code,{children:`is()`}),` — `,c.jsx(n.code,{children:`true`}),`, не обращаясь к хранилищу. `,c.jsx(n.code,{children:`is()`}),` использует порог `,c.jsx(n.code,{children:`width <= 8`}),` и исключает значение `,c.jsx(n.code,{children:`-1`}),`; это эвристика, а не проверка операционной системы.`]}),`
`,c.jsxs(n.p,{children:[`Удаление кеша через `,c.jsx(n.code,{children:`getStorage().remove()`}),` позволяет выполнить новое измерение при следующем обращении. JSDOM не рассчитывает реальные размеры полос прокрутки: для проверки значений в пикселях нужен браузер с layout.`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { ScrollbarWidth } from '@dxtmisha/functional-basic'

const width = await ScrollbarWidth.get()
console.log(width) // 17 (Windows), 0 (macOS)

if (await ScrollbarWidth.is()) {
  // Overlay scroll — компенсация не нужна
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};