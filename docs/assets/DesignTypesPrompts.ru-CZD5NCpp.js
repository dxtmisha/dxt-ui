import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesPrompts - Менеджер промптов и правил для ИИ`}),`
`,c.jsx(t.h1,{id:`класс-designtypesprompts`,children:`Класс DesignTypesPrompts`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignTypesPrompts`}),` управляет чтением файлов промптов из директории `,c.jsx(t.code,{children:`ai-resources/`}),`, кэшированием метаданных промптов в формате JSON и генерацией инструкций и триггеров использования для ИИ-ассистентов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`MD5-отслеживание промптов`}),` — отслеживает изменения в исходных Markdown-файлах промптов и сохраняет сгенерированные метаданные в `,c.jsx(t.code,{children:`.json`}),` кэш.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеллектуальное резюмирование`}),` — с помощью ИИ генерирует лаконичное описание назначения и условий применения для каждого файла промпта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция системных правил`}),` — извлекает и форматирует системные правила проекта и триггеры вызова промптов для включения в `,c.jsx(t.code,{children:`ai-description.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка динамического пути`}),` — сканирует директорию `,c.jsx(t.code,{children:`ai-resources/`}),` внутри пакета и node_modules.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`promptsDir: string`}),` — `,c.jsxs(t.em,{children:[`(опционально, по умолчанию `,c.jsx(t.code,{children:`'ai-resources'`}),`)`]}),` путь к директории с файлами промптов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — экземпляр клиента ИИ для генерации метаданных.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesPrompts } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompts = new DesignTypesPrompts('ai-resources', ai)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`getcachelist-designtypespromptcachelist`,children:c.jsx(t.code,{children:`getCacheList(): DesignTypesPromptCacheList`})}),`
`,c.jsx(t.p,{children:`Возвращает список закэшированных метаданных промптов.`}),`
`,c.jsx(t.h3,{id:`getlistprompts-designtypeslist`,children:c.jsx(t.code,{children:`getListPrompts(): DesignTypesList`})}),`
`,c.jsx(t.p,{children:`Возвращает список всех найденных файлов промптов с их содержимым и MD5-хэшами.`}),`
`,c.jsx(t.h3,{id:`init-promisestring`,children:c.jsx(t.code,{children:`init(): Promise<string[]>`})}),`
`,c.jsx(t.p,{children:`Инициализирует правила промптов и возвращает массив отформатированных строк директив.
Возвращает список закэшированных метаданных промптов.`}),`
`,c.jsx(t.h3,{id:`toaiprompts-promisestring`,children:c.jsx(t.code,{children:`toAiPrompts(): Promise<string>`})}),`
`,c.jsx(t.p,{children:`Генерирует форматированный блок правил проекта и триггеров вызова промптов для ИИ-ассистента.`}),`
`,c.jsx(t.h3,{id:`make-promisethis`,children:c.jsx(t.code,{children:`make(): Promise<this>`})}),`
`,c.jsx(t.p,{children:`Выполняет сканирование промптов, обновляет кэш метаданных и подготавливает их для экспорта.`}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesPrompts } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompts = new DesignTypesPrompts('ai-resources', ai)

await prompts.make()
const rules = await prompts.toAiPrompts()
console.log(rules)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};