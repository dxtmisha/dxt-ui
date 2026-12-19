import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/figma-ref/Composables/useFigmaUiSelected - Управление выбранными фреймами в UI`}),`
`,c.jsx(n.h1,{id:`usefigmauiselected`,children:c.jsx(n.code,{children:`useFigmaUiSelected`})}),`
`,c.jsx(n.p,{children:`Composable для управления и наблюдения за списком идентификаторов фреймов, выбранных пользователем в интерфейсе плагина. Предоставляет инструменты для проверки состояния выбора и переключения выделения.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Возвращает:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected: ComputedRef<string[]>`}),` — вычисляемая ссылка на список ID выбранных фреймов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loading: ComputedRef<boolean>`}),` — реактивный флаг, указывающий на процесс получения списка выбранных фреймов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSelected(id: string): ComputedRef<boolean>`}),` — вспомогательная функция, возвращающая вычисляемое логическое значение (выбран ли фрейм).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toggleSelected(id: string, selected: boolean): void`}),` — функция для добавления или удаления фрейма из списка выбора.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useFigmaUiSelected } from '@dxtmisha/figma-ref'

const { selected, isSelected, toggleSelected } = useFigmaUiSelected()

// Проверка, выбран ли фрейм
const active = isSelected('1:123')

// Переключение состояния выбора
toggleSelected('1:123', !active.value)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};