import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ScrollbarWidth - Ширина скроллбара`}),`
`,c.jsx(t.h1,{id:`класс-scrollbarwidth`,children:`Класс ScrollbarWidth`}),`
`,c.jsxs(t.p,{children:[`Статический класс для асинхронного определения ширины полосы прокрутки браузера. Результат кэшируется в `,c.jsx(t.code,{children:`DataStorage`}),` и пересчитывается только один раз за сессию.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование`}),` — ширина измеряется только один раз, затем берётся из кэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Асинхронное измерение`}),` — считывает размеры временного элемента в `,c.jsx(t.code,{children:`requestAnimationFrame`}),` перед отрисовкой кадра; затем удаляет элемент.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Определение оверлейного скролла`}),` — `,c.jsx(t.code,{children:`is()`}),` проверяет, является ли скролл «наложенным» (ширина ≤ 8px), характерно для macOS и мобильных устройств.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Класс является `,c.jsx(t.strong,{children:`статическим`}),`. Методы можно вызывать напрямую без создания экземпляра объекта.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Особенности:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование`}),` — данные сохраняются в `,c.jsx(t.code,{children:`DataStorage`}),` и не пересчитываются при повторных вызовах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Персистентность`}),` — значение сохраняется между перезагрузками страницы (session storage).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ScrollbarWidth } from '@dxtmisha/functional-basic'

// Вызов статического метода
const width = await ScrollbarWidth.get()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` если скролл оверлейный (ширина ≤ 8px, macOS / мобильные).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): Promise<number>`}),` — ширина скролла в пикселях. При первом вызове измеряет через временный DOM-элемент.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCalculate(): boolean`}),` — возвращает флаг, указывающий, идёт ли в данный момент расчёт ширины.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStorage(): DataStorage<number>`}),` — возвращает экземпляр `,c.jsx(t.code,{children:`DataStorage`}),` для хранения ширины скролла.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Одновременные вызовы `,c.jsx(t.code,{children:`get()`}),` и `,c.jsx(t.code,{children:`is()`}),` используют одно измерение. Вызывайте их после появления `,c.jsx(t.code,{children:`document.body`}),`. Без DOM `,c.jsx(t.code,{children:`get()`}),` возвращает `,c.jsx(t.code,{children:`0`}),`, а `,c.jsx(t.code,{children:`is()`}),` — `,c.jsx(t.code,{children:`true`}),`, не обращаясь к хранилищу. `,c.jsx(t.code,{children:`is()`}),` использует порог `,c.jsx(t.code,{children:`width <= 8`}),` и исключает значение `,c.jsx(t.code,{children:`-1`}),`; это эвристика, а не проверка операционной системы.`]}),`
`,c.jsxs(t.p,{children:[`Удаление кеша через `,c.jsx(t.code,{children:`getStorage().remove()`}),` позволяет выполнить новое измерение при следующем обращении. JSDOM не рассчитывает реальные размеры полос прокрутки: для проверки значений в пикселях нужен браузер с layout.`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ScrollbarWidth } from '@dxtmisha/functional-basic'

const width = await ScrollbarWidth.get()
console.log(width) // 17 (Windows), 0 (macOS)

if (await ScrollbarWidth.is()) {
  // Overlay scroll — компенсация не нужна
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};