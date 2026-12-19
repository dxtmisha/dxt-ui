import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/TranslateInstance - Экземпляр переводов`}),`
`,c.jsx(n.h1,{id:`класс-translateinstance`,children:`Класс TranslateInstance`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`TranslateInstance`}),` хранит переводы и получает недостающие тексты из `,c.jsx(n.code,{children:`TranslateFile`}),` или API. Каждый экземпляр содержит собственные кеш и очередь.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пакетная загрузка`}),` — отсутствующие коды объединяются с задержкой `,c.jsx(n.code,{children:`160`}),` мс.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Фиксированная локаль`}),` — партия сохраняет исходные язык, регион и API-путь.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Повтор после ошибки`}),` — неуспешный ответ не записывается в кеш; следующий вызов может повторить загрузку.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new TranslateInstance(url?, propsName?, files?)`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url: string = '/api/translate'`}),` — путь к API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`propsName: string = 'list'`}),` — имя поля запроса с кодами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`files: TranslateFile = new TranslateFile()`}),` — загрузчики и поставщики локали.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {TranslateFile, TranslateInstance} from '@dxtmisha/functional-basic'

const files = new TranslateFile({
  en: async () => ({greeting: 'Hello, %d!'})
}, 'en-US', 'en')
const translate = new TranslateInstance('/api/translate', 'list', files)
await translate.add('greeting')
const text = translate.getSync('greeting', false, ['World'])
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`получение-переводов`,children:`Получение переводов`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Возвращает кешированный текст либо ожидает загрузку. При отсутствии перевода возвращает код.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — код перевода.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replacement?: string[] | Record<string, string | number>`}),` — значения для `,c.jsx(n.code,{children:`applyTemplate`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<string>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const text = await translate.get('greeting', ['World'])
`})}),`
`,c.jsx(n.h4,{id:`getsync`,children:c.jsx(n.code,{children:`getSync`})}),`
`,c.jsx(n.p,{children:`Читает только текущий кеш, без загрузки.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — код перевода.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`first?: boolean = false`}),` — при отсутствии текста `,c.jsx(n.code,{children:`true`}),` возвращает один пробел, `,c.jsx(n.code,{children:`false`}),` — имя кода.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replacement?: string[] | Record<string, string | number>`}),` — значения для `,c.jsx(n.code,{children:`applyTemplate`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const text = translate.getSync('greeting', false, ['World'])
`})}),`
`,c.jsx(n.h4,{id:`getlist`,children:c.jsx(n.code,{children:`getList`})}),`
`,c.jsxs(n.p,{children:[`Получает тексты асинхронно. Ключ результата — код, в том числе для `,c.jsx(n.code,{children:`[code, ...replacement]`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`names: T extends TranslateCode[]`}),` — коды или массивы `,c.jsx(n.code,{children:`[code, ...replacement]`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<TranslateList<T>>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const texts = await translate.getList(['save', ['greeting', 'World']])
`})}),`
`,c.jsx(n.h4,{id:`getlistsync`,children:c.jsx(n.code,{children:`getListSync`})}),`
`,c.jsx(n.p,{children:`Читает список из кеша; пустой список возвращает пустой объект.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`names: T extends TranslateCode[]`}),` — коды или массивы `,c.jsx(n.code,{children:`[code, ...replacement]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`first?: boolean = false`}),` — при отсутствии текста `,c.jsx(n.code,{children:`true`}),` возвращает один пробел, `,c.jsx(n.code,{children:`false`}),` — имя кода.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`TranslateList<T>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const texts = translate.getListSync(['save', 'cancel'], true)
`})}),`
`,c.jsx(n.h3,{id:`добавление-данных`,children:`Добавление данных`}),`
`,c.jsx(n.h4,{id:`add`,children:c.jsx(n.code,{children:`add`})}),`
`,c.jsx(n.p,{children:`Ставит отсутствующие коды в очередь и завершается после обработки партии.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`names: string | string[]`}),` — коды для загрузки.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await translate.add(['save', 'cancel'])
`})}),`
`,c.jsx(n.h4,{id:`addnormalorsync`,children:c.jsx(n.code,{children:`addNormalOrSync`})}),`
`,c.jsx(n.p,{children:`На localhost записывает переданные тексты, иначе запрашивает по API/файлу их отсутствующие коды.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: Record<string, string>`}),` — тексты по кодам.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await translate.addNormalOrSync({ save: 'Save' })
`})}),`
`,c.jsx(n.h4,{id:`addsync`,children:c.jsx(n.code,{children:`addSync`})}),`
`,c.jsx(n.p,{children:`Записывает непустые строки для текущего региона, заменяя существующие значения.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: Record<string, string>`}),` — тексты по кодам.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`translate.addSync({ save: 'Save' })
`})}),`
`,c.jsx(n.h4,{id:`addsyncbyfile`,children:c.jsx(n.code,{children:`addSyncByFile`})}),`
`,c.jsxs(n.p,{children:[`Регистрирует ленивые загрузчики файлов через `,c.jsx(n.code,{children:`TranslateFile.add()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: TranslateDataFile`}),` — загрузчики по локалям.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`translate.addSyncByFile({ en: async () => ({ save: 'Save' }) })
`})}),`
`,c.jsx(n.h4,{id:`addsyncbylocation`,children:c.jsx(n.code,{children:`addSyncByLocation`})}),`
`,c.jsxs(n.p,{children:[`Добавляет отсутствующие ключи из словарей регионов, языков и `,c.jsx(n.code,{children:`global`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: Record<string, Record<string, string>>`}),` — словари по локалям.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`void`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`translate.addSyncByLocation({ en: { save: 'Save' } })
`})}),`
`,c.jsx(n.h3,{id:`настройка`,children:`Настройка`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setUrl(url: string): this`}),` — задаёт API-путь.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setPropsName(name: string): this`}),` — задаёт поле запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setReadApi(value: boolean): this`}),` — включает или отключает API-загрузку; файловые загрузчики остаются доступными.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TranslateCode = string | string[]`}),` — код либо код с позиционными заменами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TranslateList<T>`}),` — объект строк, индексированный запрошенными кодами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TranslateDataFile`}),` — словарь функций, возвращающих `,c.jsx(n.code,{children:`Promise<Record<string, string>>`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`загрузка-и-кеш`,children:`Загрузка и кеш`}),`
`,c.jsxs(n.p,{children:[`Кеш читается по приоритету регион → язык → `,c.jsx(n.code,{children:`global`}),`; пустой текст считается отсутствующим. Успешный словарь без запрошенного ключа запоминает этот пропуск, чтобы не загружать его повторно. Ошибка API или отклонённый запрос не создают такой записи; ошибка направляется в `,c.jsx(n.code,{children:`ErrorCenter`}),`, а текущий `,c.jsx(n.code,{children:`get()`}),` возвращает код.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`get()`}),` на localhost не запускает загрузку. Явный `,c.jsx(n.code,{children:`add()`}),` запускает пакетную обработку и может загрузить файл. `,c.jsx(n.code,{children:`getSync()`}),` и `,c.jsx(n.code,{children:`getListSync()`}),` всегда читают кеш. Подстановки возвращают строку без HTML-экранирования.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};