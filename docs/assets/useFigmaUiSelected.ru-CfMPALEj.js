import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/figma-ref/Composables/useFigmaUiSelected - Управление выбранными фреймами в UI`}),`
`,c.jsx(t.h1,{id:`usefigmauiselected`,children:c.jsx(t.code,{children:`useFigmaUiSelected`})}),`
`,c.jsx(t.p,{children:`Composable для управления и наблюдения за списком идентификаторов фреймов, выбранных пользователем в интерфейсе плагина. Предоставляет инструменты для проверки состояния выбора и переключения выделения.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selected: ComputedRef<string[]>`}),` — вычисляемая ссылка на список ID выбранных фреймов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: ComputedRef<boolean>`}),` — реактивный флаг, указывающий на процесс получения списка выбранных фреймов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSelected(id: string): ComputedRef<boolean>`}),` — вспомогательная функция, возвращающая вычисляемое логическое значение (выбран ли фрейм).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toggleSelected(id: string, selected: boolean): void`}),` — функция для добавления или удаления фрейма из списка выбора.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useFigmaUiSelected } from '@dxtmisha/figma-ref'

const { selected, isSelected, toggleSelected } = useFigmaUiSelected()

// Проверка, выбран ли фрейм
const active = isSelected('1:123')

// Переключение состояния выбора
toggleSelected('1:123', !active.value)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};