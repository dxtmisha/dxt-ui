import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/LibraryExport - Генератор экспорта`}),`
`,c.jsx(n.h1,{id:`класс-libraryexport`,children:`Класс LibraryExport`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`LibraryExport`}),` отвечает за агрегацию и генерацию файлов экспорта для библиотеки. Он сканирует назначенные подпапки на наличие файлов TypeScript и Vue, автоматически компилируя все экспорты в единый публичный интерфейс для упрощения последующих импортов. Также класс поддерживает создание облегченной подбиблиотеки без компонентов и стилей.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация единого экспорта`}),` — Создает комплексную публичную точку входа для всех компонентов, composables, функций и классов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Умное обнаружение модулей`}),` — Автоматически применяет стандартные экспорты со звездочкой (`,c.jsx(n.code,{children:`export *`}),`) для TypeScript-утилит и создает именованные экспорты для Vue SFC компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция стилей`}),` — Автоматически проверяет наличие и интегрирует глобальные таблицы стилей CSS или SCSS с возможностью их отключения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка подбиблиотеки`}),` — Генерирует дополнительную точку входа без компонентов и стилей (`,c.jsx(n.code,{children:`src/library/_library.ts`}),`) для использования логики в headless-режиме.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеллектуальная фильтрация`}),` — Исключает файлы юнит-тестов (`,c.jsx(n.code,{children:`.test.`}),`) и модули, помеченные специальной директивой `,c.jsx(n.code,{children:`// export:none`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Инициализируйте и запустите генератор экспорта с помощью метода `,c.jsx(n.code,{children:`make`}),`. В конструктор можно передать флаги включения стилей и создания подбиблиотеки:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryExport } from '@dxtmisha/scripts'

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
`,c.jsx(n.h3,{id:`параметры-конструктора`,children:`Параметры конструктора`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`style: boolean = true`}),` — Подключать ли глобальные таблицы стилей в сгенерированный экспорт.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sub: boolean = false`}),` — Генерировать ли дополнительный файл подбиблиотеки (`,c.jsx(n.code,{children:`src/library/_library.ts`}),`) без компонентов и стилей.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`основное-выполнение`,children:`Основное выполнение`}),`
`,c.jsx(n.h4,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsxs(n.p,{children:[`Запускает компиляцию библиотеки и генерацию точки входа. Метод сканирует все настроенные поддиректории, собирает подходящие файлы, отфильтровывает тесты и файлы с признаком `,c.jsx(n.code,{children:`export:none`}),`, а затем записывает сгенерированные инструкции импорта и экспорта в файл `,c.jsx(n.code,{children:`UI_DIRS_FILE_EXPORT`}),` (`,c.jsx(n.code,{children:`src/library.ts`}),`). Если включена генерация подбиблиотеки (`,c.jsx(n.code,{children:`isSub() === true`}),`), метод дополнительно компилирует и записывает `,c.jsx(n.code,{children:`UI_DIRS_FILE_EXPORT_SUB`}),` (`,c.jsx(n.code,{children:`src/library/_library.ts`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Параметры отсутствуют.`}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`}),` — Модифицирует целевые файлы в файловой системе и выводит логи в консоль.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryExport } from '@dxtmisha/scripts'

new LibraryExport(true, true).make()
`})}),`
`,c.jsx(n.h3,{id:`вспомогательные-методы`,children:`Вспомогательные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPath(directory: string): string[]`}),` — Возвращает компоненты пути к директории на основе `,c.jsx(n.code,{children:`UI_DIR_IN`}),` и указанного имени директории.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isExport(path: string | string[]): boolean`}),` — Проверяет, подходит ли путь к файлу для экспорта, убеждаясь, что это не файл теста и он не совпадает с шаблоном `,c.jsx(n.code,{children:`UI_FLAG_NOT_EXPORT`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isStyle(): boolean`}),` — Проверяет, нужно ли подключать стили в экспорт.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSub(): boolean`}),` — Проверяет, нужно ли генерировать файл подбиблиотеки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDirectory(): LibraryFiles`}),` — Рекурсивно собирает все индексируемые файлы внутри настроенных папок экспорта и агрегирует их.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(name: string): string`}),` — Преобразует первый символ имени директории в верхний регистр для стандартизации комментариев в сгенерированном файле.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFile(path: string | string[]): string`}),` — Считывает содержимое файла по указанному пути из файловой системы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initFile(isSub?: boolean): string`}),` — Формирует необработанное содержимое выходного файла библиотеки, включая импорты, настройку стилей, а также wildcard и именованные экспорты. При `,c.jsx(n.code,{children:`isSub = true`}),` компоненты и стили исключаются, а относительные пути корректируются.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initStyles(): string`}),` — Генерирует импорты для глобальных таблиц стилей (`,c.jsx(n.code,{children:`style.scss`}),` или `,c.jsx(n.code,{children:`style.css`}),`), если они присутствуют в корне исходной директории и `,c.jsx(n.code,{children:`isStyle()`}),` возвращает `,c.jsx(n.code,{children:`true`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`зависимости-и-конфигурации`,children:`Зависимости и конфигурации`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`LibraryExport`}),` взаимодействует с несколькими глобальными конфигурациями для выполнения генерации:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`UI_DIRS_LIST_EXPORT`}),` — Указывает активные папки, которые рекурсивно сканируются на наличие экспортов (`,c.jsx(n.code,{children:`classes`}),`, `,c.jsx(n.code,{children:`components`}),`, `,c.jsx(n.code,{children:`composables`}),`, `,c.jsx(n.code,{children:`functions`}),`, `,c.jsx(n.code,{children:`global`}),`, `,c.jsx(n.code,{children:`types`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`UI_DIRS_FILE_EXPORT`}),` — Задает путь назначения скомпилированного файла библиотеки (`,c.jsx(n.code,{children:`src/library.ts`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`UI_DIRS_FILE_EXPORT_SUB`}),` — Задает путь назначения файла подбиблиотеки без компонентов и стилей (`,c.jsx(n.code,{children:`src/library/_library.ts`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`UI_DIRS_LIBRARY`}),` — Путь к директории хранения сгенерированных файлов библиотеки (`,c.jsx(n.code,{children:`src/library`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`UI_DIR_IN`}),` — Идентифицирует корневую директорию исходного кода, содержащую модули (`,c.jsx(n.code,{children:`src`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`UI_FLAG_NOT_EXPORT`}),` — Содержит регулярное выражение, соответствующее директиве исключения экспорта (`,c.jsx(n.code,{children:`/\\/\\/ *export:none/`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};