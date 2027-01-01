import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Поиск и RegExp/getSeparatingSearchExp - Создание RegExp для поиска по отдельным словам`}),`
`,c.jsx(t.h1,{id:`getseparatingsearchexp`,children:c.jsx(t.code,{children:`getSeparatingSearchExp`})}),`
`,c.jsxs(t.p,{children:[`Утилита, строящая регистронезависимое глобальное регулярное выражение `,c.jsx(t.code,{children:`RegExp`}),` для поиска строк, содержащих `,c.jsx(t.strong,{children:`любое`}),` из слов поисковой строки (разделение пробелом), либо клонирующая переданный `,c.jsx(t.code,{children:`RegExp`}),` с сохранением его шаблона и флагов.`]}),`
`,c.jsxs(t.p,{children:[`Уникальные слова разбиваются пробелами, сортируются по убыванию длины, экранируются и объединяются оператором «или» `,c.jsx(t.code,{children:`|`}),` внутри захватывающей группы `,c.jsx(t.code,{children:`(...)`}),`. Это необходимо для поиска, фильтрации и подсветки совпадений (highlighting) хотя бы по одному из введённых слов.`]}),`
`,c.jsx(t.h3,{id:`ключевые-возможности`,children:`Ключевые возможности:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Многословный поиск по дизъюнкции (OR-logic)`}),`: Разделяет строку по любым пробельным символам (`,c.jsx(t.code,{children:`/\\s+/`}),`) и объединяет слова оператором `,c.jsx(t.code,{children:`|`}),` внутри захватывающей группы `,c.jsx(t.code,{children:`(слово1|слово2)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от затенения префиксов (Prefix Shadowing)`}),`: Автоматическая сортировка токенов по убыванию длины гарантирует, что длинные слова имеют приоритет над своими префиксами в регулярном выражении (`,c.jsx(t.code,{children:`caterpillar`}),` совпадет полностью, а не обрежется до `,c.jsx(t.code,{children:`cat`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Регистронезависимая дедупликация`}),`: Устранение повторяющихся слов без учёта регистра предотвращает разрастание шаблона и создание избыточных альтернативных ветвей (например, `,c.jsx(t.code,{children:`apple Apple APPLE`}),` превращается в компактный `,c.jsx(t.code,{children:`(apple)`}),` с флагом `,c.jsx(t.code,{children:`ig`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Надежное экранирование специальных символов`}),`: Автоматически экранирует все метасимволы регулярных выражений через `,c.jsx(t.code,{children:`escapeExp`}),`, предотвращая синтаксические сбои и уязвимости ReDoS при вводе спецсимволов (`,c.jsx(t.code,{children:`.`}),`, `,c.jsx(t.code,{children:`*`}),`, `,c.jsx(t.code,{children:`+`}),`, `,c.jsx(t.code,{children:`?`}),`, `,c.jsx(t.code,{children:`$`}),`, `,c.jsx(t.code,{children:`[`}),`, `,c.jsx(t.code,{children:`]`}),`, `,c.jsx(t.code,{children:`(`}),`, `,c.jsx(t.code,{children:`)`}),`, `,c.jsx(t.code,{children:`|`}),` и др.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасное клонирование RegExp`}),`: При передаче существующего объекта `,c.jsx(t.code,{children:`RegExp`}),` создаёт новый экземпляр со сбросом `,c.jsx(t.code,{children:`lastIndex = 0`}),`, исключая взаимное влияние и состояние гонки между независимыми вызовами.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Гарантированный безопасный fallback `,c.jsx(t.code,{children:`/(?!)/`})]}),`: При пустом вводе, строке только из пробелов, превышении лимита длины или передаче пустого регулярного выражения `,c.jsx(t.code,{children:`/(?:)/`}),` возвращает отрицательный lookahead `,c.jsx(t.code,{children:`/(?!)/`}),`, который никогда ни с чем не совпадает (в отличие от опасного `,c.jsx(t.code,{children:`/(?:)/`}),`, приводящего к бесконечным циклам).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоморфность и полная SSR-совместимость`}),`: Чистая функция без побочных эффектов, не зависящая от окружения браузера (`,c.jsx(t.code,{children:`window`}),` или `,c.jsx(t.code,{children:`document`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Лимит проверяется после обрезки внешних пробелов. Строковый запрос приводится к нижнему регистру; слова одинаковой длины сохраняют порядок ввода. Готовый `,c.jsx(t.code,{children:`RegExp`}),` клонируется без изменения его шаблона и не проходит ограничение длины строкового запроса.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`search?: unknown`}),` — Строка поиска, состоящая из одного или нескольких слов, разделённых пробелами, объект `,c.jsx(t.code,{children:`RegExp`}),` или произвольное значение запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — (Необязательно) Максимальная длина строки поиска (игнорируется, если передан `,c.jsx(t.code,{children:`RegExp`}),`). По умолчанию `,c.jsx(t.code,{children:`128`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`RegExp`}),` — Регулярное выражение с флагами `,c.jsx(t.code,{children:`ig`}),` (без учёта регистра, глобальный) для строковых запросов или клонированный `,c.jsx(t.code,{children:`RegExp`}),`, если был передан `,c.jsx(t.code,{children:`RegExp`}),`. Если строка поиска пуста, `,c.jsx(t.code,{children:`limit <= 0`}),`, превышает `,c.jsx(t.code,{children:`limit`}),` или передан пустой `,c.jsx(t.code,{children:`RegExp`}),` (`,c.jsx(t.code,{children:`/(?:)/`}),` или `,c.jsx(t.code,{children:`new RegExp('')`}),`), возвращается `,c.jsx(t.code,{children:`/(?!)/`}),` (регулярное выражение, которое никогда ни с чем не совпадает).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { getSeparatingSearchExp } from '@dxtmisha/functional-basic'

// 1. Стандартный многословный поиск (OR-логика)
const searchExpression = getSeparatingSearchExp('apple banana')

console.log('an apple and banana'.match(searchExpression)) 
// ['apple', 'banana']

// 2. Предотвращение затенения префиксов (сортировка по длине)
// 'caterpillar' проверяется раньше, чем 'cat'
const prefixExpression = getSeparatingSearchExp('cat caterpillar')
const matchedWord = 'caterpillar'.match(prefixExpression)?.[0]
console.log(matchedWord) // 'caterpillar'

// 3. Автоматическое экранирование метасимволов
const symbolsExpression = getSeparatingSearchExp('C++ $10 .')
console.log(symbolsExpression.test('Code in C++')) // true
console.log(symbolsExpression.test('Total: $10'))  // true

// 4. Клонирование существующего RegExp с изоляцией lastIndex
const originalRegExp = /match/g
originalRegExp.lastIndex = 3

const clonedExpression = getSeparatingSearchExp(originalRegExp)
console.log(clonedExpression.lastIndex) // 0
console.log(originalRegExp.lastIndex)   // 3 (исходный не изменился)

// 5. Безопасная обработка пустых строк и лимита длины
getSeparatingSearchExp('').toString()      // '/(?!)/' (никогда не совпадает)
getSeparatingSearchExp('   ').toString()   // '/(?!)/'
getSeparatingSearchExp('text', 0)          // '/(?!)/'

// 6. Подсветка текста и токенизация
const highlightExpression = getSeparatingSearchExp('vue vite')
const sourceText = 'Awesome vue and vite setup'

const highlightedHtml = sourceText.replace(
  highlightExpression,
  matchedText => \`<mark>\${matchedText}</mark>\`
)
// 'Awesome <mark>vue</mark> and <mark>vite</mark> setup'

const tokens = sourceText.split(highlightExpression)
// ['Awesome ', 'vue', ' and ', 'vite', ' setup']
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};