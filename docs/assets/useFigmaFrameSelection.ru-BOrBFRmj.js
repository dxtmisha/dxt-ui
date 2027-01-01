import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/figma-ref/Composables/useFigmaFrameSelection - Наблюдение за выделением фреймов (полная инфо)`}),`
`,c.jsx(t.h1,{id:`usefigmaframeselection`,children:c.jsx(t.code,{children:`useFigmaFrameSelection`})}),`
`,c.jsxs(t.p,{children:[`Composable для получения и наблюдения за подробным списком фреймов, выделенных в данный момент в Figma. В отличие от `,c.jsx(t.code,{children:`useFigmaUiSelected`}),` (который управляет только ID в интерфейсе), этот composable предоставляет полную информацию о выделении, включая имена и скриншоты, подписываясь на события `,c.jsx(t.code,{children:`selectionchange`}),` в Figma.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selection: ComputedRef<UiFigmaFramesList>`}),` — вычисляемая ссылка на список выделенных фреймов (имена, ID и скриншоты).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setSelection(id: string): void`}),` — метод для программной смены выделения в Figma на конкретный элемент.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: ComputedRef<boolean>`}),` — реактивный флаг, указывающий на процесс получения данных о выделении.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useFigmaFrameSelection } from '@dxtmisha/figma-ref'

const { selection, setSelection, loading } = useFigmaFrameSelection()

// 'selection' обновляется каждый раз, когда пользователь меняет выделение в Figma
// 'setSelection' можно использовать для программного изменения выделения:
setSelection('12:34')
`})}),`
`,c.jsx(t.h2,{id:`типы-данных`,children:`Типы данных`}),`
`,c.jsx(t.h4,{id:`uifigmaframesitem`,children:c.jsx(t.code,{children:`UiFigmaFramesItem`})}),`
`,c.jsx(t.p,{children:`Представляет упрощенный элемент фрейма для пользовательского интерфейса.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — Название фрейма.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: string`}),` — Уникальный идентификатор элемента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`image: Uint8Array | string`}),` — Изображение фрейма (опционально).`]}),`
`]}),`
`,c.jsx(t.h4,{id:`uifigmaframeslist`,children:c.jsx(t.code,{children:`UiFigmaFramesList`})}),`
`,c.jsxs(t.p,{children:[`Список объектов типа `,c.jsx(t.code,{children:`UiFigmaFramesItem`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};