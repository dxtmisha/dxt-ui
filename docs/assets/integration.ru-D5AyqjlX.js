import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/2. AI/7. Интеграция в проекты и IDE`}),`
`,c.jsx(n.h1,{id:`интеграция-aidd-в-проекты-и-ide`,children:`Интеграция AIDD в проекты и IDE`}),`
`,c.jsxs(n.p,{children:[`Для развертывания инфраструктуры AI-Driven Development (AIDD) в новом проекте или клиентском приложении на базе библиотеки `,c.jsx(n.code,{children:`dxt-ui`}),` необходимо выполнить стандартную настройку окружения.`]}),`
`,c.jsx(n.h2,{id:`шаг-1-подключение-пакета-скриптов`,children:`Шаг 1: Подключение пакета скриптов`}),`
`,c.jsxs(n.p,{children:[`Для того чтобы проект мог автоматически агрегировать документацию со всех установленных зависимостей `,c.jsx(n.code,{children:`@dxtmisha/*`}),`, установите пакет `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm install @dxtmisha/scripts --save-dev
`})}),`
`,c.jsx(n.h2,{id:`шаг-2-настройка-packagejson`,children:`Шаг 2: Настройка package.json`}),`
`,c.jsxs(n.p,{children:[`Добавьте команды запуска генератора глобального промпта в секцию `,c.jsx(n.code,{children:`scripts`}),` корневого `,c.jsx(n.code,{children:`package.json`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "scripts": {
    "prompt": "dxt-prompt",
    "postinstall": "npm run prompt"
  }
}
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`"prompt": "dxt-prompt"`})}),` — ручной запуск генерации `,c.jsx(n.code,{children:`ai-prompt.md`}),` в любой момент разработки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`"postinstall": "npm run prompt"`})}),` — автоматический запуск генерации сразу после `,c.jsx(n.code,{children:`npm install`}),` или `,c.jsx(n.code,{children:`npm update`}),`, чтобы контекст ИИ автоматически обновлялся при установке свежих версий пакетов `,c.jsx(n.code,{children:`@dxtmisha/*`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`шаг-3-настройка-gitignore`,children:`Шаг 3: Настройка .gitignore`}),`
`,c.jsxs(n.p,{children:[`Сгенерированные артефакты и временные файлы не должны попадать в систему контроля версий Git. Добавьте их в `,c.jsx(n.code,{children:`.gitignore`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-gitignore`,children:`ai-prompt.md
ai-types.md
ai-description.md
ai-mcp-resources.json
ai-mcp-all-resources.json
ai-mcp-all-resources.ts
ai-tmp
ai-types-temp
`})}),`
`,c.jsx(n.h2,{id:`шаг-4-настройка-системных-инструкций-для-ai-агентов`,children:`Шаг 4: Настройка системных инструкций для AI-агентов`}),`
`,c.jsxs(n.p,{children:[`Сам по себе файл `,c.jsx(n.code,{children:`ai-prompt.md`}),` работает с максимальной эффективностью, когда AI-ассистент обязан прочесть его на старте сессии. Для этого в проекте создается файл системных правил в зависимости от используемой среды разработки:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Antigravity IDE / Agent Customizations:`}),` `,c.jsx(n.code,{children:`.agents/rules/main.md`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cursor IDE:`}),` `,c.jsx(n.code,{children:`.cursorrules`}),` или `,c.jsx(n.code,{children:`.cursor/rules/*.mdc`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Windsurf IDE:`}),` `,c.jsx(n.code,{children:`.windsurfrules`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Claude Code / CLI:`}),` `,c.jsx(n.code,{children:`CLAUDE.md`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`GitHub Copilot / Codex:`}),` `,c.jsx(n.code,{children:`AGENTS.md`})]}),`
`]}),`
`,c.jsx(n.p,{children:`В созданный файл в обязательном порядке помещается следующий блок директив:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-markdown`,children:`# AI Agent Rules

## Preparation for Work (MANDATORY GUARD)
**🔴 STOP! DO NOT PROCEED UNTIL YOU DO THIS 🔴**
At the beginning of a conversation session or before starting work on code/plans, you MUST read the \`ai-prompt.md\` file located in the project root COMPLETELY in full, from the first line to the very last line, without skipping any sections or reading only partially.
Once \`ai-prompt.md\` has been read during the current session, you do NOT need to re-read it on every single turn, unless you need to refresh your context or verify specific guidelines.
If \`ai-prompt.md\` exceeds the single view line limit, make consecutive calls to view tool parameters to cover every single line of the file.
This is your absolute priority. You must strictly adhere to all rules specified in \`ai-prompt.md\`.
`})}),`
`,c.jsx(n.h2,{id:`шаг-5-первая-генерация-и-проверка`,children:`Шаг 5: Первая генерация и проверка`}),`
`,c.jsx(n.p,{children:`После настройки выполните команду сборки контекста:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run prompt
`})}),`
`,c.jsxs(n.p,{children:[`В корне репозитория будет создан итоговый файл `,c.jsx(n.code,{children:`ai-prompt.md`}),`, объединяющий контракты компонентов `,c.jsx(n.code,{children:`@dxtmisha/d1`}),`, реактивные утилиты `,c.jsx(n.code,{children:`@dxtmisha/functional`}),`, SCSS-токены `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` и базовые инженерные стандарты.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};