import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesMakeFile - Файлы генерации деклараций типов`}),`
`,c.jsx(t.h1,{id:`класс-designtypesmakefile`,children:`Класс DesignTypesMakeFile`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignTypesMakeFile`}),` отвечает за `,c.jsx(t.strong,{children:`файловую часть генерации типов`}),`: сканирует временную и дистрибутивную директории, хранит кэшированные копии с MD5-заголовком и записывает результат.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new DesignTypesMakeFile(ai, dir?, dirDist?)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — AI-помощник генерации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — временная директория типов, по умолчанию из `,c.jsx(t.code,{children:`PropertiesConfig`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirDist: string`}),` — директория сборки, по умолчанию из `,c.jsx(t.code,{children:`PropertiesConfig`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`чтение`,children:`Чтение`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListByFilter(): DesignTypesList`}),` — файлы `,c.jsx(t.code,{children:`.d.ts`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListByFilterJs(): DesignTypesList`}),` — файлы `,c.jsx(t.code,{children:`.js`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListCache(): DesignTypesList`}),` — файлы `,c.jsx(t.code,{children:`.d.ts`}),` из директории кэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getListAi(files: DesignTypesList): DesignTypesList`}),` — файлы с очищенным содержимым из кэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readFile(path: string, directory?: string): string | undefined`}),` — читает один файл.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`запись`,children:`Запись`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toOneFile(list: DesignTypesList): string`}),` — объединяет файлы в одну строку с комментарием пути перед каждым.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`save(content: string): void`}),` — сохраняет сгенерированное содержимое.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`saveFile(item: DesignTypesItem, isProcessed?: boolean): void`}),` — кэширует один файл с MD5-заголовком.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`saveList(files: DesignTypesList): DesignTypesList`}),` — кэширует файлы и возвращает новые, изменённые и ещё не обработанные ИИ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesMakeFile } from '@dxtmisha/scripts'

const file = new DesignTypesMakeFile(ai)
const changed = file.saveList(file.getListByFilter())

file.save(file.toOneFile(file.getListAi(changed)))
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};