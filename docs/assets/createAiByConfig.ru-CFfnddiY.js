import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/createAiByConfig - Инициализация клиента Ai из конфигурации`}),`
`,c.jsx(t.h1,{id:`createaibyconfig`,children:c.jsx(t.code,{children:`createAiByConfig`})}),`
`,c.jsxs(t.p,{children:[`Синхронно инициализирует экземпляр клиента `,c.jsx(t.code,{children:`AiSingle`}),` на основе настроек из `,c.jsx(t.code,{children:`design.config.json`}),`, загружаемых через `,c.jsx(t.code,{children:`PropertiesConfig`}),` (`,c.jsx(t.code,{children:`@dxtmisha/config`}),`). Экспортируется через отдельную точку входа `,c.jsx(t.code,{children:`@dxtmisha/ai/config`}),`, чтобы Node-зависимость `,c.jsx(t.code,{children:`@dxtmisha/config`}),` (`,c.jsx(t.code,{children:`node:fs`}),`) не попадала в основной бандл `,c.jsx(t.code,{children:`@dxtmisha/ai`}),`.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Импортирует `,c.jsx(t.code,{children:`PropertiesConfig`}),` из `,c.jsx(t.code,{children:`@dxtmisha/config`}),` в рамках отдельной точки входа `,c.jsx(t.code,{children:`@dxtmisha/ai/config`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Считывает `,c.jsx(t.code,{children:`aiType`}),`, `,c.jsx(t.code,{children:`aiKey`}),`, `,c.jsx(t.code,{children:`aiModel`}),` и `,c.jsx(t.code,{children:`aiConfig`}),` через `,c.jsx(t.code,{children:`PropertiesConfig.getAiType()`}),`, `,c.jsx(t.code,{children:`getAiKey()`}),`, `,c.jsx(t.code,{children:`getAiModel()`}),` и `,c.jsx(t.code,{children:`getAiConfig()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Обрезает пробелы в строковых полях (`,c.jsx(t.code,{children:`aiType`}),`, `,c.jsx(t.code,{children:`aiKey`}),`, `,c.jsx(t.code,{children:`aiModel`}),`), пропускает пустые или нестроковые значения и передаёт `,c.jsx(t.code,{children:`aiConfig`}),` в `,c.jsx(t.code,{children:`options`}),` только если это непустой обычный объект.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Не регистрирует`}),` провайдеры в `,c.jsx(t.code,{children:`AiProviders`}),` автоматически — необходимые обёртки провайдеров нужно предварительно подключить через `,c.jsx(t.code,{children:`AiProviders.add(...)`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AiSingle`}),` — Инициализированный экземпляр клиента `,c.jsx(t.code,{children:`AiSingle`}),`.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderGeminiCli } from '@dxtmisha/ai'
import { createAiByConfig } from '@dxtmisha/ai/config'

AiProviders.add('gemini-cli', aiProviderGeminiCli)

const ai = createAiByConfig()
const reply = await ai.generate('Опиши назначение этого модуля.', false)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};