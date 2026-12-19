import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/figma-code/Composables/useFigmaStorage - Управление хранилищем`}),`
`,c.jsx(n.h1,{id:`usefigmastorage`,children:c.jsx(n.code,{children:`useFigmaStorage`})}),`
`,c.jsxs(n.p,{children:[`Composable для управления данными в `,c.jsx(n.code,{children:`PluginData`}),` Figma. Использует паттерн singleton, гарантируя, что несколько вызовов с одинаковым ключом и узлом вернут один и тот же экземпляр `,c.jsx(n.code,{children:`FigmaStorage`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — уникальное имя ключа для элемента хранилища.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item?: PluginDataMixin`}),` — (Опционально) узел Figma, в котором хранятся данные. По умолчанию — `,c.jsx(n.code,{children:`figma.root`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache?: number`}),` — (Опционально) время кэширования в секундах (TTL).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Возвращает:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`FigmaStorage<T>`}),` — экземпляр класса `,c.jsx(n.code,{children:`FigmaStorage`}),` для управления данными.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useFigmaStorage } from '@dxtmisha/figma-code'

// 1. Инициализация хранилища для настроек плагина
const settings = useFigmaStorage('settings')

// 2. Получение данных со значением по умолчанию
const theme = settings.get('dark')

// 3. Обновление данных
settings.set('light')
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};