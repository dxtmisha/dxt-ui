import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-types - Генератор определений типов для ИИ`}),`
`,c.jsx(n.h1,{id:`dxt-types`,children:`dxt-types`}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`dxt-types`}),` собирает, очищает и сжимает файлы деклараций TypeScript (`,c.jsx(n.code,{children:`.d.ts`}),`) в оптимизированный для ИИ справочник типов. Она отфильтровывает внутренние детали реализации и использует ИИ для генерации инструкций разработчика.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обработка деклараций`}),`: Рекурсивно собирает файлы `,c.jsx(n.code,{children:`.d.ts`}),` из папки вывода сборки (например, `,c.jsx(n.code,{children:`dist/`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Фильтрация инкапсуляции`}),`: Автоматически удаляет приватные, защищённые (protected) и неэкспортируемые члены, оставляя только публичный интерфейс (API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Оптимизация для ИИ`}),`: Использует ИИ-модель для очистки комментариев и создания компактного, экономичного по токенам файла `,c.jsx(n.code,{children:`ai-types.md`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Создание технического описания`}),`: Запрашивает у ИИ структурированное руководство по возможностям библиотеки и сохраняет его в `,c.jsx(n.code,{children:`ai-developer.md`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сканирование деклараций`}),`: Скрипт обходит целевую папку сборки в поисках файлов `,c.jsx(n.code,{children:`.d.ts`}),`, игнорируя декларации Vue-компонентов и вики.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Объединение кода`}),`: Соединяет все подходящие файлы в единый текстовый поток в памяти.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Очистка с помощью ИИ (API)`}),`: Отправляет текст ИИ для удаления комментариев, импортов, скрытых методов и сжатия структуры.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение типов`}),`: Записывает очищенные типы в `,c.jsx(n.code,{children:`ai-types.md`}),` вместе с правилами использования экспортов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Создание описания`}),`: Заставляет ИИ написать техническое резюме библиотеки и сохраняет его в файл `,c.jsx(n.code,{children:`ai-developer.md`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsxs(n.p,{children:[`Запустите сборщик типов через `,c.jsx(n.code,{children:`npx`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-types
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--prompts`}),` (`,c.jsx(n.code,{children:`-p`}),`) (Необязательно): Входная директория с файлами промптов. По умолчанию `,c.jsx(n.code,{children:`ai-resources`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--dir`}),` (`,c.jsx(n.code,{children:`-d`}),`) (Необязательно): Входная директория с файлами деклараций. По умолчанию — временная директория компиляции (`,c.jsx(n.code,{children:`ai-types-temp`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--dist`}),` (Необязательно): Выходная директория со скомпилированными файлами JavaScript. По умолчанию `,c.jsx(n.code,{children:`dist`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Выполните `,c.jsx(n.code,{children:`npx dxt-types --help`}),`, чтобы вывести полный список доступных опций.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};