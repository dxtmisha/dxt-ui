import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/12. Регулярные выражения`}),`
`,c.jsx(r.h1,{id:`регулярные-выражения`,children:`Регулярные выражения`}),`
`,c.jsx(r.p,{children:`Набор утилит для упрощения работы с регулярными выражениями. Включает методы для безопасного экранирования пользовательского ввода и генерации сложных паттернов для поиска "по всем словам" или "хотя бы по одному".`}),`
`,c.jsx(r.h2,{id:`экранирование-и-создание`,children:`Экранирование и создание`}),`
`,c.jsx(r.p,{children:`Безопасное использование строк внутри регулярных выражений без риска синтаксических ошибок.`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-javascript`,children:`import { escapeExp, getExp, isRegExp } from '@dxtmisha/functional-basic'

// 1. Экранирование спецсимволов (.*+?^\${}()|[\\]\\/-)
const safeText = escapeExp('price block ($)') // 'price block \\(\\$\\)'

// 2. Быстрое создание объекта RegExp с флагами
const regex = getExp('search-term', 'ig') 

// 3. Проверка на регулярное выражение (включая cross-realm)
const isPattern = isRegExp(regex) // true
`})}),`
`,c.jsx(r.h2,{id:`поисковые-паттерны`,children:`Поисковые паттерны`}),`
`,c.jsx(r.p,{children:`Специализированные генераторы для реализации функционала поиска и фильтрации.`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-javascript`,children:`import { 
  getSearchExp, 
  getSeparatingSearchExp, 
  getExactSearchExp 
} from '@dxtmisha/functional-basic'

// 1. Поиск "содержит все слова" (в любом порядке)
// Подойдет для: "купить машину красную" -> найдет "красную машину купить"
const searchAll = getSearchExp('красная машина')

// 2. Поиск "хотя бы одно слово" (через ИЛИ)
const searchAny = getSeparatingSearchExp('apple orange') // (apple|orange)

// 3. Точное совпадение фразы без учёта регистра
const exact = getExactSearchExp('React Router') // Найдет 'React Router', но не 'React и Router'
`})}),`
`,c.jsx(r.h2,{id:`практический-пример`,children:`Практический пример`}),`
`,c.jsx(r.p,{children:`Использование в фильтрации массивов данных:`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-javascript`,children:`const search = 'Иван Разработчик'
const regex = getSearchExp(search)

const users = [
  { name: 'Иван Сергеев', job: 'Ведущий разработчик' },
  { name: 'Петр Иванов', job: 'Дизайнер' }
]

// Найдет первого пользователя, так как его данные содержат оба слова
const filtered = users.filter(u => \`\${u.name} \${u.job}\`.match(regex))
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};