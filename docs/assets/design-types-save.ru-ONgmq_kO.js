import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-types-save - Сохранение определений типов для ИИ`}),`
`,c.jsx(n.h1,{id:`dxt-types-save`,children:`dxt-types-save`}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`dxt-types-save`}),` собирает и сохраняет оптимизированные для ИИ определения типов TypeScript из предварительно обработанных файлов списка без повторного вызова моделей ИИ. Она обеспечивает быструю генерацию справочника типов, проверяет наличие руководства разработчика и компилирует ресурсы для MCP-сервера.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Быстрое локальное сохранение`}),`: Объединяет обработанные декларации из директории `,c.jsx(n.code,{children:`ai-types-list`}),` без расхода токенов и сетевых запросов к API ИИ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Восстановление описания из кэша`}),`: Всегда берет текст для `,c.jsx(n.code,{children:`ai-description.md`}),` из кэша `,c.jsx(n.code,{children:`ai-types-list/ai-description.md`}),` без вызова ИИ; если кэш отсутствует, запускает генерацию через ИИ (при наличии конфигурации).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Компиляция MCP-ресурсов`}),`: Формирует ресурсы и метаданные протокола MCP (Model Context Protocol).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Чтение готового списка`}),`: Считывает подготовленные определения типов из директории `,c.jsx(n.code,{children:`ai-types-list`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Сборка `,c.jsx(n.code,{children:`ai-types.md`})]}),`: Объединяет и сохраняет итоговый оптимизированный справочник типов TypeScript для ИИ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Восстановление описания`}),`: Восстанавливает `,c.jsx(n.code,{children:`ai-description.md`}),` из кэша `,c.jsx(n.code,{children:`ai-types-list/ai-description.md`}),`, а при отсутствии файла в кэше генерирует его через ИИ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сборка конфигурации MCP`}),`: Вызывает `,c.jsx(n.code,{children:`DesignTypesMcp`}),` для формирования ресурсов MCP.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsxs(n.p,{children:[`Запустите сохранение типов через `,c.jsx(n.code,{children:`npx`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types-save
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--prompts`}),` (`,c.jsx(n.code,{children:`-p`}),`) (Необязательно): Входная директория с файлами промптов. По умолчанию `,c.jsx(n.code,{children:`ai-resources`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--dir`}),` (`,c.jsx(n.code,{children:`-d`}),`) (Необязательно): Входная директория с файлами деклараций. По умолчанию — временная директория компиляции (`,c.jsx(n.code,{children:`ai-types-temp`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--dist`}),` (Необязательно): Выходная директория со скомпилированными файлами JavaScript. По умолчанию `,c.jsx(n.code,{children:`dist`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Выполните `,c.jsx(n.code,{children:`npx dxt-types-save --help`}),`, чтобы вывести полный список доступных опций.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};