import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-prompt - Консолидированный генератор промптов ИИ`}),`
`,c.jsx(n.h1,{id:`dxt-prompt`,children:`dxt-prompt`}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`dxt-prompt`}),` генерирует консолидированный файл системных инструкций ИИ `,c.jsx(n.code,{children:`ai-prompt.md`}),` в корне проекта. Этот файл объединяет все руководства по коду, стандарты BEM-классов, правила SCSS и архитектуру Vue-компонентов для тонкой настройки ИИ-ассистентов.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованные руководства`}),`: Объединяет все глобальные и специфические для компонентов инструкции в один файл.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое сканирование`}),`: Рекурсивно сканирует настроенные директории модулей для сбора локальных правил и определений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартизация правил`}),`: Склеивает шаблоны промптов для Vue и общих принципов разработки, гарантируя строгое следование стандартам проекта.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сканирование папок`}),`: Скрипт обходит директории, указанные в конфигурации проекта (например, модули в `,c.jsx(n.code,{children:`src/`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сбор промптов`}),`: Извлекает локальные файлы правил и системные инструкции.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сборка контекста`}),`: Объединяет глобальные требования, правила разработки Vue и другие высокоприоритетные инструкции в структурированный шаблон.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение файла`}),`: Записывает итоговый результат в файл `,c.jsx(n.code,{children:`ai-prompt.md`}),` в корне репозитория.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsxs(n.p,{children:[`Запустите генератор промптов через `,c.jsx(n.code,{children:`npx`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-prompt
`})}),`
`,c.jsxs(n.p,{children:[`Команда автоматически обновит или создаст файл `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Чтобы дополнительно сгенерировать конфигурационные файлы MCP, добавьте опцию `,c.jsx(n.code,{children:`--mcp`}),` (`,c.jsx(n.code,{children:`-m`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-prompt --mcp
`})}),`
`,c.jsxs(n.p,{children:[`Выполните `,c.jsx(n.code,{children:`npx dxt-prompt --help`}),`, чтобы вывести полный список доступных опций.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};