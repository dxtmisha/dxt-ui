import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Functions/createAiByConfig - Инициализация клиента Ai из конфигурации`}),`
`,c.jsx(n.h1,{id:`createaibyconfig`,children:c.jsx(n.code,{children:`createAiByConfig`})}),`
`,c.jsxs(n.p,{children:[`Синхронно инициализирует экземпляр клиента `,c.jsx(n.code,{children:`AiSingle`}),` на основе настроек из `,c.jsx(n.code,{children:`design.config.json`}),`, загружаемых через `,c.jsx(n.code,{children:`PropertiesConfig`}),` (`,c.jsx(n.code,{children:`@dxtmisha/config`}),`). Экспортируется через отдельную точку входа `,c.jsx(n.code,{children:`@dxtmisha/ai/config`}),`, чтобы Node-зависимость `,c.jsx(n.code,{children:`@dxtmisha/config`}),` (`,c.jsx(n.code,{children:`node:fs`}),`) не попадала в основной бандл `,c.jsx(n.code,{children:`@dxtmisha/ai`}),`.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Импортирует `,c.jsx(n.code,{children:`PropertiesConfig`}),` из `,c.jsx(n.code,{children:`@dxtmisha/config`}),` в рамках отдельной точки входа `,c.jsx(n.code,{children:`@dxtmisha/ai/config`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Считывает `,c.jsx(n.code,{children:`aiType`}),`, `,c.jsx(n.code,{children:`aiKey`}),`, `,c.jsx(n.code,{children:`aiModel`}),` и `,c.jsx(n.code,{children:`aiConfig`}),` через `,c.jsx(n.code,{children:`PropertiesConfig.getAiType()`}),`, `,c.jsx(n.code,{children:`getAiKey()`}),`, `,c.jsx(n.code,{children:`getAiModel()`}),` и `,c.jsx(n.code,{children:`getAiConfig()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Обрезает пробелы в строковых полях (`,c.jsx(n.code,{children:`aiType`}),`, `,c.jsx(n.code,{children:`aiKey`}),`, `,c.jsx(n.code,{children:`aiModel`}),`), пропускает пустые или нестроковые значения и передаёт `,c.jsx(n.code,{children:`aiConfig`}),` в `,c.jsx(n.code,{children:`options`}),` только если это непустой обычный объект.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Не регистрирует`}),` провайдеры в `,c.jsx(n.code,{children:`AiProviders`}),` автоматически — необходимые обёртки провайдеров нужно предварительно подключить через `,c.jsx(n.code,{children:`AiProviders.add(...)`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AiSingle`}),` — Инициализированный экземпляр клиента `,c.jsx(n.code,{children:`AiSingle`}),`.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiProviders, aiProviderGeminiCli } from '@dxtmisha/ai'
import { createAiByConfig } from '@dxtmisha/ai/config'

AiProviders.add('gemini-cli', aiProviderGeminiCli)

const ai = createAiByConfig()
const reply = await ai.generate('Опиши назначение этого модуля.', false)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};