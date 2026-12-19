import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesMake - Движок генерации и кэширования типов для ИИ`}),`
`,c.jsx(n.h1,{id:`класс-designtypesmake`,children:`Класс DesignTypesMake`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignTypesMake`}),` — это высокопроизводительный движок для сканирования скомпилированных файлов деклараций TypeScript (`,c.jsx(n.code,{children:`.d.ts`}),`), отслеживания их изменений с помощью MD5-хешей, очистки от лишнего шаблонного кода и генерации единого файла типов `,c.jsx(n.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`MD5-кэширование файлов`}),` — вычисляет контрольные суммы файлов деклараций и кэширует результаты обработки ИИ в папке `,c.jsx(n.code,{children:`ai-types-list/`}),`, предотвращая повторные дорогостоящие вызовы API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеллектуальная очистка деклараций`}),` — удаляет внутренние импорты, циклические ссылки, аннотации JSDoc, не относящиеся к публичному API, и нормализует синтаксис.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сквозная поддержка JS-кода`}),` — сканирует и объединяет связанные файлы JavaScript для предоставления глубокого контекста логики работы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Консолидация в один файл`}),` — объединяет десятки файлов деклараций в компактный файл `,c.jsx(n.code,{children:`ai-types.md`}),` с оглавлением и удобной навигацией для ИИ.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ai: DesignTypesAi`}),` — экземпляр клиента ИИ для сжатия и оптимизации деклараций.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string`}),` — путь к директории с декларациями типов (по умолчанию `,c.jsx(n.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dirDist: string`}),` — путь к директории скомпилированных JavaScript-файлов (по умолчанию `,c.jsx(n.code,{children:`PropertiesConfig.getDistDir()`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesMake } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const makeTypes = new DesignTypesMake(ai)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`getfullcontent-string`,children:c.jsx(n.code,{children:`getFullContent(): string`})}),`
`,c.jsx(n.p,{children:`Возвращает объединенный и оптимизированный контент всех деклараций типов проекта.`}),`
`,c.jsx(n.h3,{id:`getfulljscontent-string`,children:c.jsx(n.code,{children:`getFullJsContent(): string`})}),`
`,c.jsx(n.p,{children:`Возвращает объединенный контент всех отфильтрованных JavaScript-файлов проекта.`}),`
`,c.jsx(n.h3,{id:`make-promisethis`,children:c.jsx(n.code,{children:`make(): Promise<this>`})}),`
`,c.jsxs(n.p,{children:[`Выполняет полный цикл генерации, включая проверку кэша, обработку через ИИ и сохранение `,c.jsx(n.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsx(n.h3,{id:`makesave-this`,children:c.jsx(n.code,{children:`makeSave(): this`})}),`
`,c.jsxs(n.p,{children:[`Генерирует полный контент типов и сохраняет его в файл `,c.jsx(n.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesMake } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const makeTypes = new DesignTypesMake(ai)

await makeTypes.make()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};