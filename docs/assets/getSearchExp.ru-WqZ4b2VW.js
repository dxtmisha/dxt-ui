import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Поиск и RegExp/getSearchExp - Создание RegExp для поиска по всем словам`}),`
`,c.jsx(t.h1,{id:`getsearchexp`,children:c.jsx(t.code,{children:`getSearchExp`})}),`
`,c.jsxs(t.p,{children:[`Утилита, строящая регистронезависимое регулярное выражение `,c.jsx(t.code,{children:`RegExp`}),` для поиска строк, содержащих `,c.jsx(t.strong,{children:`все`}),` слова из поискового запроса (в любом порядке).`]}),`
`,c.jsxs(t.p,{children:[`Каждое слово в строке поиска разделяется пробелами, дедуплицируется, экранируется от спецсимволов RegExp и оборачивается в positive lookahead-условие `,c.jsx(t.code,{children:`(?=.*?слово)`}),`. Это идеально подходит для живого поиска, фильтрации списков и таблиц по нескольким колонкам одновременно.`]}),`
`,c.jsx(t.h3,{id:`ключевые-возможности`,children:`Ключевые возможности:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поиск «И» независимо от порядка слов (AND Logic)`}),`: Строка совпадает, если содержит каждое из введенных слов, независимо от их расположения в тексте (например, запрос `,c.jsx(t.code,{children:`"красная машина"`}),` находит как `,c.jsx(t.code,{children:`"красная быстрая машина"`}),`, так и `,c.jsx(t.code,{children:`"машина ярко красная"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поиск подстрок внутри токенов`}),`: Находит слова в любой позиции (например, запрос `,c.jsx(t.code,{children:`"cat dog"`}),` найдет строку `,c.jsx(t.code,{children:`"caterpillar hotdog"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Многострочный поиск без учета регистра (флаги `,c.jsx(t.code,{children:`is`}),`)`]}),`: Использует флаги `,c.jsx(t.code,{children:`i`}),` (регистронезависимость) и `,c.jsx(t.code,{children:`s`}),` (dotAll — точка совпадает с переносом строки `,c.jsx(t.code,{children:`\\n`}),`), благодаря чему слова могут находиться в разных абзацах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Дедупликация слов`}),`: Автоматически удаляет повторяющиеся слова в запросе через `,c.jsx(t.code,{children:`Set`}),`, исключая избыточные lookahead-группы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое экранирование спецсимволов`}),`: Безопасно экранирует метасимволы через `,c.jsx(t.code,{children:`escapeExp`}),` (`,c.jsx(t.code,{children:`.`}),`, `,c.jsx(t.code,{children:`*`}),`, `,c.jsx(t.code,{children:`+`}),`, `,c.jsx(t.code,{children:`?`}),`, `,c.jsx(t.code,{children:`$`}),`, `,c.jsx(t.code,{children:`^`}),`, `,c.jsx(t.code,{children:`[`}),`, `,c.jsx(t.code,{children:`]`}),`, `,c.jsx(t.code,{children:`(`}),`, `,c.jsx(t.code,{children:`)`}),`, `,c.jsx(t.code,{children:`|`}),`, `,c.jsx(t.code,{children:`\\`}),`, `,c.jsx(t.code,{children:`/`}),`), предотвращая синтаксические ошибки и ReDoS-уязвимости при вводе пользовательских данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Детерминированный фоллбэк `,c.jsx(t.code,{children:`/^/`})]}),`: При пустом запросе, строке только из пробелов, нестроковых типах или превышении лимита длины возвращает выражение `,c.jsx(t.code,{children:`/^/`}),` (совпадает с началом любой строки). Это позволяет при пустом поле поиска отображать полный список элементов без дополнительных проверок `,c.jsx(t.code,{children:`if (!search)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоморфность и безопасность для SSR`}),`: Чистая функция без обращений к глобальным объектам браузера.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Лимит длины применяется к исходной строке вместе с внешними пробелами; `,c.jsx(t.code,{children:`trim()`}),` используется при выделении слов. Дедупликация через `,c.jsx(t.code,{children:`Set`}),` сравнивает точное написание токенов, а регистронезависимое сопоставление обеспечивает флаг `,c.jsx(t.code,{children:`i`}),`. Возвращаемый matcher предназначен для проверки наличия всех слов, а не для извлечения текста совпадения.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: unknown`}),` — (Необязательно) Строка поиска из одного или нескольких слов через пробел, либо любое входное значение запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — (Необязательно) Максимально допустимая длина строки поиска. По умолчанию `,c.jsx(t.code,{children:`128`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`RegExp`}),` — Регулярное выражение с флагами `,c.jsx(t.code,{children:`is`}),`. Если строка `,c.jsx(t.code,{children:`search`}),` пустая, не является строкой или превышает `,c.jsx(t.code,{children:`limit`}),`, возвращается `,c.jsx(t.code,{children:`/^/`}),` (совпадает с любой строкой).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getSearchExp } from '@dxtmisha/functional-basic'

// 1. Базовый поиск "И" по нескольким словам (порядок не имеет значения)
const regex = getSearchExp('foo bar')

console.log(regex.test('foo bar baz'))  // true  — содержит оба слова
console.log(regex.test('bar foo'))      // true  — порядок не важен
console.log(regex.test('foo only'))     // false — слово "bar" отсутствует

// 2. Многострочный поиск через флаг s (dotAll)
const multilineRegex = getSearchExp('заголовок описание')
const targetText = 'Заголовок: Карточка товара\\nОписание: Высокое качество'
console.log(multilineRegex.test(targetText)) // true

// 3. Автоматическое экранирование спецсимволов RegExp
const priceRegex = getSearchExp('цена $10.00')
console.log(priceRegex.test('Итоговая цена $10.00 за штуку')) // true
console.log(priceRegex.test('Итоговая цена X10Y00 за штуку')) // false

// 4. Дедупликация слов в запросе
const deduplicatedRegex = getSearchExp('яблоко яблоко яблоко')
console.log(deduplicatedRegex.source) // '^(?=.*?яблоко)'

// 5. Безопасная обработка пустых строк, нестроковых значений и лимитов
getSearchExp('').source             // '^' (совпадает со всеми элементами)
getSearchExp('   ').source          // '^'
getSearchExp(null).source           // '^'
getSearchExp(undefined).source      // '^'
getSearchExp('длинный текст', 4).source // '^' (превышен лимит 4)

// 6. Практический пример: фильтрация массива данных
const searchInput = 'разработчик senior'
const searchPattern = getSearchExp(searchInput)

const employees = [
  { name: 'Алексей Смирнов', position: 'Senior Frontend разработчик' },
  { name: 'Борис Иванов', position: 'Junior разработчик' },
  { name: 'Сергей Петров', position: 'Senior Product Manager' }
]

const matchedEmployees = employees.filter(employee =>
  searchPattern.test(\`\${employee.name} \${employee.position}\`)
)
// Результат: [ { name: 'Алексей Смирнов', position: 'Senior Frontend разработчик' } ]
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};