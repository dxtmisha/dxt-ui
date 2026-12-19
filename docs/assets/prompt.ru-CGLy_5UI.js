import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/2. AI/1. Системный промпт`}),`
`,c.jsx(n.h1,{id:`центральный-системный-промпт-ai-promptmd`,children:`Центральный системный промпт (ai-prompt.md)`}),`
`,c.jsxs(n.p,{children:[`Файл `,c.jsx(n.code,{children:`ai-prompt.md`}),` — это центральный сводный документ монорепозитория, являющийся `,c.jsx(n.strong,{children:`единым источником истины (Single Source of Truth)`}),` для всех моделей искусственного интеллекта и AI-ассистентов (Claude, Gemini, Antigravity, Cursor, Windsurf, Claude Code, GitHub Copilot).`]}),`
`,c.jsxs(n.p,{children:[`Файл генерируется автоматически утилитой `,c.jsx(n.code,{children:`dxt-prompt`}),` и объединяет базовые системные стандарты разработки, правила компонентов и документацию всех пакетов монорепозитория и установленных библиотек.`]}),`
`,c.jsxs(n.h2,{id:`какие-проблемы-решает-ai-promptmd`,children:[`Какие проблемы решает `,c.jsx(n.code,{children:`ai-prompt.md`})]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Устранение «контекстной амнезии»`}),` — разработчику больше не нужно вручную формулировать системные промпты, напоминать правила BEM, запреты на тип `,c.jsx(n.code,{children:`any`}),` или соглашения о наименовании. Ассистент получает полный свод стандартов монорепозитория автоматически на старте сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от выдумывания кода (Zero Hallucinations)`}),` — в файл встроена точная карта всех доступных библиотек с описанием их назначения, функциональных возможностей и ссылками на очищенные кодовые контракты (`,c.jsx(n.code,{children:`ai-types.md`}),`). Агент использует только реально существующие методы и интерфейсы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Мгновенная синхронизация изменений`}),` — при добавлении или обновлении публичных методов в любом пакете (`,c.jsx(n.code,{children:`@dxtmisha/d1`}),`, `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, `,c.jsx(n.code,{children:`@dxtmisha/functional`}),` и др.) достаточно выполнить `,c.jsx(n.code,{children:`npm run prompt`}),`: файл в корне репозитория обновится, и агенты во всех частях проекта сразу получат актуальные данные.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Независимость от среды разработки (Agent-Agnostic)`}),` — единый файл правил работает одинаково надежно во всех редакторах кода, IDE и с любыми современными нейросетями.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`внутренняя-структура-ai-promptmd`,children:`Внутренняя структура ai-prompt.md`}),`
`,c.jsx(n.p,{children:`Файл формируется из четырех взаимосвязанных логических блоков:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`System Role & Global Principles (AI Code Promise)`}),`
Строгие правила чистоты кода и дисциплины агента:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chronological Guard`}),` — обязательный порядок изучения контекста (`,c.jsx(n.code,{children:`ai-prompt.md`}),` ➔ `,c.jsx(n.code,{children:`ai-memory.md`}),` ➔ `,c.jsx(n.code,{children:`ai-types.md`}),` ➔ `,c.jsx(n.code,{children:`ai-developer.md`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Copy-Paste Ready`}),` — генерация полных, готовых к запуску файлов без пропусков и заглушек.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Uncompromising TS`}),` — запрет типа `,c.jsx(n.code,{children:`any`}),`, обязательная строгая типизация параметров и возвращаемых значений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Strict Scope Lock`}),` — запрет на несанкционированные правки сторонних файлов и самовольный рефакторинг.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Vue Component Implementation Rules (Vue.js Style Guide)`}),`
Стандарты разработки UI-компонентов:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Использование strictly `,c.jsx(n.code,{children:`<script setup lang="ts">`}),`.`]}),`
`,c.jsx(n.li,{children:`Именование компонентов в PascalCase, классов по БЭМ в kebab-case.`}),`
`,c.jsx(n.li,{children:`Однонаправленный поток данных (Props Down, Events Up).`}),`
`,c.jsx(n.li,{children:`Запрет на прямое редактирование стилей готовых UI-компонентов библиотек.`}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Реестр пакетов и библиотек (Package Registry)`}),`
Сводка метаданных для каждого обнаруженного пакета:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Название пакета и путь к его расположению.`}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Package Description`}),` — емкая формулировка назначения библиотеки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Triggers for Studying ai-types.md`}),` — условия, при которых агент обязан изучить кодовые типы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Key Capabilities`}),` — перечень ключевых возможностей модуля.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Mandatory Rules`}),` — список обязательных предметных регламентов с триггерами изучения.`]}),`
`,c.jsxs(n.li,{children:[`Ссылочные пути к `,c.jsx(n.code,{children:`ai-types.md`}),`, `,c.jsx(n.code,{children:`ai-developer.md`}),` и папке визуального контекста `,c.jsx(n.code,{children:`ai-screenshot/`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`High-Priority Directives`}),`
Пользовательские директивы из файла `,c.jsx(n.code,{children:`ai-instruction.md`}),` (если файл присутствует в корне проекта), переопределяющие любые базовые правила с наивысшим приоритетом.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Mandatory Final Self-Audit`}),`
Чек-лист обязательного финального самоаудита перед завершением задачи.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-фрагмента-ai-promptmd`,children:`Пример фрагмента ai-prompt.md`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-markdown`,children:`# System Role: AI Coding Assistant & Project Analyzer
Consolidated documentation, architectural guidelines, and mandatory rules for the project.

## Global Code Implementation Rules
### Global Development Principles (AI Code Promise)
0. Mandatory Deep Study (CHRONOLOGICAL GUARD):
   - Step 1: Read root ai-prompt.md and study library descriptions.
   - Step 2: Read/create local ai-memory.md strictly in current package root.
   - Step 3: Study ai-types.md via search BEFORE writing code.
   - Step 4: Study ai-developer.md when directly modifying package code.
1. "Copy-Paste Ready": Generate complete runnable files. No placeholders.
2. Zero Hallucinations: Strictly use package.json dependencies.
3. Uncompromising TS: No any. Interfaces for all I/O.

# @dxtmisha/d1
## Project location: Root directory
The project is located at: 'node_modules/@dxtmisha/d1'.

## Package Description & Module Overview
This package provides a comprehensive collection of Vue 3 UI components and design system utilities built on top of constructor primitives.

Key Capabilities: UI Components, Form Controls, Navigation Elements, Layout Containers, Data Display

## Mandatory Rules
You MUST evaluate whether your task relates to any of the following topics:
- 'node_modules/@dxtmisha/d1/ai-resources/d1-color-tokens-palettes-and-dark-mode.md': D1 color tokens, palettes, dark-mode scopes, and utility classes.
- 'node_modules/@dxtmisha/d1/ai-resources/d1-sizing-spacing-grid-and-border-radius-tokens.md': D1 sizing, spacing, grid, and border-radius tokens.

## Package Type Definitions (Must Read in Full When Working with Package)
'node_modules/@dxtmisha/d1/ai-types.md'

## Component Visual References (Screenshots)
- 'node_modules/@dxtmisha/d1/ai-screenshot/screenshot-8_1.webp'
`})}),`
`,c.jsx(n.h2,{id:`запуск-генерации`,children:`Запуск генерации`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Через npm-скрипт:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run prompt
`})}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Через CLI npx:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-prompt
`})}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`С генерацией ресурсов MCP (Model Context Protocol):`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-prompt --mcp
`})}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};