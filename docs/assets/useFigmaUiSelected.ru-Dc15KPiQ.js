import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/figma-ref/Composables/useFigmaUiSelected - Управление выбранными фреймами в UI`}),`
`,c.jsx(r.h1,{id:`usefigmauiselected`,children:c.jsx(r.code,{children:`useFigmaUiSelected`})}),`
`,c.jsx(r.p,{children:`Composable для управления и наблюдения за списком идентификаторов фреймов, выбранных пользователем в интерфейсе плагина. Предоставляет инструменты для проверки состояния выбора и переключения выделения.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Возвращает:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`selected: ComputedRef<string[]>`}),` — вычисляемая ссылка на список ID выбранных фреймов.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`loading: ComputedRef<boolean>`}),` — реактивный флаг, указывающий на процесс получения списка выбранных фреймов.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`isSelected(id: string): ComputedRef<boolean>`}),` — вспомогательная функция, возвращающая вычисляемое логическое значение (выбран ли фрейм).`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`toggleSelected(id: string, selected: boolean): void`}),` — функция для добавления или удаления фрейма из списка выбора.`]}),`
`]}),`
`,c.jsx(r.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { useFigmaUiSelected } from '@dxtmisha/figma-ref'

const { selected, isSelected, toggleSelected } = useFigmaUiSelected()

// Проверка, выбран ли фрейм
const active = isSelected('1:123')

// Переключение состояния выбора
toggleSelected('1:123', !active.value)
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};