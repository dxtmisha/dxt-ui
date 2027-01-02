import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/figma-ref/Composables/useFigmaStorage - Управление хранилищем документа`}),`
`,c.jsx(t.h1,{id:`usefigmastorage`,children:c.jsx(t.code,{children:`useFigmaStorage`})}),`
`,c.jsxs(t.p,{children:[`Реактивная обертка для общего хранилища Figma (PluginData). Она синхронизирует Vue `,c.jsx(t.code,{children:`shallowRef`}),` с данными, хранящимися внутри документа Figma (глобально или на конкретном узле), обеспечивая общий доступ к данным для всех пользователей файла.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — название ключа в хранилище плагина.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`defaultValue?: T`}),` — значение по умолчанию, если в хранилище ничего не найдено.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — (Опционально) идентификатор (ID) узла, к которому привязано хранилище. Если не указан, используется корень документа.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: Ref<T | undefined>`}),` — реактивная ссылка на сохраненное значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loading: Ref<boolean>`}),` — реактивный флаг, указывающий на процесс первичного получения данных.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useFigmaStorage } from '@dxtmisha/figma-ref'

// Доступ к хранилищу на уровне документа
const { item: projectConfig, loading } = useFigmaStorage('project-config', { version: '1.0' })

// Изменения автоматически сохраняются в PluginData Figma
projectConfig.value.version = '1.1'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};