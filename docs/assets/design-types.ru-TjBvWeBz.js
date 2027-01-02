import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-types - Генератор определений типов для ИИ`}),`
`,c.jsx(t.h1,{id:`dxt-types`,children:`dxt-types`}),`
`,c.jsxs(t.p,{children:[`Команда `,c.jsx(t.code,{children:`dxt-types`}),` собирает, очищает и сжимает файлы деклараций TypeScript (`,c.jsx(t.code,{children:`.d.ts`}),`) в оптимизированный для ИИ справочник типов. Она отфильтровывает внутренние детали реализации и использует ИИ для генерации инструкций разработчика.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обработка деклараций`}),`: Рекурсивно собирает файлы `,c.jsx(t.code,{children:`.d.ts`}),` из папки вывода сборки (например, `,c.jsx(t.code,{children:`dist/`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Фильтрация инкапсуляции`}),`: Автоматически удаляет приватные, защищённые (protected) и неэкспортируемые члены, оставляя только публичный интерфейс (API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Оптимизация для ИИ`}),`: Использует ИИ-модель для очистки комментариев и создания компактного, экономичного по токенам файла `,c.jsx(t.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Создание технического описания`}),`: Запрашивает у ИИ структурированное руководство по возможностям библиотеки и сохраняет его в `,c.jsx(t.code,{children:`ai-developer.md`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сканирование деклараций`}),`: Скрипт обходит целевую папку сборки в поисках файлов `,c.jsx(t.code,{children:`.d.ts`}),`, игнорируя декларации Vue-компонентов и вики.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Объединение кода`}),`: Соединяет все подходящие файлы в единый текстовый поток в памяти.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Очистка с помощью ИИ (API)`}),`: Отправляет текст ИИ для удаления комментариев, импортов, скрытых методов и сжатия структуры.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение типов`}),`: Записывает очищенные типы в `,c.jsx(t.code,{children:`ai-types.md`}),` вместе с правилами использования экспортов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Создание описания`}),`: Заставляет ИИ написать техническое резюме библиотеки и сохраняет его в файл `,c.jsx(t.code,{children:`ai-developer.md`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsxs(t.p,{children:[`Запустите сборщик типов через `,c.jsx(t.code,{children:`npx`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-types
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--prompts`}),` (`,c.jsx(t.code,{children:`-p`}),`) (Необязательно): Входная директория с файлами промптов. По умолчанию `,c.jsx(t.code,{children:`ai-resources`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--dir`}),` (`,c.jsx(t.code,{children:`-d`}),`) (Необязательно): Входная директория с файлами деклараций. По умолчанию — временная директория компиляции (`,c.jsx(t.code,{children:`ai-types-temp`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--dist`}),` (Необязательно): Выходная директория со скомпилированными файлами JavaScript. По умолчанию `,c.jsx(t.code,{children:`dist`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Выполните `,c.jsx(t.code,{children:`npx dxt-types --help`}),`, чтобы вывести полный список доступных опций.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};