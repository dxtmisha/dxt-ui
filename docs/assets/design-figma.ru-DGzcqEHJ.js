import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-figma-layout - Интеграция макетов Figma`}),`
`,c.jsx(n.h1,{id:`dxt-figma-layout`,children:`dxt-figma-layout`}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`dxt-figma-layout`}),` предоставляет интерфейс командной строки (CLI) для получения структуры макетов и изображений компонентов напрямую из Figma. Под капотом она использует оркестратор `,c.jsx(n.code,{children:`DesignFigma`}),` и клиент `,c.jsx(n.code,{children:`FigmaApi`}),` для извлечения векторных SVG-ресурсов на основе переданных ключей файлов и идентификаторов узлов (Node ID).`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внимание`}),`: Для выполнения этой команды и извлечения макетов строго требуется наличие корпоративной подписки Figma (Figma Enterprise или Organization).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое получение изображений`}),`: Извлекает векторные макеты из файлов Figma в чистом формате SVG.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Конфигурационная аутентификация`}),`: Автоматически извлекает токен доступа Figma API из системных конфигураций.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкая поддержка опций`}),`: Позволяет динамически нацеливаться на конкретные файлы и узлы через опции командной строки.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsx(n.p,{children:`Процесс интеграции макетов автоматизирует извлечение ресурсов:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsx(n.li,{children:`Скрипт считывает ключ файла Figma и необязательный идентификатор узла, переданные через опции командной строки.`}),`
`,c.jsxs(n.li,{children:[`Он инициализирует контроллер `,c.jsx(n.code,{children:`DesignFigma`}),`, передавая целевые параметры вместе с автоматически определенным системным токеном Figma.`]}),`
`,c.jsxs(n.li,{children:[`Внутренний клиент `,c.jsx(n.code,{children:`FigmaApi`}),` отправляет безопасный HTTP-запрос к эндпоинту `,c.jsx(n.code,{children:`fileImages`}),` Figma, запрашивая узлы в формате SVG с сохранением исходных идентификаторов.`]}),`
`,c.jsx(n.li,{children:`Он получает карту сопоставления изображений с URL-адресами сгенерированных ресурсов и выводит итоговый JSON-объект прямо в консоль.`}),`
`]}),`
`,c.jsx(n.h2,{id:`настройка-и-запуск`,children:`Настройка и запуск`}),`
`,c.jsx(n.p,{children:`Для работы интегратора макетов не требуется сложная предварительная настройка. Перед запуском убедитесь, что ваш API-токен Figma настроен в системной среде или файле конфигурации.`}),`
`,c.jsx(n.p,{children:`Чтобы получить изображения макетов, выполните команду, передав ключ файла Figma и идентификатор узла через опции:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-figma-layout --file abc123xyz456 --node 1-24
`})}),`
`,c.jsx(n.h2,{id:`опции-cli`,children:`Опции CLI`}),`
`,c.jsx(n.p,{children:`Команда принимает две именованные опции:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--file`}),` (`,c.jsx(n.code,{children:`-f`}),`): Уникальный идентификатор файла Figma (обычно находится в URL-адресе файла Figma).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--node`}),` (`,c.jsx(n.code,{children:`-n`}),`): Конкретный идентификатор узла внутри файла (например, `,c.jsx(n.code,{children:`1-24`}),` или `,c.jsx(n.code,{children:`1:24`}),`) для извлечения.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Выполните `,c.jsx(n.code,{children:`npx dxt-figma-layout --help`}),`, чтобы вывести полный список доступных опций.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};