import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignTypesMcp - Генератор ресурсов MCP-сервера для ИИ`}),`
`,c.jsx(n.h1,{id:`класс-designtypesmcp`,children:`Класс DesignTypesMcp`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignTypesMcp`}),` отвечает за генерацию, форматирование и сохранение файла манифеста ресурсов MCP-сервера (`,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`), обеспечивающего интеграцию проекта с протоколом Model Context Protocol (MCP) для ИИ-ассистентов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая регистрация ресурсов`}),` — регистрирует файлы `,c.jsx(n.code,{children:`ai-types.md`}),`, `,c.jsx(n.code,{children:`ai-description.md`}),`, снимки экрана и промпты как стандартизированные ресурсы MCP.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка динамических URI`}),` — формирует уникальные URI для каждого ресурса в формате `,c.jsx(n.code,{children:`<projectName>/<filePath>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с скриншотами`}),` — сканирует директорию снимков экранов `,c.jsx(n.code,{children:`ai-screenshot`}),` и регистрирует визуальные ассеты с MIME-типами `,c.jsx(n.code,{children:`image/png`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение конфигурации`}),` — записывает массив определений ресурсов в `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ai: DesignTypesAi`}),` — экземпляр клиента ИИ для получения имени проекта и контекста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prompts: DesignTypesPrompts`}),` — менеджер промптов для получения списка специализированных файлов инструкций.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
  DesignTypesAi,
  DesignTypesPrompts,
  DesignTypesMcp
} from '@dxtmisha/scripts'

const ai = new DesignTypesAi('dist')
const prompts = new DesignTypesPrompts('ai-resources', ai)
const mcp = new DesignTypesMcp(ai, prompts)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`make-promisethis`,children:c.jsx(n.code,{children:`make(): Promise<this>`})}),`
`,c.jsxs(n.p,{children:[`Формирует список ресурсов MCP (типы, описание, скриншоты, промпты) и сохраняет их в `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`,c.jsx(n.h3,{id:`проверки`,children:`Проверки`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Проверяет, существует ли файл ресурсов MCP-сервера.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const mcp = new DesignTypesMcp(ai, prompts)
await mcp.make()
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};