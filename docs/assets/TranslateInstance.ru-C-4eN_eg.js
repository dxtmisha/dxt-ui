import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/TranslateInstance - Экземпляр переводов`}),`
`,c.jsx(t.h1,{id:`класс-translateinstance`,children:`Класс TranslateInstance`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`TranslateInstance`}),` хранит переводы и получает недостающие тексты из `,c.jsx(t.code,{children:`TranslateFile`}),` или API. Каждый экземпляр содержит собственные кеш и очередь.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пакетная загрузка`}),` — отсутствующие коды объединяются с задержкой `,c.jsx(t.code,{children:`160`}),` мс.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Фиксированная локаль`}),` — партия сохраняет исходные язык, регион и API-путь.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Повтор после ошибки`}),` — неуспешный ответ не записывается в кеш; следующий вызов может повторить загрузку.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new TranslateInstance(url?, propsName?, files?)`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url: string = '/api/translate'`}),` — путь к API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`propsName: string = 'list'`}),` — имя поля запроса с кодами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`files: TranslateFile = new TranslateFile()`}),` — загрузчики и поставщики локали.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {TranslateFile, TranslateInstance} from '@dxtmisha/functional-basic'

const files = new TranslateFile({
  en: async () => ({greeting: 'Hello, %d!'})
}, 'en-US', 'en')
const translate = new TranslateInstance('/api/translate', 'list', files)
await translate.add('greeting')
const text = translate.getSync('greeting', false, ['World'])
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`получение-переводов`,children:`Получение переводов`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Возвращает кешированный текст либо ожидает загрузку. При отсутствии перевода возвращает код.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — код перевода.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replacement?: string[] | Record<string, string | number>`}),` — значения для `,c.jsx(t.code,{children:`applyTemplate`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<string>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const text = await translate.get('greeting', ['World'])
`})}),`
`,c.jsx(t.h4,{id:`getsync`,children:c.jsx(t.code,{children:`getSync`})}),`
`,c.jsx(t.p,{children:`Читает только текущий кеш, без загрузки.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — код перевода.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first?: boolean = false`}),` — при отсутствии текста `,c.jsx(t.code,{children:`true`}),` возвращает один пробел, `,c.jsx(t.code,{children:`false`}),` — имя кода.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replacement?: string[] | Record<string, string | number>`}),` — значения для `,c.jsx(t.code,{children:`applyTemplate`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const text = translate.getSync('greeting', false, ['World'])
`})}),`
`,c.jsx(t.h4,{id:`getlist`,children:c.jsx(t.code,{children:`getList`})}),`
`,c.jsxs(t.p,{children:[`Получает тексты асинхронно. Ключ результата — код, в том числе для `,c.jsx(t.code,{children:`[code, ...replacement]`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`names: T extends TranslateCode[]`}),` — коды или массивы `,c.jsx(t.code,{children:`[code, ...replacement]`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<TranslateList<T>>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const texts = await translate.getList(['save', ['greeting', 'World']])
`})}),`
`,c.jsx(t.h4,{id:`getlistsync`,children:c.jsx(t.code,{children:`getListSync`})}),`
`,c.jsx(t.p,{children:`Читает список из кеша; пустой список возвращает пустой объект.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`names: T extends TranslateCode[]`}),` — коды или массивы `,c.jsx(t.code,{children:`[code, ...replacement]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first?: boolean = false`}),` — при отсутствии текста `,c.jsx(t.code,{children:`true`}),` возвращает один пробел, `,c.jsx(t.code,{children:`false`}),` — имя кода.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`TranslateList<T>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const texts = translate.getListSync(['save', 'cancel'], true)
`})}),`
`,c.jsx(t.h3,{id:`добавление-данных`,children:`Добавление данных`}),`
`,c.jsx(t.h4,{id:`add`,children:c.jsx(t.code,{children:`add`})}),`
`,c.jsx(t.p,{children:`Ставит отсутствующие коды в очередь и завершается после обработки партии.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`names: string | string[]`}),` — коды для загрузки.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<void>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await translate.add(['save', 'cancel'])
`})}),`
`,c.jsx(t.h4,{id:`addnormalorsync`,children:c.jsx(t.code,{children:`addNormalOrSync`})}),`
`,c.jsx(t.p,{children:`На localhost записывает переданные тексты, иначе запрашивает по API/файлу их отсутствующие коды.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: Record<string, string>`}),` — тексты по кодам.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<void>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await translate.addNormalOrSync({ save: 'Save' })
`})}),`
`,c.jsx(t.h4,{id:`addsync`,children:c.jsx(t.code,{children:`addSync`})}),`
`,c.jsx(t.p,{children:`Записывает непустые строки для текущего региона, заменяя существующие значения.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: Record<string, string>`}),` — тексты по кодам.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`translate.addSync({ save: 'Save' })
`})}),`
`,c.jsx(t.h4,{id:`addsyncbyfile`,children:c.jsx(t.code,{children:`addSyncByFile`})}),`
`,c.jsxs(t.p,{children:[`Регистрирует ленивые загрузчики файлов через `,c.jsx(t.code,{children:`TranslateFile.add()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: TranslateDataFile`}),` — загрузчики по локалям.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`translate.addSyncByFile({ en: async () => ({ save: 'Save' }) })
`})}),`
`,c.jsx(t.h4,{id:`addsyncbylocation`,children:c.jsx(t.code,{children:`addSyncByLocation`})}),`
`,c.jsxs(t.p,{children:[`Добавляет отсутствующие ключи из словарей регионов, языков и `,c.jsx(t.code,{children:`global`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: Record<string, Record<string, string>>`}),` — словари по локалям.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`translate.addSyncByLocation({ en: { save: 'Save' } })
`})}),`
`,c.jsx(t.h3,{id:`настройка`,children:`Настройка`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setUrl(url: string): this`}),` — задаёт API-путь.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setPropsName(name: string): this`}),` — задаёт поле запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setReadApi(value: boolean): this`}),` — включает или отключает API-загрузку; файловые загрузчики остаются доступными.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TranslateCode = string | string[]`}),` — код либо код с позиционными заменами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TranslateList<T>`}),` — объект строк, индексированный запрошенными кодами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TranslateDataFile`}),` — словарь функций, возвращающих `,c.jsx(t.code,{children:`Promise<Record<string, string>>`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`загрузка-и-кеш`,children:`Загрузка и кеш`}),`
`,c.jsxs(t.p,{children:[`Кеш читается по приоритету регион → язык → `,c.jsx(t.code,{children:`global`}),`; пустой текст считается отсутствующим. Успешный словарь без запрошенного ключа запоминает этот пропуск, чтобы не загружать его повторно. Ошибка API или отклонённый запрос не создают такой записи; ошибка направляется в `,c.jsx(t.code,{children:`ErrorCenter`}),`, а текущий `,c.jsx(t.code,{children:`get()`}),` возвращает код.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`get()`}),` на localhost не запускает загрузку. Явный `,c.jsx(t.code,{children:`add()`}),` запускает пакетную обработку и может загрузить файл. `,c.jsx(t.code,{children:`getSync()`}),` и `,c.jsx(t.code,{children:`getListSync()`}),` всегда читают кеш. Подстановки возвращают строку без HTML-экранирования.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};