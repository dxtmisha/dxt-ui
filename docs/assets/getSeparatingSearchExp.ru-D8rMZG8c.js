import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/Поиск и RegExp/getSeparatingSearchExp - Создание RegExp для поиска по отдельным словам`}),`
`,c.jsx(n.h1,{id:`getseparatingsearchexp`,children:c.jsx(n.code,{children:`getSeparatingSearchExp`})}),`
`,c.jsxs(n.p,{children:[`Утилита, строящая регистронезависимое глобальное регулярное выражение `,c.jsx(n.code,{children:`RegExp`}),` для поиска строк, содержащих `,c.jsx(n.strong,{children:`любое`}),` из слов поисковой строки (разделение пробелом), либо клонирующая переданный `,c.jsx(n.code,{children:`RegExp`}),` с сохранением его шаблона и флагов.`]}),`
`,c.jsxs(n.p,{children:[`Уникальные слова разбиваются пробелами, сортируются по убыванию длины, экранируются и объединяются оператором «или» `,c.jsx(n.code,{children:`|`}),` внутри захватывающей группы `,c.jsx(n.code,{children:`(...)`}),`. Это необходимо для поиска, фильтрации и подсветки совпадений (highlighting) хотя бы по одному из введённых слов.`]}),`
`,c.jsx(n.h3,{id:`ключевые-возможности`,children:`Ключевые возможности:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Многословный поиск по дизъюнкции (OR-logic)`}),`: Разделяет строку по любым пробельным символам (`,c.jsx(n.code,{children:`/\\s+/`}),`) и объединяет слова оператором `,c.jsx(n.code,{children:`|`}),` внутри захватывающей группы `,c.jsx(n.code,{children:`(слово1|слово2)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от затенения префиксов (Prefix Shadowing)`}),`: Автоматическая сортировка токенов по убыванию длины гарантирует, что длинные слова имеют приоритет над своими префиксами в регулярном выражении (`,c.jsx(n.code,{children:`caterpillar`}),` совпадет полностью, а не обрежется до `,c.jsx(n.code,{children:`cat`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Регистронезависимая дедупликация`}),`: Устранение повторяющихся слов без учёта регистра предотвращает разрастание шаблона и создание избыточных альтернативных ветвей (например, `,c.jsx(n.code,{children:`apple Apple APPLE`}),` превращается в компактный `,c.jsx(n.code,{children:`(apple)`}),` с флагом `,c.jsx(n.code,{children:`ig`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Надежное экранирование специальных символов`}),`: Автоматически экранирует все метасимволы регулярных выражений через `,c.jsx(n.code,{children:`escapeExp`}),`, предотвращая синтаксические сбои и уязвимости ReDoS при вводе спецсимволов (`,c.jsx(n.code,{children:`.`}),`, `,c.jsx(n.code,{children:`*`}),`, `,c.jsx(n.code,{children:`+`}),`, `,c.jsx(n.code,{children:`?`}),`, `,c.jsx(n.code,{children:`$`}),`, `,c.jsx(n.code,{children:`[`}),`, `,c.jsx(n.code,{children:`]`}),`, `,c.jsx(n.code,{children:`(`}),`, `,c.jsx(n.code,{children:`)`}),`, `,c.jsx(n.code,{children:`|`}),` и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное клонирование RegExp`}),`: При передаче существующего объекта `,c.jsx(n.code,{children:`RegExp`}),` создаёт новый экземпляр со сбросом `,c.jsx(n.code,{children:`lastIndex = 0`}),`, исключая взаимное влияние и состояние гонки между независимыми вызовами.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Гарантированный безопасный fallback `,c.jsx(n.code,{children:`/(?!)/`})]}),`: При пустом вводе, строке только из пробелов, превышении лимита длины или передаче пустого регулярного выражения `,c.jsx(n.code,{children:`/(?:)/`}),` возвращает отрицательный lookahead `,c.jsx(n.code,{children:`/(?!)/`}),`, который никогда ни с чем не совпадает (в отличие от опасного `,c.jsx(n.code,{children:`/(?:)/`}),`, приводящего к бесконечным циклам).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоморфность и полная SSR-совместимость`}),`: Чистая функция без побочных эффектов, не зависящая от окружения браузера (`,c.jsx(n.code,{children:`window`}),` или `,c.jsx(n.code,{children:`document`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Лимит проверяется после обрезки внешних пробелов. Строковый запрос приводится к нижнему регистру; слова одинаковой длины сохраняют порядок ввода. Готовый `,c.jsx(n.code,{children:`RegExp`}),` клонируется без изменения его шаблона и не проходит ограничение длины строкового запроса.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search?: unknown`}),` — Строка поиска, состоящая из одного или нескольких слов, разделённых пробелами, объект `,c.jsx(n.code,{children:`RegExp`}),` или произвольное значение запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — (Необязательно) Максимальная длина строки поиска (игнорируется, если передан `,c.jsx(n.code,{children:`RegExp`}),`). По умолчанию `,c.jsx(n.code,{children:`128`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`RegExp`}),` — Регулярное выражение с флагами `,c.jsx(n.code,{children:`ig`}),` (без учёта регистра, глобальный) для строковых запросов или клонированный `,c.jsx(n.code,{children:`RegExp`}),`, если был передан `,c.jsx(n.code,{children:`RegExp`}),`. Если строка поиска пуста, `,c.jsx(n.code,{children:`limit <= 0`}),`, превышает `,c.jsx(n.code,{children:`limit`}),` или передан пустой `,c.jsx(n.code,{children:`RegExp`}),` (`,c.jsx(n.code,{children:`/(?:)/`}),` или `,c.jsx(n.code,{children:`new RegExp('')`}),`), возвращается `,c.jsx(n.code,{children:`/(?!)/`}),` (регулярное выражение, которое никогда ни с чем не совпадает).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { getSeparatingSearchExp } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};