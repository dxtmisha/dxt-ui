import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesMakeFile - Файлы генерации деклараций типов`}),`
`,c.jsx(n.h1,{id:`класс-designtypesmakefile`,children:`Класс DesignTypesMakeFile`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignTypesMakeFile`}),` отвечает за `,c.jsx(n.strong,{children:`файловую часть генерации типов`}),`: сканирует временную и дистрибутивную директории, хранит кэшированные копии с MD5-заголовком и записывает результат.`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new DesignTypesMakeFile(ai, dir?, dirDist?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ai: DesignTypesAi`}),` — AI-помощник генерации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — временная директория типов, по умолчанию из `,c.jsx(n.code,{children:`PropertiesConfig`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirDist: string`}),` — директория сборки, по умолчанию из `,c.jsx(n.code,{children:`PropertiesConfig`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`чтение`,children:`Чтение`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListByFilter(): DesignTypesList`}),` — файлы `,c.jsx(n.code,{children:`.d.ts`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListByFilterJs(): DesignTypesList`}),` — файлы `,c.jsx(n.code,{children:`.js`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListCache(): DesignTypesList`}),` — файлы `,c.jsx(n.code,{children:`.d.ts`}),` из директории кэша.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getListAi(files: DesignTypesList): DesignTypesList`}),` — файлы с очищенным содержимым из кэша.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readFile(path: string, directory?: string): string | undefined`}),` — читает один файл.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`запись`,children:`Запись`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toOneFile(list: DesignTypesList): string`}),` — объединяет файлы в одну строку с комментарием пути перед каждым.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`save(content: string): void`}),` — сохраняет сгенерированное содержимое.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`saveFile(item: DesignTypesItem, isProcessed?: boolean): void`}),` — кэширует один файл с MD5-заголовком.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`saveList(files: DesignTypesList): DesignTypesList`}),` — кэширует файлы и возвращает новые, изменённые и ещё не обработанные ИИ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesMakeFile } from '@dxtmisha/scripts'

const file = new DesignTypesMakeFile(ai)
const changed = file.saveList(file.getListByFilter())

file.save(file.toOneFile(file.getListAi(changed)))
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};