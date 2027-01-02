import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/GitRead - Чтение Git репозитория`}),`
`,c.jsx(t.h1,{id:`класс-gitread`,children:`Класс GitRead`}),`
`,c.jsx(t.p,{children:`Мощный утилитный класс для взаимодействия с Git-репозиторием. Предоставляет высокоуровневые методы для получения списков файлов, дат коммитов, информации о статусе в формате porcelain и многого другого.`}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поиск файлов`}),` — получает все отслеживаемые файлы в текущем репозитории или отфильтрованные по конкретным директориям.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отчеты о статусе`}),` — анализирует `,c.jsx(t.code,{children:`git status --porcelain`}),` для идентификации измененных, добавленных или неотслеживаемых файлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`История коммитов`}),` — извлекает дату последнего изменения для отдельных файлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление путями`}),` — обрабатывает относительные пути и префиксы директорий внутри структуры репозитория.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`основные-методы`,children:`Основные методы`}),`
`,c.jsx(t.h3,{id:`getlist`,children:c.jsx(t.code,{children:`getList`})}),`
`,c.jsx(t.p,{children:`Возвращает упрощенный список всех отслеживаемых файлов в HEAD репозитория, включая базовые метаданные, такие как даты изменения.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filter?: (file: string) => boolean`}),` — функция обратного вызова для включения только тех файлов, которые соответствуют определенным критериям.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`GitFileList`}),` — массив объектов `,c.jsx(t.code,{children:`GitFileItem`}),`, представляющих отслеживаемые файлы.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const files = GitRead.getList((f) => f.endsWith('.ts'))
/**
 * [
 *   {
 *     path: 'src/index.ts',
 *     pathByOS: ['src', 'index.ts'],
 *     pathFull: 'packages/scripts/src/index.ts',
 *     date: '2024-03-20 12:00:00',
 *     status: undefined
 *   },
 *   ...
 * ]
 */
