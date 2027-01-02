import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/2. AI/7. Интеграция в проекты и IDE`}),`
`,c.jsx(t.h1,{id:`интеграция-aidd-в-проекты-и-ide`,children:`Интеграция AIDD в проекты и IDE`}),`
`,c.jsxs(t.p,{children:[`Для развертывания инфраструктуры AI-Driven Development (AIDD) в новом проекте или клиентском приложении на базе библиотеки `,c.jsx(t.code,{children:`dxt-ui`}),` необходимо выполнить стандартную настройку окружения.`]}),`
`,c.jsx(t.h2,{id:`шаг-1-подключение-пакета-скриптов`,children:`Шаг 1: Подключение пакета скриптов`}),`
`,c.jsxs(t.p,{children:[`Для того чтобы проект мог автоматически агрегировать документацию со всех установленных зависимостей `,c.jsx(t.code,{children:`@dxtmisha/*`}),`, установите пакет `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm install @dxtmisha/scripts --save-dev
`})}),`
`,c.jsx(t.h2,{id:`шаг-2-настройка-packagejson`,children:`Шаг 2: Настройка package.json`}),`
`,c.jsxs(t.p,{children:[`Добавьте команды запуска генератора глобального промпта в секцию `,c.jsx(t.code,{children:`scripts`}),` корневого `,c.jsx(t.code,{children:`package.json`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "scripts": {
    "prompt": "dxt-prompt",
    "postinstall": "npm run prompt"
  }
}
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`"prompt": "dxt-prompt"`})}),` — ручной запуск генерации `,c.jsx(t.code,{children:`ai-prompt.md`}),` в любой момент разработки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`"postinstall": "npm run prompt"`})}),` — автоматический запуск генерации сразу после `,c.jsx(t.code,{children:`npm install`}),` или `,c.jsx(t.code,{children:`npm update`}),`, чтобы контекст ИИ автоматически обновлялся при установке свежих версий пакетов `,c.jsx(t.code,{children:`@dxtmisha/*`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`шаг-3-настройка-gitignore`,children:`Шаг 3: Настройка .gitignore`}),`
`,c.jsxs(t.p,{children:[`Сгенерированные артефакты и временные файлы не должны попадать в систему контроля версий Git. Добавьте их в `,c.jsx(t.code,{children:`.gitignore`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-gitignore`,children:`ai-prompt.md
ai-types.md
ai-description.md
ai-mcp-resources.json
ai-mcp-all-resources.json
ai-mcp-all-resources.ts
ai-tmp
ai-types-temp
`})}),`
`,c.jsx(t.h2,{id:`шаг-4-настройка-системных-инструкций-для-ai-агентов`,children:`Шаг 4: Настройка системных инструкций для AI-агентов`}),`
`,c.jsxs(t.p,{children:[`Сам по себе файл `,c.jsx(t.code,{children:`ai-prompt.md`}),` работает с максимальной эффективностью, когда AI-ассистент обязан прочесть его на старте сессии. Для этого в проекте создается файл системных правил в зависимости от используемой среды разработки:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Antigravity IDE / Agent Customizations:`}),` `,c.jsx(t.code,{children:`.agents/rules/main.md`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cursor IDE:`}),` `,c.jsx(t.code,{children:`.cursorrules`}),` или `,c.jsx(t.code,{children:`.cursor/rules/*.mdc`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Windsurf IDE:`}),` `,c.jsx(t.code,{children:`.windsurfrules`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Claude Code / CLI:`}),` `,c.jsx(t.code,{children:`CLAUDE.md`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`GitHub Copilot / Codex:`}),` `,c.jsx(t.code,{children:`AGENTS.md`})]}),`
`]}),`
`,c.jsx(t.p,{children:`В созданный файл в обязательном порядке помещается следующий блок директив:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-markdown`,children:`# AI Agent Rules

## Preparation for Work (MANDATORY GUARD)
**🔴 STOP! DO NOT PROCEED UNTIL YOU DO THIS 🔴**
At the beginning of a conversation session or before starting work on code/plans, you MUST read the \`ai-prompt.md\` file located in the project root COMPLETELY in full, from the first line to the very last line, without skipping any sections or reading only partially.
Once \`ai-prompt.md\` has been read during the current session, you do NOT need to re-read it on every single turn, unless you need to refresh your context or verify specific guidelines.
If \`ai-prompt.md\` exceeds the single view line limit, make consecutive calls to view tool parameters to cover every single line of the file.
This is your absolute priority. You must strictly adhere to all rules specified in \`ai-prompt.md\`.
`})}),`
`,c.jsx(t.h2,{id:`шаг-5-первая-генерация-и-проверка`,children:`Шаг 5: Первая генерация и проверка`}),`
`,c.jsx(t.p,{children:`После настройки выполните команду сборки контекста:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run prompt
`})}),`
`,c.jsxs(t.p,{children:[`В корне репозитория будет создан итоговый файл `,c.jsx(t.code,{children:`ai-prompt.md`}),`, объединяющий контракты компонентов `,c.jsx(t.code,{children:`@dxtmisha/d1`}),`, реактивные утилиты `,c.jsx(t.code,{children:`@dxtmisha/functional`}),`, SCSS-токены `,c.jsx(t.code,{children:`@dxtmisha/styles`}),` и базовые инженерные стандарты.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};