import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-wiki-storm - Генератор метаданных WebStorm IDE`}),`
`,c.jsx(n.h1,{id:`dxt-wiki-storm`,children:`dxt-wiki-storm`}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`dxt-wiki-storm`}),` генерирует файл `,c.jsx(n.code,{children:`web-types.json`}),` в папке сборки. Этот файл содержит метаданные о тегах, атрибутах, свойствах и событиях компонентов для JetBrains IDE (таких как WebStorm и IntelliJ IDEA), что активирует полноценное автозаполнение (IntelliSense) и всплывающие подсказки.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с JetBrains`}),`: Позволяет редакторам семейства JetBrains корректно распознавать кастомные Vue-компоненты дизайн-системы и их параметры.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое извлечение метаданных`}),`: Обходит все активные компоненты библиотеки для сбора информации об их свойствах (props), событиях (events) и слотах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартная схема`}),`: Формирует данные в строгом соответствии с официальной схемой Web-Types.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка контекста`}),`: Скрипт считывает `,c.jsx(n.code,{children:`package.json`}),` проекта для получения имени и версии пакета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сбор компонентов`}),`: Обходит список всех зарегистрированных компонентов дизайн-системы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Анализ API`}),`: Для каждого компонента запускает инспектор, считывающий его свойства, события и описания.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Формирование JSON`}),`: Объединяет собранные данные в структуру вклада (contributions) Web-Types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Запись файла`}),`: Сохраняет готовый файл в директорию сборки (по умолчанию `,c.jsx(n.code,{children:`dist/web-types.json`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsxs(n.p,{children:[`Запустите генератор метаданных через `,c.jsx(n.code,{children:`npx`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-wiki-storm
`})}),`
`,c.jsxs(n.p,{children:[`Команда не принимает опций; директория вывода определяется конфигурацией сборки (по умолчанию `,c.jsx(n.code,{children:`dist`}),`).`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};