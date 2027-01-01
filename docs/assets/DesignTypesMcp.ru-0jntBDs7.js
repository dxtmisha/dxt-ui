import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesMcp - Генератор ресурсов MCP-сервера для ИИ`}),`
`,c.jsx(t.h1,{id:`класс-designtypesmcp`,children:`Класс DesignTypesMcp`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignTypesMcp`}),` отвечает за генерацию, форматирование и сохранение файла манифеста ресурсов MCP-сервера (`,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`), обеспечивающего интеграцию проекта с протоколом Model Context Protocol (MCP) для ИИ-ассистентов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая регистрация ресурсов`}),` — регистрирует файлы `,c.jsx(t.code,{children:`ai-types.md`}),`, `,c.jsx(t.code,{children:`ai-description.md`}),`, снимки экрана и промпты как стандартизированные ресурсы MCP.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка динамических URI`}),` — формирует уникальные URI для каждого ресурса в формате `,c.jsx(t.code,{children:`<projectName>/<filePath>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с скриншотами`}),` — сканирует директорию снимков экранов `,c.jsx(t.code,{children:`ai-screenshot`}),` и регистрирует визуальные ассеты с MIME-типами `,c.jsx(t.code,{children:`image/png`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение конфигурации`}),` — записывает массив определений ресурсов в `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ai: DesignTypesAi`}),` — экземпляр клиента ИИ для получения имени проекта и контекста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prompts: DesignTypesPrompts`}),` — менеджер промптов для получения списка специализированных файлов инструкций.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  DesignTypesAi,
  DesignTypesPrompts,
  DesignTypesMcp
} from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompts = new DesignTypesPrompts('ai-resources', ai)
const mcp = new DesignTypesMcp(ai, prompts)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`make-promisethis`,children:c.jsx(t.code,{children:`make(): Promise<this>`})}),`
`,c.jsxs(t.p,{children:[`Формирует список ресурсов MCP (типы, описание, скриншоты, промпты) и сохраняет их в `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`,c.jsx(t.h3,{id:`проверки`,children:`Проверки`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Проверяет, существует ли файл ресурсов MCP-сервера.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const mcp = new DesignTypesMcp(ai, prompts)
await mcp.make()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};