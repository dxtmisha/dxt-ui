import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesPrompts - Менеджер промптов и правил для ИИ`}),`
`,c.jsx(n.h1,{id:`класс-designtypesprompts`,children:`Класс DesignTypesPrompts`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignTypesPrompts`}),` управляет чтением файлов промптов из директории `,c.jsx(n.code,{children:`ai-resources/`}),`, кэшированием метаданных промптов в формате JSON и генерацией инструкций и триггеров использования для ИИ-ассистентов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`MD5-отслеживание промптов`}),` — отслеживает изменения в исходных Markdown-файлах промптов и сохраняет сгенерированные метаданные в `,c.jsx(n.code,{children:`.json`}),` кэш.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеллектуальное резюмирование`}),` — с помощью ИИ генерирует лаконичное описание назначения и условий применения для каждого файла промпта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция системных правил`}),` — извлекает и форматирует системные правила проекта и триггеры вызова промптов для включения в `,c.jsx(n.code,{children:`ai-description.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка динамического пути`}),` — сканирует директорию `,c.jsx(n.code,{children:`ai-resources/`}),` внутри пакета и node_modules.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`promptsDir: string`}),` — `,c.jsxs(n.em,{children:[`(опционально, по умолчанию `,c.jsx(n.code,{children:`'ai-resources'`}),`)`]}),` путь к директории с файлами промптов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ai: DesignTypesAi`}),` — экземпляр клиента ИИ для генерации метаданных.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesPrompts } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompts = new DesignTypesPrompts('ai-resources', ai)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`getcachelist-designtypespromptcachelist`,children:c.jsx(n.code,{children:`getCacheList(): DesignTypesPromptCacheList`})}),`
`,c.jsx(n.p,{children:`Возвращает список закэшированных метаданных промптов.`}),`
`,c.jsx(n.h3,{id:`getlistprompts-designtypeslist`,children:c.jsx(n.code,{children:`getListPrompts(): DesignTypesList`})}),`
`,c.jsx(n.p,{children:`Возвращает список всех найденных файлов промптов с их содержимым и MD5-хэшами.`}),`
`,c.jsx(n.h3,{id:`init-promisestring`,children:c.jsx(n.code,{children:`init(): Promise<string[]>`})}),`
`,c.jsx(n.p,{children:`Инициализирует правила промптов и возвращает массив отформатированных строк директив.
Возвращает список закэшированных метаданных промптов.`}),`
`,c.jsx(n.h3,{id:`toaiprompts-promisestring`,children:c.jsx(n.code,{children:`toAiPrompts(): Promise<string>`})}),`
`,c.jsx(n.p,{children:`Генерирует форматированный блок правил проекта и триггеров вызова промптов для ИИ-ассистента.`}),`
`,c.jsx(n.h3,{id:`make-promisethis`,children:c.jsx(n.code,{children:`make(): Promise<this>`})}),`
`,c.jsx(n.p,{children:`Выполняет сканирование промптов, обновляет кэш метаданных и подготавливает их для экспорта.`}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignTypesAi, DesignTypesPrompts } from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompts = new DesignTypesPrompts('ai-resources', ai)

await prompts.make()
const rules = await prompts.toAiPrompts()
console.log(rules)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};