import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-wiki-storm - Генератор метаданных WebStorm IDE`}),`
`,c.jsx(t.h1,{id:`dxt-wiki-storm`,children:`dxt-wiki-storm`}),`
`,c.jsxs(t.p,{children:[`Команда `,c.jsx(t.code,{children:`dxt-wiki-storm`}),` генерирует файл `,c.jsx(t.code,{children:`web-types.json`}),` в папке сборки. Этот файл содержит метаданные о тегах, атрибутах, свойствах и событиях компонентов для JetBrains IDE (таких как WebStorm и IntelliJ IDEA), что активирует полноценное автозаполнение (IntelliSense) и всплывающие подсказки.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция с JetBrains`}),`: Позволяет редакторам семейства JetBrains корректно распознавать кастомные Vue-компоненты дизайн-системы и их параметры.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое извлечение метаданных`}),`: Обходит все активные компоненты библиотеки для сбора информации об их свойствах (props), событиях (events) и слотах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартная схема`}),`: Формирует данные в строгом соответствии с официальной схемой Web-Types.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка контекста`}),`: Скрипт считывает `,c.jsx(t.code,{children:`package.json`}),` проекта для получения имени и версии пакета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сбор компонентов`}),`: Обходит список всех зарегистрированных компонентов дизайн-системы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Анализ API`}),`: Для каждого компонента запускает инспектор, считывающий его свойства, события и описания.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Формирование JSON`}),`: Объединяет собранные данные в структуру вклада (contributions) Web-Types.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Запись файла`}),`: Сохраняет готовый файл в директорию сборки (по умолчанию `,c.jsx(t.code,{children:`dist/web-types.json`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsxs(t.p,{children:[`Запустите генератор метаданных через `,c.jsx(t.code,{children:`npx`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-wiki-storm
`})}),`
`,c.jsxs(t.p,{children:[`Команда не принимает опций; директория вывода определяется конфигурацией сборки (по умолчанию `,c.jsx(t.code,{children:`dist`}),`).`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};