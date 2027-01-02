import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesMake - Движок генерации и кэширования типов для ИИ`}),`
`,c.jsx(t.h1,{id:`класс-designtypesmake`,children:`Класс DesignTypesMake`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignTypesMake`}),` — это высокопроизводительный движок для сканирования скомпилированных файлов деклараций TypeScript (`,c.jsx(t.code,{children:`.d.ts`}),`), отслеживания их изменений с помощью MD5-хешей, очистки от лишнего шаблонного кода и генерации единого файла типов `,c.jsx(t.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`MD5-кэширование файлов`}),` — вычисляет контрольные суммы файлов деклараций и кэширует результаты обработки ИИ в папке `,c.jsx(t.code,{children:`ai-types-list/`}),`, предотвращая повторные дорогостоящие вызовы API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеллектуальная очистка деклараций`}),` — удаляет внутренние импорты, циклические ссылки, аннотации JSDoc, не относящиеся к публичному API, и нормализует синтаксис.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сквозная поддержка JS-кода`}),` — сканирует и объединяет связанные файлы JavaScript для предоставления глубокого контекста логики работы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Консолидация в один файл`}),` — объединяет десятки файлов деклараций в компактный файл `,c.jsx(t.code,{children:`ai-types.md`}),` с оглавлением и удобной навигацией для ИИ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — экземпляр клиента ИИ для сжатия и оптимизации деклараций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dir: string`}),` — путь к директории с декларациями типов (по умолчанию `,c.jsx(t.code,{children:`PropertiesConfig.getTypesTemporaryDirectory()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`dirDist: string`}),` — путь к директории скомпилированных JavaScript-файлов (по умолчанию `,c.jsx(t.code,{children:`PropertiesConfig.getDistDir()`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesMake } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const makeTypes = new DesignTypesMake(ai)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`getfullcontent-string`,children:c.jsx(t.code,{children:`getFullContent(): string`})}),`
`,c.jsx(t.p,{children:`Возвращает объединенный и оптимизированный контент всех деклараций типов проекта.`}),`
`,c.jsx(t.h3,{id:`getfulljscontent-string`,children:c.jsx(t.code,{children:`getFullJsContent(): string`})}),`
`,c.jsx(t.p,{children:`Возвращает объединенный контент всех отфильтрованных JavaScript-файлов проекта.`}),`
`,c.jsx(t.h3,{id:`make-promisethis`,children:c.jsx(t.code,{children:`make(): Promise<this>`})}),`
`,c.jsxs(t.p,{children:[`Выполняет полный цикл генерации, включая проверку кэша, обработку через ИИ и сохранение `,c.jsx(t.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsx(t.h3,{id:`makesave-this`,children:c.jsx(t.code,{children:`makeSave(): this`})}),`
`,c.jsxs(t.p,{children:[`Генерирует полный контент типов и сохраняет его в файл `,c.jsx(t.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesMake } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const makeTypes = new DesignTypesMake(ai)

await makeTypes.make()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};