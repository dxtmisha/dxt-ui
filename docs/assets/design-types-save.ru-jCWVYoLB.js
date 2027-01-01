import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-types-save - Сохранение определений типов для ИИ`}),`
`,c.jsx(t.h1,{id:`dxt-types-save`,children:`dxt-types-save`}),`
`,c.jsxs(t.p,{children:[`Команда `,c.jsx(t.code,{children:`dxt-types-save`}),` собирает и сохраняет оптимизированные для ИИ определения типов TypeScript из предварительно обработанных файлов списка без повторного вызова моделей ИИ. Она обеспечивает быструю генерацию справочника типов, проверяет наличие руководства разработчика и компилирует ресурсы для MCP-сервера.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Быстрое локальное сохранение`}),`: Объединяет обработанные декларации из директории `,c.jsx(t.code,{children:`ai-types-list`}),` без расхода токенов и сетевых запросов к API ИИ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Восстановление описания из кэша`}),`: Всегда берет текст для `,c.jsx(t.code,{children:`ai-description.md`}),` из кэша `,c.jsx(t.code,{children:`ai-types-list/ai-description.md`}),` без вызова ИИ; если кэш отсутствует, запускает генерацию через ИИ (при наличии конфигурации).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Компиляция MCP-ресурсов`}),`: Формирует ресурсы и метаданные протокола MCP (Model Context Protocol).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Чтение готового списка`}),`: Считывает подготовленные определения типов из директории `,c.jsx(t.code,{children:`ai-types-list`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Сборка `,c.jsx(t.code,{children:`ai-types.md`})]}),`: Объединяет и сохраняет итоговый оптимизированный справочник типов TypeScript для ИИ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Восстановление описания`}),`: Восстанавливает `,c.jsx(t.code,{children:`ai-description.md`}),` из кэша `,c.jsx(t.code,{children:`ai-types-list/ai-description.md`}),`, а при отсутствии файла в кэше генерирует его через ИИ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сборка конфигурации MCP`}),`: Вызывает `,c.jsx(t.code,{children:`DesignTypesMcp`}),` для формирования ресурсов MCP.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsxs(t.p,{children:[`Запустите сохранение типов через `,c.jsx(t.code,{children:`npx`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-types-save
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--prompts`}),` (`,c.jsx(t.code,{children:`-p`}),`) (Необязательно): Входная директория с файлами промптов. По умолчанию `,c.jsx(t.code,{children:`ai-resources`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--dir`}),` (`,c.jsx(t.code,{children:`-d`}),`) (Необязательно): Входная директория с файлами деклараций. По умолчанию — временная директория компиляции (`,c.jsx(t.code,{children:`ai-types-temp`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--dist`}),` (Необязательно): Выходная директория со скомпилированными файлами JavaScript. По умолчанию `,c.jsx(t.code,{children:`dist`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Выполните `,c.jsx(t.code,{children:`npx dxt-types-save --help`}),`, чтобы вывести полный список доступных опций.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};