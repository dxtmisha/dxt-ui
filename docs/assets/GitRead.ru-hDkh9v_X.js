import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/GitRead - Чтение Git репозитория`}),`
`,c.jsx(n.h1,{id:`класс-gitread`,children:`Класс GitRead`}),`
`,c.jsx(n.p,{children:`Мощный утилитный класс для взаимодействия с Git-репозиторием. Предоставляет высокоуровневые методы для получения списков файлов, дат коммитов, информации о статусе в формате porcelain и многого другого.`}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поиск файлов`}),` — получает все отслеживаемые файлы в текущем репозитории или отфильтрованные по конкретным директориям.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отчеты о статусе`}),` — анализирует `,c.jsx(n.code,{children:`git status --porcelain`}),` для идентификации измененных, добавленных или неотслеживаемых файлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`История коммитов`}),` — извлекает дату последнего изменения для отдельных файлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление путями`}),` — обрабатывает относительные пути и префиксы директорий внутри структуры репозитория.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`основные-методы`,children:`Основные методы`}),`
`,c.jsx(n.h3,{id:`getlist`,children:c.jsx(n.code,{children:`getList`})}),`
`,c.jsx(n.p,{children:`Возвращает упрощенный список всех отслеживаемых файлов в HEAD репозитория, включая базовые метаданные, такие как даты изменения.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filter?: (file: string) => boolean`}),` — функция обратного вызова для включения только тех файлов, которые соответствуют определенным критериям.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`GitFileList`}),` — массив объектов `,c.jsx(n.code,{children:`GitFileItem`}),`, представляющих отслеживаемые файлы.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const files = GitRead.getList((f) => f.endsWith('.ts'))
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
`,c.jsx(n.h3,{id:`getlistporcelain`,children:c.jsx(n.code,{children:`getListPorcelain`})}),`
`,c.jsxs(n.p,{children:[`Получает текущий статус файлов в репозитории, используя формат `,c.jsx(n.code,{children:`--porcelain`}),`. Сюда входят изменения в рабочем дереве и индексе.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filter?: (file: string) => boolean`}),` — функция обратного вызова для фильтрации результирующего списка статусов.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`GitFileList`}),` — массив объектов `,c.jsx(n.code,{children:`GitFileItem`}),`, каждый из которых содержит поле `,c.jsx(n.code,{children:`status`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const status = GitRead.getListPorcelain()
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
`,c.jsx(n.h3,{id:`getlistunique`,children:c.jsx(n.code,{children:`getListUnique`})}),`
`,c.jsxs(n.p,{children:[`Выполняет слияние списка отслеживаемых файлов (`,c.jsx(n.code,{children:`getList`}),`) и текущего статуса (`,c.jsx(n.code,{children:`getListPorcelain`}),`). Гарантирует, что каждый файл представлен только один раз, отдавая приоритет информации о статусе, если она доступна.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filter: (file: string) => boolean`}),` — обязательная функция обратного вызова для фильтрации объединенного списка.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`GitFileList`}),` — дедуплицированный список файлов, объединяющий базовое и измененное состояния.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const unique = GitRead.getListUnique((f) => f.includes('src/'))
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
`,c.jsx(n.h3,{id:`getlistbydirectory`,children:c.jsx(n.code,{children:`getListByDirectory`})}),`
`,c.jsxs(n.p,{children:[`Удобный метод для получения списков уникальных файлов специально из заданной директории, отфильтрованный так, чтобы включать только файлы `,c.jsx(n.code,{children:`.ts`}),` и исключать файлы `,c.jsx(n.code,{children:`.test.ts`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`directory: string | RegExp`}),` — целевой путь к директории или шаблон для сопоставления с путями файлов.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`GitFileList`})]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const classes = GitRead.getListByDirectory('/classes/')
/**
 * [
 *   {
 *     path: 'classes/GitRead.ts',
 *     ...
 *   }
 * ]
 */
`})}),`
`,c.jsx(n.h2,{id:`вспомогательные-методы`,children:`Вспомогательные методы`}),`
`,c.jsx(n.h3,{id:`getclasseslist`,children:c.jsx(n.code,{children:`getClassesList`})}),`
`,c.jsxs(n.p,{children:[`Получает все TypeScript файлы (кроме тестов) в директории `,c.jsx(n.code,{children:`/classes/`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const classes = GitRead.getClassesList()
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
`,c.jsx(n.h3,{id:`getfunctionslist`,children:c.jsx(n.code,{children:`getFunctionsList`})}),`
`,c.jsxs(n.p,{children:[`Получает все TypeScript файлы (кроме тестов) в директории `,c.jsx(n.code,{children:`/functions/`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const funcs = GitRead.getFunctionsList()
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
`,c.jsx(n.h3,{id:`getfilespath`,children:c.jsx(n.code,{children:`getFilesPath`})}),`
`,c.jsx(n.p,{children:`Возвращает массив всех отслеживаемых путей файлов в репозитории.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const paths = GitRead.getFilesPath()
// ['src/index.ts', 'package.json', ...]
`})}),`
`,c.jsx(n.h3,{id:`getfilesporcelain`,children:c.jsx(n.code,{children:`getFilesPorcelain`})}),`
`,c.jsxs(n.p,{children:[`Возвращает необработанный вывод `,c.jsx(n.code,{children:`git status --porcelain`}),` в виде массива строк.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const porcelain = GitRead.getFilesPorcelain()
// [' M src/index.ts', '?? new-file.txt']
`})}),`
`,c.jsx(n.h3,{id:`getfiledate`,children:c.jsx(n.code,{children:`getFileDate`})}),`
`,c.jsx(n.p,{children:`Возвращает дату последнего коммита для конкретного файла.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filePath: string`}),` — путь к целевому файлу.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const date = GitRead.getFileDate('src/index.ts')
// '2024-03-20 12:00:00 +0300'
`})}),`
`,c.jsx(n.h3,{id:`getdirprefix`,children:c.jsx(n.code,{children:`getDirPrefix`})}),`
`,c.jsx(n.p,{children:`Возвращает префикс текущей директории внутри репозитория Git.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const prefix = GitRead.getDirPrefix()
// 'packages/scripts/'
`})}),`
`,c.jsx(n.h3,{id:`getdate`,children:c.jsx(n.code,{children:`getDate`})}),`
`,c.jsx(n.p,{children:`Форматирует строку даты в стандартизированный формат.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date?: string`}),` — строка даты для форматирования (опционально).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const formatted = GitRead.getDate('2024-03-20')
// '2024-03-20 00:00:00'
`})}),`
`,c.jsx(n.h3,{id:`filterbydirectory`,children:c.jsx(n.code,{children:`filterByDirectory`})}),`
`,c.jsxs(n.p,{children:[`Фильтрует `,c.jsx(n.code,{children:`GitFileList`}),`, оставляя только элементы, принадлежащие текущему префиксу директории.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: GitFileList`}),` — список файлов для фильтрации.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const filtered = GitRead.filterByDirectory(myList)
`})}),`
`,c.jsx(n.h3,{id:`mergeunique`,children:c.jsx(n.code,{children:`mergeUnique`})}),`
`,c.jsxs(n.p,{children:[`Объединяет два массива `,c.jsx(n.code,{children:`GitFileList`}),`, гарантируя уникальность каждого пути файла.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listA: GitFileList`}),` — первый список.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listB: GitFileList`}),` — второй список.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const merged = GitRead.mergeUnique(list1, list2)
`})}),`
`,c.jsx(n.h3,{id:`splitpath`,children:c.jsx(n.code,{children:`splitPath`})}),`
`,c.jsx(n.p,{children:`Разделяет строку пути к файлу на массив сегментов пути.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string`}),` — путь для разделения.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const parts = GitRead.splitPath('src/classes/GitRead.ts')
// ['src', 'classes', 'GitRead.ts']
`})}),`
`,c.jsx(n.h2,{id:`структуры-данных`,children:`Структуры данных`}),`
`,c.jsx(n.h3,{id:`gitfileitem`,children:c.jsx(n.code,{children:`GitFileItem`})}),`
`,c.jsx(n.p,{children:`Основной объект, представляющий состояние файла в Git:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`path: string`}),` — относительный путь к файлу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pathByOS: string[]`}),` — путь к файлу, разделенный на сегменты независимо от ОС.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pathFull: string`}),` — полный путь, включая любые префиксы директорий репозитория.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`date: string`}),` — дата последнего изменения (стандартизированная).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: GitStatus`}),` — код статуса Git (например, `,c.jsx(n.code,{children:`'M'`}),`, `,c.jsx(n.code,{children:`'A'`}),`, `,c.jsx(n.code,{children:`'??'`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`gitstatus`,children:c.jsx(n.code,{children:`GitStatus`})}),`
`,c.jsx(n.p,{children:`Перечисление, представляющее распространенные коды статуса Git:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`MODIFIED`}),` (`,c.jsx(n.code,{children:`'M'`}),`) — существующий файл был изменен.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ADDED`}),` (`,c.jsx(n.code,{children:`'A'`}),`) — новый файл добавлен в индекс.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`DELETED`}),` (`,c.jsx(n.code,{children:`'D'`}),`) — файл был удален.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`UNTRACKED`}),` (`,c.jsx(n.code,{children:`'??'`}),`) — новый файл, еще не отслеживаемый Git.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`RENAMED`}),` (`,c.jsx(n.code,{children:`'R'`}),`) — файл был перемещен или переименован.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`получение-измененных-файлов`,children:`Получение измененных файлов`}),`
`,c.jsx(n.p,{children:`Получение списка файлов, которые были изменены или добавлены в репозиторий.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GitRead } from '@dxtmisha/scripts'

const modifiedFiles = GitRead.getListPorcelain()
console.log(modifiedFiles)
`})}),`
`,c.jsx(n.h3,{id:`фильтрация-классов`,children:`Фильтрация классов`}),`
`,c.jsx(n.p,{children:`Получение только файлов классов для конкретного модуля.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const componentClasses = GitRead.getListUnique(
  (file) => file.includes('packages/ui/src/classes/')
)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};