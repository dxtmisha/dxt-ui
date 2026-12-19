import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/TranslateFile - Управление Файлами Перевода`}),`
`,c.jsx(n.h1,{id:`класс-translatefile`,children:`Класс TranslateFile`}),`
`,c.jsx(n.p,{children:`Класс для управления данными переводов из внешних файлов. Поддерживает ленивую загрузку (lazy loading) пакетов перевода, автоматическое сопоставление локалей и внутреннее кэширование для оптимизации производительности.`}),`
`,c.jsxs(n.p,{children:[`В отличие от статических утилит, `,c.jsx(n.code,{children:`TranslateFile`}),` является экземпляром класса, что позволяет создавать несколько наборов переводов с независимыми настройками локали и местоположения.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивая загрузка`}),` — поддерживает асинхронную загрузку файлов перевода только тогда, когда они необходимы для текущей локали.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Умное кэширование`}),` — автоматически кэширует содержимое загруженных файлов, предотвращая повторное чтение файлов или лишние сетевые запросы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Дедупликация параллельных запросов`}),` — параллельные вызовы для одной локали объединяются в один активный промис с отслеживанием по уникальному идентификатору.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Приоритизация локалей`}),` — интеллектуально выбирает наиболее подходящий файл на основе местоположения (Местоположение > Язык > Глобальное).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкий контекст`}),` — поддерживает настраиваемые поставщики местоположения и языка, по умолчанию используя глобальные настройки `,c.jsx(n.code,{children:`Geo`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`TranslateFile(data, location, language)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: TranslateDataFile | null`}),` — начальное сопоставление локалей и загрузчиков файлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`location: string | (() => string) = () => Geo.getLocation()`}),` — текущее местоположение или функция, возвращающая его.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`language: string | (() => string) = () => Geo.getLanguage()`}),` — текущий язык или функция, возвращающая его.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { TranslateFile, Geo } from '@dxtmisha/functional-basic'

// 1. Простая инициализация
const files = new TranslateFile({
  'en-US': () => import('./locales/en-US.json').then(module => module.default),
  'en': () => import('./locales/en.json').then(module => module.default),
  'global': () => import('./locales/global.json').then(module => module.default)
})

// 2. Использование пользовательских провайдеров контекста
const customFiles = new TranslateFile(
  {}, 
  () => 'fr-FR', 
  () => 'fr'
)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`получение-данных`,children:`Получение данных`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`async getList(location?: string, language?: string): Promise<TranslateDataFileList | undefined>`}),` — Возвращает переводы для указанных региона и языка. Без аргументов использует текущие поставщики. Сначала проверяет внутренний кэш, затем загружает файл.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFile(location?: string, language?: string): boolean`}),` — Проверяет наличие файла для указанных региона и языка; без аргументов использует текущие значения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocation(): string`}),` — Возвращает текущую строку местоположения (выполняет поставщика, если это функция).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLanguage(): string`}),` — Возвращает текущую строку языка (выполняет поставщика, если это функция).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`управление-данными`,children:`Управление данными`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(data?: TranslateDataFile | null): void`}),` — Добавляет сопоставление локалей и соответствующих им функций-загрузчиков (функций, возвращающих Promise).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Сбрасывает кэш загруженных данных переводов и активные промисы.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`translatedatafile`,children:c.jsx(n.code,{children:`TranslateDataFile`})}),`
`,c.jsx(n.p,{children:`Коллекция асинхронных функций-загрузчиков, индексированных строками локали/региона:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ключ`}),`: Код локали (например, `,c.jsx(n.code,{children:`'en-US'`}),`, `,c.jsx(n.code,{children:`'ru'`}),`, `,c.jsx(n.code,{children:`'global'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Значение`}),`: Функция, возвращающая `,c.jsx(n.code,{children:`Promise`}),` с `,c.jsx(n.code,{children:`TranslateDataFileList`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`translatedatafilelist`,children:c.jsx(n.code,{children:`TranslateDataFileList`})}),`
`,c.jsxs(n.p,{children:[`Простой объект перевода (ключ-значение): `,c.jsx(n.code,{children:`Record<string, string>`}),`.`]}),`
`,c.jsx(n.h3,{id:`translatepromiseitem`,children:c.jsx(n.code,{children:`TranslatePromiseItem`})}),`
`,c.jsx(n.p,{children:`Элемент для отслеживания активных промисов загрузки переводов:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — уникальный числовой идентификатор запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`promise: Promise<TranslateDataFileList | undefined>`}),` — активный промис загрузки.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`интеграция-с-translateinstance`,children:`Интеграция с TranslateInstance`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`TranslateInstance`}),` фиксирует язык и регион при постановке запроса в очередь. Подстановки локали в API-пути также вычисляются в этот момент. Партии разных локалей обрабатываются отдельно; выбранный файл и ключи кеша сохраняют исходную локаль после асинхронной загрузки. Поздний ответ предыдущего языка остаётся в его собственном кеше.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { TranslateFile, TranslateInstance } from '@dxtmisha/functional-basic'

const translationFiles = new TranslateFile({
  'en-US': () => Promise.resolve({ hello: 'Hello US' }),
  'en': () => Promise.resolve({ hello: 'Hello' })
})

const translate = new TranslateInstance(
  '/api/translate',
  'list',
  translationFiles
)

const message = await translate.get('hello')
`})}),`
`,c.jsxs(n.p,{children:[`Выбирается один файл по приоритету location → language → global; словари разных уровней автоматически не объединяются. Загрузчик возвращает сам `,c.jsx(n.code,{children:`Record<string, string>`}),`, поэтому у module import в примере берётся `,c.jsx(n.code,{children:`default`}),`. `,c.jsx(n.code,{children:`add()`}),` без данных ничего не делает. `,c.jsx(n.code,{children:`add()`}),` для существующего ключа и `,c.jsx(n.code,{children:`reset()`}),` исключают запись старых загрузок в новый кеш; уже начатый вызов всё ещё получает свой результат. `,c.jsx(n.code,{children:`reset()`}),` сохраняет загрузчики.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};