`})}),`
`,c.jsx(t.h3,{id:`getlistporcelain`,children:c.jsx(t.code,{children:`getListPorcelain`})}),`
`,c.jsxs(t.p,{children:[`Получает текущий статус файлов в репозитории, используя формат `,c.jsx(t.code,{children:`--porcelain`}),`. Сюда входят изменения в рабочем дереве и индексе.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filter?: (file: string) => boolean`}),` — функция обратного вызова для фильтрации результирующего списка статусов.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`GitFileList`}),` — массив объектов `,c.jsx(t.code,{children:`GitFileItem`}),`, каждый из которых содержит поле `,c.jsx(t.code,{children:`status`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const status = GitRead.getListPorcelain()
/**
 * [
 *   {
 *     path: 'src/classes/GitRead.ts',
 *     pathByOS: ['src', 'classes', 'GitRead.ts'],
 *     pathFull: 'packages/scripts/src/classes/GitRead.ts',
 *     date: '2024-03-21 10:30:00',
 *     status: 'M'
 *   },
 *   ...
 * ]
 */
`})}),`
`,c.jsx(t.h3,{id:`getlistunique`,children:c.jsx(t.code,{children:`getListUnique`})}),`
`,c.jsxs(t.p,{children:[`Выполняет слияние списка отслеживаемых файлов (`,c.jsx(t.code,{children:`getList`}),`) и текущего статуса (`,c.jsx(t.code,{children:`getListPorcelain`}),`). Гарантирует, что каждый файл представлен только один раз, отдавая приоритет информации о статусе, если она доступна.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filter: (file: string) => boolean`}),` — обязательная функция обратного вызова для фильтрации объединенного списка.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`GitFileList`}),` — дедуплицированный список файлов, объединяющий базовое и измененное состояния.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const unique = GitRead.getListUnique((f) => f.includes('src/'))
/**
 * [
 *   {
 *     path: 'src/main.ts',
 *     pathByOS: ['src', 'main.ts'],
 *     pathFull: 'packages/scripts/src/main.ts',
 *     date: '2024-03-19 15:45:00',
 *     status: 'A'
 *   }
 * ]
 */
`})}),`
`,c.jsx(t.h3,{id:`getlistbydirectory`,children:c.jsx(t.code,{children:`getListByDirectory`})}),`
`,c.jsxs(t.p,{children:[`Удобный метод для получения списков уникальных файлов специально из заданной директории, отфильтрованный так, чтобы включать только файлы `,c.jsx(t.code,{children:`.ts`}),` и исключать файлы `,c.jsx(t.code,{children:`.test.ts`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`directory: string | RegExp`}),` — целевой путь к директории или шаблон для сопоставления с путями файлов.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`GitFileList`})]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const classes = GitRead.getListByDirectory('/classes/')
/**
 * [
 *   {
 *     path: 'classes/GitRead.ts',
 *     ...
 *   }
 * ]
 */
`})}),`
`,c.jsx(t.h2,{id:`вспомогательные-методы`,children:`Вспомогательные методы`}),`
`,c.jsx(t.h3,{id:`getclasseslist`,children:c.jsx(t.code,{children:`getClassesList`})}),`
`,c.jsxs(t.p,{children:[`Получает все TypeScript файлы (кроме тестов) в директории `,c.jsx(t.code,{children:`/classes/`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const classes = GitRead.getClassesList()
/**
 * [
 *   {
 *     path: 'classes/GitRead.ts',
 *     pathByOS: ['classes', 'GitRead.ts'],
 *     pathFull: 'packages/scripts/src/classes/GitRead.ts',
 *     date: '2024-03-21 10:30:00',
 *     status: undefined
 *   },
 *   ...
 * ]
 */
`})}),`
`,c.jsx(t.h3,{id:`getfunctionslist`,children:c.jsx(t.code,{children:`getFunctionsList`})}),`
`,c.jsxs(t.p,{children:[`Получает все TypeScript файлы (кроме тестов) в директории `,c.jsx(t.code,{children:`/functions/`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const funcs = GitRead.getFunctionsList()
/**
 * [
 *   {
 *     path: 'functions/myFunction.ts',
 *     pathByOS: ['functions', 'myFunction.ts'],
 *     pathFull: 'packages/scripts/src/functions/myFunction.ts',
 *     date: '2024-03-20 15:00:00',
 *     status: undefined
 *   }
 * ]
 */
`})}),`
`,c.jsx(t.h3,{id:`getfilespath`,children:c.jsx(t.code,{children:`getFilesPath`})}),`
`,c.jsx(t.p,{children:`Возвращает массив всех отслеживаемых путей файлов в репозитории.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const paths = GitRead.getFilesPath()
// ['src/index.ts', 'package.json', ...]
`})}),`
`,c.jsx(t.h3,{id:`getfilesporcelain`,children:c.jsx(t.code,{children:`getFilesPorcelain`})}),`
`,c.jsxs(t.p,{children:[`Возвращает необработанный вывод `,c.jsx(t.code,{children:`git status --porcelain`}),` в виде массива строк.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const porcelain = GitRead.getFilesPorcelain()
// [' M src/index.ts', '?? new-file.txt']
`})}),`
`,c.jsx(t.h3,{id:`getfiledate`,children:c.jsx(t.code,{children:`getFileDate`})}),`
`,c.jsx(t.p,{children:`Возвращает дату последнего коммита для конкретного файла.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filePath: string`}),` — путь к целевому файлу.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const date = GitRead.getFileDate('src/index.ts')
// '2024-03-20 12:00:00 +0300'
`})}),`
`,c.jsx(t.h3,{id:`getdirprefix`,children:c.jsx(t.code,{children:`getDirPrefix`})}),`
`,c.jsx(t.p,{children:`Возвращает префикс текущей директории внутри репозитория Git.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const prefix = GitRead.getDirPrefix()
// 'packages/scripts/'
`})}),`
`,c.jsx(t.h3,{id:`getdate`,children:c.jsx(t.code,{children:`getDate`})}),`
`,c.jsx(t.p,{children:`Форматирует строку даты в стандартизированный формат.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`date?: string`}),` — строка даты для форматирования (опционально).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const formatted = GitRead.getDate('2024-03-20')
// '2024-03-20 00:00:00'
`})}),`
`,c.jsx(t.h3,{id:`filterbydirectory`,children:c.jsx(t.code,{children:`filterByDirectory`})}),`
`,c.jsxs(t.p,{children:[`Фильтрует `,c.jsx(t.code,{children:`GitFileList`}),`, оставляя только элементы, принадлежащие текущему префиксу директории.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: GitFileList`}),` — список файлов для фильтрации.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const filtered = GitRead.filterByDirectory(myList)
`})}),`
`,c.jsx(t.h3,{id:`mergeunique`,children:c.jsx(t.code,{children:`mergeUnique`})}),`
`,c.jsxs(t.p,{children:[`Объединяет два массива `,c.jsx(t.code,{children:`GitFileList`}),`, гарантируя уникальность каждого пути файла.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listA: GitFileList`}),` — первый список.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listB: GitFileList`}),` — второй список.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const merged = GitRead.mergeUnique(list1, list2)
`})}),`
`,c.jsx(t.h3,{id:`splitpath`,children:c.jsx(t.code,{children:`splitPath`})}),`
`,c.jsx(t.p,{children:`Разделяет строку пути к файлу на массив сегментов пути.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — путь для разделения.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const parts = GitRead.splitPath('src/classes/GitRead.ts')
// ['src', 'classes', 'GitRead.ts']
`})}),`
`,c.jsx(t.h2,{id:`структуры-данных`,children:`Структуры данных`}),`
`,c.jsx(t.h3,{id:`gitfileitem`,children:c.jsx(t.code,{children:`GitFileItem`})}),`
`,c.jsx(t.p,{children:`Основной объект, представляющий состояние файла в Git:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`path: string`}),` — относительный путь к файлу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pathByOS: string[]`}),` — путь к файлу, разделенный на сегменты независимо от ОС.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pathFull: string`}),` — полный путь, включая любые префиксы директорий репозитория.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`date: string`}),` — дата последнего изменения (стандартизированная).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: GitStatus`}),` — код статуса Git (например, `,c.jsx(t.code,{children:`'M'`}),`, `,c.jsx(t.code,{children:`'A'`}),`, `,c.jsx(t.code,{children:`'??'`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`gitstatus`,children:c.jsx(t.code,{children:`GitStatus`})}),`
`,c.jsx(t.p,{children:`Перечисление, представляющее распространенные коды статуса Git:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`MODIFIED`}),` (`,c.jsx(t.code,{children:`'M'`}),`) — существующий файл был изменен.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ADDED`}),` (`,c.jsx(t.code,{children:`'A'`}),`) — новый файл добавлен в индекс.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`DELETED`}),` (`,c.jsx(t.code,{children:`'D'`}),`) — файл был удален.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`UNTRACKED`}),` (`,c.jsx(t.code,{children:`'??'`}),`) — новый файл, еще не отслеживаемый Git.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`RENAMED`}),` (`,c.jsx(t.code,{children:`'R'`}),`) — файл был перемещен или переименован.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`получение-измененных-файлов`,children:`Получение измененных файлов`}),`
`,c.jsx(t.p,{children:`Получение списка файлов, которые были изменены или добавлены в репозиторий.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GitRead } from '@dxtmisha/scripts'

const modifiedFiles = GitRead.getListPorcelain()
console.log(modifiedFiles)
`})}),`
`,c.jsx(t.h3,{id:`фильтрация-классов`,children:`Фильтрация классов`}),`
`,c.jsx(t.p,{children:`Получение только файлов классов для конкретного модуля.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const componentClasses = GitRead.getListUnique(
  (file) => file.includes('packages/ui/src/classes/')
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};