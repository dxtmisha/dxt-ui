import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/TranslateFile - Управление Файлами Перевода`}),`
`,c.jsx(t.h1,{id:`класс-translatefile`,children:`Класс TranslateFile`}),`
`,c.jsx(t.p,{children:`Класс для управления данными переводов из внешних файлов. Поддерживает ленивую загрузку (lazy loading) пакетов перевода, автоматическое сопоставление локалей и внутреннее кэширование для оптимизации производительности.`}),`
`,c.jsxs(t.p,{children:[`В отличие от статических утилит, `,c.jsx(t.code,{children:`TranslateFile`}),` является экземпляром класса, что позволяет создавать несколько наборов переводов с независимыми настройками локали и местоположения.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивая загрузка`}),` — поддерживает асинхронную загрузку файлов перевода только тогда, когда они необходимы для текущей локали.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Умное кэширование`}),` — автоматически кэширует содержимое загруженных файлов, предотвращая повторное чтение файлов или лишние сетевые запросы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Дедупликация параллельных запросов`}),` — параллельные вызовы для одной локали объединяются в один активный промис с отслеживанием по уникальному идентификатору.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Приоритизация локалей`}),` — интеллектуально выбирает наиболее подходящий файл на основе местоположения (Местоположение > Язык > Глобальное).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкий контекст`}),` — поддерживает настраиваемые поставщики местоположения и языка, по умолчанию используя глобальные настройки `,c.jsx(t.code,{children:`Geo`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`TranslateFile(data, location, language)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: TranslateDataFile | null`}),` — начальное сопоставление локалей и загрузчиков файлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`location: string | (() => string) = () => Geo.getLocation()`}),` — текущее местоположение или функция, возвращающая его.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`language: string | (() => string) = () => Geo.getLanguage()`}),` — текущий язык или функция, возвращающая его.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { TranslateFile, Geo } from '@dxtmisha/functional-basic'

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
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`получение-данных`,children:`Получение данных`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`async getList(location?: string, language?: string): Promise<TranslateDataFileList | undefined>`}),` — Возвращает переводы для указанных региона и языка. Без аргументов использует текущие поставщики. Сначала проверяет внутренний кэш, затем загружает файл.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFile(location?: string, language?: string): boolean`}),` — Проверяет наличие файла для указанных региона и языка; без аргументов использует текущие значения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocation(): string`}),` — Возвращает текущую строку местоположения (выполняет поставщика, если это функция).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLanguage(): string`}),` — Возвращает текущую строку языка (выполняет поставщика, если это функция).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`управление-данными`,children:`Управление данными`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(data?: TranslateDataFile | null): void`}),` — Добавляет сопоставление локалей и соответствующих им функций-загрузчиков (функций, возвращающих Promise).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Сбрасывает кэш загруженных данных переводов и активные промисы.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`translatedatafile`,children:c.jsx(t.code,{children:`TranslateDataFile`})}),`
`,c.jsx(t.p,{children:`Коллекция асинхронных функций-загрузчиков, индексированных строками локали/региона:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ключ`}),`: Код локали (например, `,c.jsx(t.code,{children:`'en-US'`}),`, `,c.jsx(t.code,{children:`'ru'`}),`, `,c.jsx(t.code,{children:`'global'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Значение`}),`: Функция, возвращающая `,c.jsx(t.code,{children:`Promise`}),` с `,c.jsx(t.code,{children:`TranslateDataFileList`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`translatedatafilelist`,children:c.jsx(t.code,{children:`TranslateDataFileList`})}),`
`,c.jsxs(t.p,{children:[`Простой объект перевода (ключ-значение): `,c.jsx(t.code,{children:`Record<string, string>`}),`.`]}),`
`,c.jsx(t.h3,{id:`translatepromiseitem`,children:c.jsx(t.code,{children:`TranslatePromiseItem`})}),`
`,c.jsx(t.p,{children:`Элемент для отслеживания активных промисов загрузки переводов:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: number`}),` — уникальный числовой идентификатор запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`promise: Promise<TranslateDataFileList | undefined>`}),` — активный промис загрузки.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`интеграция-с-translateinstance`,children:`Интеграция с TranslateInstance`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`TranslateInstance`}),` фиксирует язык и регион при постановке запроса в очередь. Подстановки локали в API-пути также вычисляются в этот момент. Партии разных локалей обрабатываются отдельно; выбранный файл и ключи кеша сохраняют исходную локаль после асинхронной загрузки. Поздний ответ предыдущего языка остаётся в его собственном кеше.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { TranslateFile, TranslateInstance } from '@dxtmisha/functional-basic'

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
`,c.jsxs(t.p,{children:[`Выбирается один файл по приоритету location → language → global; словари разных уровней автоматически не объединяются. Загрузчик возвращает сам `,c.jsx(t.code,{children:`Record<string, string>`}),`, поэтому у module import в примере берётся `,c.jsx(t.code,{children:`default`}),`. `,c.jsx(t.code,{children:`add()`}),` без данных ничего не делает. `,c.jsx(t.code,{children:`add()`}),` для существующего ключа и `,c.jsx(t.code,{children:`reset()`}),` исключают запись старых загрузок в новый кеш; уже начатый вызов всё ещё получает свой результат. `,c.jsx(t.code,{children:`reset()`}),` сохраняет загрузчики.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};