import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-prompt - Консолидированный генератор промптов ИИ`}),`
`,c.jsx(t.h1,{id:`dxt-prompt`,children:`dxt-prompt`}),`
`,c.jsxs(t.p,{children:[`Команда `,c.jsx(t.code,{children:`dxt-prompt`}),` генерирует консолидированный файл системных инструкций ИИ `,c.jsx(t.code,{children:`ai-prompt.md`}),` в корне проекта. Этот файл объединяет все руководства по коду, стандарты BEM-классов, правила SCSS и архитектуру Vue-компонентов для тонкой настройки ИИ-ассистентов.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованные руководства`}),`: Объединяет все глобальные и специфические для компонентов инструкции в один файл.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое сканирование`}),`: Рекурсивно сканирует настроенные директории модулей для сбора локальных правил и определений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартизация правил`}),`: Склеивает шаблоны промптов для Vue и общих принципов разработки, гарантируя строгое следование стандартам проекта.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сканирование папок`}),`: Скрипт обходит директории, указанные в конфигурации проекта (например, модули в `,c.jsx(t.code,{children:`src/`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сбор промптов`}),`: Извлекает локальные файлы правил и системные инструкции.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сборка контекста`}),`: Объединяет глобальные требования, правила разработки Vue и другие высокоприоритетные инструкции в структурированный шаблон.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение файла`}),`: Записывает итоговый результат в файл `,c.jsx(t.code,{children:`ai-prompt.md`}),` в корне репозитория.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsxs(t.p,{children:[`Запустите генератор промптов через `,c.jsx(t.code,{children:`npx`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-prompt
`})}),`
`,c.jsxs(t.p,{children:[`Команда автоматически обновит или создаст файл `,c.jsx(t.code,{children:`ai-prompt.md`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Чтобы дополнительно сгенерировать конфигурационные файлы MCP, добавьте опцию `,c.jsx(t.code,{children:`--mcp`}),` (`,c.jsx(t.code,{children:`-m`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-prompt --mcp
`})}),`
`,c.jsxs(t.p,{children:[`Выполните `,c.jsx(t.code,{children:`npx dxt-prompt --help`}),`, чтобы вывести полный список доступных опций.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};