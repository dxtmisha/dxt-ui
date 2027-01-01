import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-library - Генератор точки входа библиотеки`}),`
`,c.jsx(t.h1,{id:`dxt-library`,children:`dxt-library`}),`
`,c.jsxs(t.p,{children:[`Команда `,c.jsx(t.code,{children:`dxt-library`}),` представляет собой CLI-утилиту для генерации консолидированной точки входа (`,c.jsx(t.code,{children:`src/library.ts`}),`) для всей библиотеки UI. Под капотом она использует класс `,c.jsx(t.code,{children:`LibraryExport`}),` для сканирования основных подпапок и динамической компиляции всех экспортов в единый публичный интерфейс.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единая точка входа`}),`: Компилирует несколько директорий в один оптимизированный интерфейс экспорта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Умная обработка модулей`}),`: Автоматически генерирует экспорты со звездочкой для TypeScript-утилит и именованные экспорты для Vue-компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеллектуальная фильтрация`}),`: Исключает файлы юнит-тестов и файлы, помеченные специальной директивой исключения экспорта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция глобальных стилей`}),`: Автоматически включает глобальные стили в сгенерированный файл точки входа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация подбиблиотеки`}),`: Опционально создает дополнительный файл экспорта (`,c.jsx(t.code,{children:`src/library/_library.ts`}),`), содержащий утилиты, composables, классы и типы без Vue-компонентов и стилей.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsx(t.p,{children:`Процесс компиляции точки входа автоматизирует сборку экспортов всех модулей:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Скрипт сканирует указанные исходные поддиректории (`,c.jsx(t.code,{children:`classes`}),`, `,c.jsx(t.code,{children:`components`}),`, `,c.jsx(t.code,{children:`composables`}),`, `,c.jsx(t.code,{children:`functions`}),`, `,c.jsx(t.code,{children:`global`}),`, `,c.jsx(t.code,{children:`types`}),`) с помощью инструментов рекурсивного чтения директорий.`]}),`
`,c.jsxs(t.li,{children:[`Он отфильтровывает файлы юнит-тестов (содержащие `,c.jsx(t.code,{children:`.test.`}),`) и файлы, содержимое которых совпадает с директивой `,c.jsx(t.code,{children:`// export:none`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Для каждого валидного файла TypeScript (`,c.jsx(t.code,{children:`.ts`}),`) он добавляет стандартный экспорт со звездочкой.`]}),`
`,c.jsxs(t.li,{children:[`Для каждого файла Vue SFC (`,c.jsx(t.code,{children:`.vue`}),`) он генерирует импорт и сопоставляет его с именованным экспортом константы для чистого использования.`]}),`
`,c.jsxs(t.li,{children:[`Он проверяет наличие файлов `,c.jsx(t.code,{children:`style.scss`}),` или `,c.jsx(t.code,{children:`style.css`}),` в базовой входной директории и добавляет их импорт в начало файла, если они найдены (если не указан флаг `,c.jsx(t.code,{children:`--no-style`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Он записывает скомпилированный код напрямую в файл `,c.jsx(t.code,{children:`src/library.ts`}),`.`]}),`
`,c.jsxs(t.li,{children:[`При передаче флага `,c.jsx(t.code,{children:`--sub`}),` скрипт дополнительно генерирует файл `,c.jsx(t.code,{children:`src/library/_library.ts`}),`, исключая директорию `,c.jsx(t.code,{children:`components`}),` и стили, с корректными относительными путями импорта.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`настройка-и-запуск`,children:`Настройка и запуск`}),`
`,c.jsx(t.p,{children:`Для запуска генератора точки входа библиотеки не требуется сложных настроек. Скрипт автоматически считывает конфигурации и обрабатывает предустановленные директории экспорта.`}),`
`,c.jsx(t.h3,{id:`опции-cli`,children:`Опции CLI`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--no-style`}),`: Исключает импорт глобальных стилей из сгенерированной библиотеки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--sub`}),`: Генерирует дополнительный файл точки входа подбиблиотеки `,c.jsx(t.code,{children:`src/library/_library.ts`}),` без компонентов и стилей.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`примеры-запуска`,children:`Примеры запуска`}),`
`,c.jsx(t.p,{children:`Стандартная генерация:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-library
`})}),`
`,c.jsx(t.p,{children:`Генерация без подключения стилей:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-library --no-style
`})}),`
`,c.jsx(t.p,{children:`Генерация с дополнительным файлом подбиблиотеки:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-library --sub
`})}),`
`,c.jsx(t.h2,{id:`структура-генерируемых-файлов`,children:`Структура генерируемых файлов`}),`
`,c.jsx(t.p,{children:`После успешного выполнения инструмент создает или обновляет следующие файлы в пакете:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`src/library.ts`}),`: Единая точка входа, содержащая все импорты, именованные экспорты компонентов и экспорты со звездочкой.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`src/library/_library.ts`}),` `,c.jsxs(t.em,{children:[`(опционально, при флаге `,c.jsx(t.code,{children:`--sub`}),`)`]}),`: Точка входа подбиблиотеки без компонентов и стилей, предназначенная для невизуального или легковесного использования.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};