import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/AiClaudeCli - Класс Claude CLI`}),`
`,c.jsx(n.h1,{id:`класс-aiclaudecli`,children:`Класс AiClaudeCli`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiClaudeCli`}),` представляет собой конкретную реализацию `,c.jsx(n.code,{children:`AiClaudeCliLite`}),`, которая интегрируется с настройками окружения проекта. Он автоматически загружает учетные данные с помощью `,c.jsx(n.code,{children:`getConfigAi()`}),` для вызова Claude через терминал командной строки.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая конфигурация`}),` — автоматически загружает API-ключи и модели из окружения проекта с помощью `,c.jsx(n.code,{children:`getConfigAi()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация через консоль`}),` — наследует механизмы CLI-раннера от `,c.jsx(n.code,{children:`AiClaudeCliLite`}),` для выполнения консольных команд.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiClaudeCli`}),` может быть инициализирован напрямую без аргументов конструктора, так как он автоматически извлекает учетные данные из окружения.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiClaudeCli } from '@dxtmisha/scripts'

const ai = new AiClaudeCli()

// Генерация текста через системный CLI
const response = await ai.generate('Напишите алгоритм быстрой сортировки на TypeScript.')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.p,{children:[`Этот класс не определяет дополнительных публичных методов. Он наследует все методы настройки и выполнения из `,c.jsx(n.code,{children:`AiClaudeCliLite`}),` и `,c.jsx(n.code,{children:`AiAbstract`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};