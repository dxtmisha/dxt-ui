import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryExport - Генератор экспорта`}),`
`,c.jsx(t.h1,{id:`класс-libraryexport`,children:`Класс LibraryExport`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`LibraryExport`}),` отвечает за агрегацию и генерацию файлов экспорта для библиотеки. Он сканирует назначенные подпапки на наличие файлов TypeScript и Vue, автоматически компилируя все экспорты в единый публичный интерфейс для упрощения последующих импортов. Также класс поддерживает создание облегченной подбиблиотеки без компонентов и стилей.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация единого экспорта`}),` — Создает комплексную публичную точку входа для всех компонентов, composables, функций и классов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Умное обнаружение модулей`}),` — Автоматически применяет стандартные экспорты со звездочкой (`,c.jsx(t.code,{children:`export *`}),`) для TypeScript-утилит и создает именованные экспорты для Vue SFC компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция стилей`}),` — Автоматически проверяет наличие и интегрирует глобальные таблицы стилей CSS или SCSS с возможностью их отключения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка подбиблиотеки`}),` — Генерирует дополнительную точку входа без компонентов и стилей (`,c.jsx(t.code,{children:`src/library/_library.ts`}),`) для использования логики в headless-режиме.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеллектуальная фильтрация`}),` — Исключает файлы юнит-тестов (`,c.jsx(t.code,{children:`.test.`}),`) и модули, помеченные специальной директивой `,c.jsx(t.code,{children:`// export:none`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Инициализируйте и запустите генератор экспорта с помощью метода `,c.jsx(t.code,{children:`make`}),`. В конструктор можно передать флаги включения стилей и создания подбиблиотеки:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryExport } from '@dxtmisha/scripts'

// Стандартный экспорт (со стилями, только основная библиотека)
const generator = new LibraryExport()
generator.make()

// Экспорт без подключения стилей
const noStyleGenerator = new LibraryExport(false)
noStyleGenerator.make()

// Экспорт основной библиотеки и дополнительной подбиблиотеки
const fullGenerator = new LibraryExport(true, true)
fullGenerator.make()
`})}),`
`,c.jsx(t.h3,{id:`параметры-конструктора`,children:`Параметры конструктора`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`style: boolean = true`}),` — Подключать ли глобальные таблицы стилей в сгенерированный экспорт.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sub: boolean = false`}),` — Генерировать ли дополнительный файл подбиблиотеки (`,c.jsx(t.code,{children:`src/library/_library.ts`}),`) без компонентов и стилей.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`основное-выполнение`,children:`Основное выполнение`}),`
`,c.jsx(t.h4,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsxs(t.p,{children:[`Запускает компиляцию библиотеки и генерацию точки входа. Метод сканирует все настроенные поддиректории, собирает подходящие файлы, отфильтровывает тесты и файлы с признаком `,c.jsx(t.code,{children:`export:none`}),`, а затем записывает сгенерированные инструкции импорта и экспорта в файл `,c.jsx(t.code,{children:`UI_DIRS_FILE_EXPORT`}),` (`,c.jsx(t.code,{children:`src/library.ts`}),`). Если включена генерация подбиблиотеки (`,c.jsx(t.code,{children:`isSub() === true`}),`), метод дополнительно компилирует и записывает `,c.jsx(t.code,{children:`UI_DIRS_FILE_EXPORT_SUB`}),` (`,c.jsx(t.code,{children:`src/library/_library.ts`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Параметры отсутствуют.`}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`}),` — Модифицирует целевые файлы в файловой системе и выводит логи в консоль.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { LibraryExport } from '@dxtmisha/scripts'

new LibraryExport(true, true).make()
`})}),`
`,c.jsx(t.h3,{id:`вспомогательные-методы`,children:`Вспомогательные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPath(directory: string): string[]`}),` — Возвращает компоненты пути к директории на основе `,c.jsx(t.code,{children:`UI_DIR_IN`}),` и указанного имени директории.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isExport(path: string | string[]): boolean`}),` — Проверяет, подходит ли путь к файлу для экспорта, убеждаясь, что это не файл теста и он не совпадает с шаблоном `,c.jsx(t.code,{children:`UI_FLAG_NOT_EXPORT`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isStyle(): boolean`}),` — Проверяет, нужно ли подключать стили в экспорт.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSub(): boolean`}),` — Проверяет, нужно ли генерировать файл подбиблиотеки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDirectory(): LibraryFiles`}),` — Рекурсивно собирает все индексируемые файлы внутри настроенных папок экспорта и агрегирует их.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(name: string): string`}),` — Преобразует первый символ имени директории в верхний регистр для стандартизации комментариев в сгенерированном файле.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFile(path: string | string[]): string`}),` — Считывает содержимое файла по указанному пути из файловой системы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initFile(isSub?: boolean): string`}),` — Формирует необработанное содержимое выходного файла библиотеки, включая импорты, настройку стилей, а также wildcard и именованные экспорты. При `,c.jsx(t.code,{children:`isSub = true`}),` компоненты и стили исключаются, а относительные пути корректируются.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initStyles(): string`}),` — Генерирует импорты для глобальных таблиц стилей (`,c.jsx(t.code,{children:`style.scss`}),` или `,c.jsx(t.code,{children:`style.css`}),`), если они присутствуют в корне исходной директории и `,c.jsx(t.code,{children:`isStyle()`}),` возвращает `,c.jsx(t.code,{children:`true`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`зависимости-и-конфигурации`,children:`Зависимости и конфигурации`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`LibraryExport`}),` взаимодействует с несколькими глобальными конфигурациями для выполнения генерации:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`UI_DIRS_LIST_EXPORT`}),` — Указывает активные папки, которые рекурсивно сканируются на наличие экспортов (`,c.jsx(t.code,{children:`classes`}),`, `,c.jsx(t.code,{children:`components`}),`, `,c.jsx(t.code,{children:`composables`}),`, `,c.jsx(t.code,{children:`functions`}),`, `,c.jsx(t.code,{children:`global`}),`, `,c.jsx(t.code,{children:`types`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`UI_DIRS_FILE_EXPORT`}),` — Задает путь назначения скомпилированного файла библиотеки (`,c.jsx(t.code,{children:`src/library.ts`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`UI_DIRS_FILE_EXPORT_SUB`}),` — Задает путь назначения файла подбиблиотеки без компонентов и стилей (`,c.jsx(t.code,{children:`src/library/_library.ts`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`UI_DIRS_LIBRARY`}),` — Путь к директории хранения сгенерированных файлов библиотеки (`,c.jsx(t.code,{children:`src/library`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`UI_DIR_IN`}),` — Идентифицирует корневую директорию исходного кода, содержащую модули (`,c.jsx(t.code,{children:`src`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`UI_FLAG_NOT_EXPORT`}),` — Содержит регулярное выражение, соответствующее директиве исключения экспорта (`,c.jsx(t.code,{children:`/\\/\\/ *export:none/`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};