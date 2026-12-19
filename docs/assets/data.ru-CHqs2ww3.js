import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/10. Переменные и Данные`}),`
`,c.jsx(n.h1,{id:`переменные-и-данные`,children:`Переменные и Данные`}),`
`,c.jsxs(n.p,{children:[`Набор утилит для надежной проверки типов, безопасного преобразования данных и эффективной манипуляции объектами и массивами. Эти функции помогают избежать ошибок `,c.jsx(n.code,{children:`undefined`}),` и упрощают обработку сложных структур.`]}),`
`,c.jsx(n.h2,{id:`проверка-типов-is`,children:`Проверка типов (is...)`}),`
`,c.jsx(n.p,{children:`Функции для определения типа и содержимого переменных.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { isFilled, isObject, isFunction } from '@dxtmisha/functional-basic'

// 1. Проверка на наличие контента (не пустая строка/массив/объект)
isFilled('hello') // true
isFilled([])      // false

// 2. Проверка на объект (включает массивы, исключает null)
isObject({ a: 1 }) // true
isObject([1, 2])   // true

// 3. Проверка на объект без массивов
isObjectNotArray({ a: 1 }) // true
isObjectNotArray([1, 2])   // false

// 4. Проверка, является ли значение функцией
isFunction(() => {}) // true
`})}),`
`,c.jsx(n.h2,{id:`преобразование-to`,children:`Преобразование (to...)`}),`
`,c.jsx(n.p,{children:`Утилиты для приведения данных к нужному типу или формату.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { toNumber, toArray, toCamelCase, transformation } from '@dxtmisha/functional-basic'

// 1. Приведение к числу (с поддержкой очистки строк)
toNumber('100.50 px') // 100.5

// 2. Гарантированный массив
toArray('single') // ['single']
toArray([1, 2])   // [1, 2]

// 3. Автоматическое определение типа из строки
transformation('true')  // true (boolean)
transformation('12.5')  // 12.5 (number)
transformation('{"a":1}') // { a: 1 } (object)

// 4. Форматирование строк
toCamelCase('background-color') // 'backgroundColor'
`})}),`
`,c.jsx(n.h2,{id:`манипуляция-данными`,children:`Манипуляция данными`}),`
`,c.jsx(n.p,{children:`Методы для глубокого копирования и безопасного доступа к свойствам.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { copyObject, getItemByPath, getObjectNoUndefined } from '@dxtmisha/functional-basic'

// 1. Глубокое копирование объекта
const clone = copyObject(original)

// 2. Безопасное получение значения по пути
const value = getItemByPath(myData, 'user.profile.name')

// 3. Очистка объекта от пустых значений
const cleaned = getObjectNoUndefined({ a: 1, b: undefined, c: null }, null) 
// { a: 1, b: undefined } (удалит только c: null)
`})}),`
`,c.jsx(n.h2,{id:`работа-с-массивами`,children:`Работа с массивами`}),`
`,c.jsx(n.p,{children:`Утилиты для фильтрации и итерации.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { uniqueArray, forEach } from '@dxtmisha/functional-basic'

// 1. Удаление дубликатов
uniqueArray([1, 2, 2, 3, 1]) // [1, 2, 3]

// 2. Универсальный итератор (для массивов и объектов)
forEach([10, 20], (value, index) => {
  console.log(\`\${index}: \${value}\`)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};