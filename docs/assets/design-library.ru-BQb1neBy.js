import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-library - Генератор точки входа библиотеки`}),`
`,c.jsx(n.h1,{id:`dxt-library`,children:`dxt-library`}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`dxt-library`}),` представляет собой CLI-утилиту для генерации консолидированной точки входа (`,c.jsx(n.code,{children:`src/library.ts`}),`) для всей библиотеки UI. Под капотом она использует класс `,c.jsx(n.code,{children:`LibraryExport`}),` для сканирования основных подпапок и динамической компиляции всех экспортов в единый публичный интерфейс.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единая точка входа`}),`: Компилирует несколько директорий в один оптимизированный интерфейс экспорта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Умная обработка модулей`}),`: Автоматически генерирует экспорты со звездочкой для TypeScript-утилит и именованные экспорты для Vue-компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеллектуальная фильтрация`}),`: Исключает файлы юнит-тестов и файлы, помеченные специальной директивой исключения экспорта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция глобальных стилей`}),`: Автоматически включает глобальные стили в сгенерированный файл точки входа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация подбиблиотеки`}),`: Опционально создает дополнительный файл экспорта (`,c.jsx(n.code,{children:`src/library/_library.ts`}),`), содержащий утилиты, composables, классы и типы без Vue-компонентов и стилей.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsx(n.p,{children:`Процесс компиляции точки входа автоматизирует сборку экспортов всех модулей:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Скрипт сканирует указанные исходные поддиректории (`,c.jsx(n.code,{children:`classes`}),`, `,c.jsx(n.code,{children:`components`}),`, `,c.jsx(n.code,{children:`composables`}),`, `,c.jsx(n.code,{children:`functions`}),`, `,c.jsx(n.code,{children:`global`}),`, `,c.jsx(n.code,{children:`types`}),`) с помощью инструментов рекурсивного чтения директорий.`]}),`
`,c.jsxs(n.li,{children:[`Он отфильтровывает файлы юнит-тестов (содержащие `,c.jsx(n.code,{children:`.test.`}),`) и файлы, содержимое которых совпадает с директивой `,c.jsx(n.code,{children:`// export:none`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Для каждого валидного файла TypeScript (`,c.jsx(n.code,{children:`.ts`}),`) он добавляет стандартный экспорт со звездочкой.`]}),`
`,c.jsxs(n.li,{children:[`Для каждого файла Vue SFC (`,c.jsx(n.code,{children:`.vue`}),`) он генерирует импорт и сопоставляет его с именованным экспортом константы для чистого использования.`]}),`
`,c.jsxs(n.li,{children:[`Он проверяет наличие файлов `,c.jsx(n.code,{children:`style.scss`}),` или `,c.jsx(n.code,{children:`style.css`}),` в базовой входной директории и добавляет их импорт в начало файла, если они найдены (если не указан флаг `,c.jsx(n.code,{children:`--no-style`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Он записывает скомпилированный код напрямую в файл `,c.jsx(n.code,{children:`src/library.ts`}),`.`]}),`
`,c.jsxs(n.li,{children:[`При передаче флага `,c.jsx(n.code,{children:`--sub`}),` скрипт дополнительно генерирует файл `,c.jsx(n.code,{children:`src/library/_library.ts`}),`, исключая директорию `,c.jsx(n.code,{children:`components`}),` и стили, с корректными относительными путями импорта.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`настройка-и-запуск`,children:`Настройка и запуск`}),`
`,c.jsx(n.p,{children:`Для запуска генератора точки входа библиотеки не требуется сложных настроек. Скрипт автоматически считывает конфигурации и обрабатывает предустановленные директории экспорта.`}),`
`,c.jsx(n.h3,{id:`опции-cli`,children:`Опции CLI`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--no-style`}),`: Исключает импорт глобальных стилей из сгенерированной библиотеки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--sub`}),`: Генерирует дополнительный файл точки входа подбиблиотеки `,c.jsx(n.code,{children:`src/library/_library.ts`}),` без компонентов и стилей.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`примеры-запуска`,children:`Примеры запуска`}),`
`,c.jsx(n.p,{children:`Стандартная генерация:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-library
`})}),`
`,c.jsx(n.p,{children:`Генерация без подключения стилей:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-library --no-style
`})}),`
`,c.jsx(n.p,{children:`Генерация с дополнительным файлом подбиблиотеки:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-library --sub
`})}),`
`,c.jsx(n.h2,{id:`структура-генерируемых-файлов`,children:`Структура генерируемых файлов`}),`
`,c.jsx(n.p,{children:`После успешного выполнения инструмент создает или обновляет следующие файлы в пакете:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`src/library.ts`}),`: Единая точка входа, содержащая все импорты, именованные экспорты компонентов и экспорты со звездочкой.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`src/library/_library.ts`}),` `,c.jsxs(n.em,{children:[`(опционально, при флаге `,c.jsx(n.code,{children:`--sub`}),`)`]}),`: Точка входа подбиблиотеки без компонентов и стилей, предназначенная для невизуального или легковесного использования.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};