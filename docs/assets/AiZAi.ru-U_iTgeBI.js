import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/AiZAi - Класс Z.ai (Zhipu AI)`}),`
`,c.jsx(n.h1,{id:`класс-aizai`,children:`Класс AiZAi`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiZAi`}),` представляет собой конкретную реализацию `,c.jsx(n.code,{children:`AiZAiLite`}),`, которая интегрируется с настройками окружения проекта. Он автоматически загружает учетные данные с помощью `,c.jsx(n.code,{children:`getConfigAi()`}),` для инициализации клиента Zhipu AI (Z.ai).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая конфигурация`}),` — автоматически загружает API-ключи и модели по умолчанию с помощью `,c.jsx(n.code,{children:`getConfigAi()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Наследуемый функционал Z.ai`}),` — поддерживает все возможности `,c.jsx(n.code,{children:`AiZAiLite`}),` и `,c.jsx(n.code,{children:`AiOpenAiLite`}),`, используя OpenAI-совместимые эндпоинты, настроенные с базовым URL-адресом Z.ai.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiZAi`}),` может быть инициализирован напрямую без аргументов конструктора, так как он автоматически извлекает учетные данные из окружения.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiZAi } from '@dxtmisha/scripts'

const ai = new AiZAi()

// Установка модели (опционально, если модель по умолчанию не задана или требует переопределения)
ai.setModel('glm-4')

// Накопление контекста
ai.addPrompt('Вы — полезный помощник.')

// Генерация текста
const response = await ai.generate('Объясните концепцию монад.')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.p,{children:[`Этот класс не определяет дополнительных публичных методов. Он наследует все методы настройки и выполнения из `,c.jsx(n.code,{children:`AiZAiLite`}),`, `,c.jsx(n.code,{children:`AiOpenAiLite`}),` и `,c.jsx(n.code,{children:`AiAbstract`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};