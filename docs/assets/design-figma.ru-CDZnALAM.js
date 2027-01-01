import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-figma-layout - Интеграция макетов Figma`}),`
`,c.jsx(t.h1,{id:`dxt-figma-layout`,children:`dxt-figma-layout`}),`
`,c.jsxs(t.p,{children:[`Команда `,c.jsx(t.code,{children:`dxt-figma-layout`}),` предоставляет интерфейс командной строки (CLI) для получения структуры макетов и изображений компонентов напрямую из Figma. Под капотом она использует оркестратор `,c.jsx(t.code,{children:`DesignFigma`}),` и клиент `,c.jsx(t.code,{children:`FigmaApi`}),` для извлечения векторных SVG-ресурсов на основе переданных ключей файлов и идентификаторов узлов (Node ID).`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внимание`}),`: Для выполнения этой команды и извлечения макетов строго требуется наличие корпоративной подписки Figma (Figma Enterprise или Organization).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое получение изображений`}),`: Извлекает векторные макеты из файлов Figma в чистом формате SVG.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Конфигурационная аутентификация`}),`: Автоматически извлекает токен доступа Figma API из системных конфигураций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкая поддержка опций`}),`: Позволяет динамически нацеливаться на конкретные файлы и узлы через опции командной строки.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsx(t.p,{children:`Процесс интеграции макетов автоматизирует извлечение ресурсов:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsx(t.li,{children:`Скрипт считывает ключ файла Figma и необязательный идентификатор узла, переданные через опции командной строки.`}),`
`,c.jsxs(t.li,{children:[`Он инициализирует контроллер `,c.jsx(t.code,{children:`DesignFigma`}),`, передавая целевые параметры вместе с автоматически определенным системным токеном Figma.`]}),`
`,c.jsxs(t.li,{children:[`Внутренний клиент `,c.jsx(t.code,{children:`FigmaApi`}),` отправляет безопасный HTTP-запрос к эндпоинту `,c.jsx(t.code,{children:`fileImages`}),` Figma, запрашивая узлы в формате SVG с сохранением исходных идентификаторов.`]}),`
`,c.jsx(t.li,{children:`Он получает карту сопоставления изображений с URL-адресами сгенерированных ресурсов и выводит итоговый JSON-объект прямо в консоль.`}),`
`]}),`
`,c.jsx(t.h2,{id:`настройка-и-запуск`,children:`Настройка и запуск`}),`
`,c.jsx(t.p,{children:`Для работы интегратора макетов не требуется сложная предварительная настройка. Перед запуском убедитесь, что ваш API-токен Figma настроен в системной среде или файле конфигурации.`}),`
`,c.jsx(t.p,{children:`Чтобы получить изображения макетов, выполните команду, передав ключ файла Figma и идентификатор узла через опции:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-figma-layout --file abc123xyz456 --node 1-24
`})}),`
`,c.jsx(t.h2,{id:`опции-cli`,children:`Опции CLI`}),`
`,c.jsx(t.p,{children:`Команда принимает две именованные опции:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--file`}),` (`,c.jsx(t.code,{children:`-f`}),`): Уникальный идентификатор файла Figma (обычно находится в URL-адресе файла Figma).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--node`}),` (`,c.jsx(t.code,{children:`-n`}),`): Конкретный идентификатор узла внутри файла (например, `,c.jsx(t.code,{children:`1-24`}),` или `,c.jsx(t.code,{children:`1:24`}),`) для извлечения.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Выполните `,c.jsx(t.code,{children:`npx dxt-figma-layout --help`}),`, чтобы вывести полный список доступных опций.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};