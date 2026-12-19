import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{c as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isFunction - Проверка на функцию`}),`
`,l.jsx(n.h1,{id:`isfunction`,children:l.jsx(n.code,{children:`isFunction`})}),`
`,l.jsx(n.p,{children:`Предикат типа распознаёт объекты-функции, включая обычные функции, конструкторы классов и функции из других контекстов.`}),`
`,l.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Проверка значения`}),` — Использует `,l.jsx(n.code,{children:`typeof callback === 'function'`}),` без обхода цепочки прототипов.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Поддержка кросс-контекстов (Cross-Realm & Iframe)`}),` — Корректно определяет функции из соседних фреймов (iframe), отдельных окон и изолированных контекстов Node.js VM, где стандартный `,l.jsx(n.code,{children:`instanceof Function`}),` завершается с `,l.jsx(n.code,{children:`false`}),` из-за разных экземпляров прототипов.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Полный охват исполняемых сущностей`}),` — Распознает все виды функций: обычные объявления, стрелочные функции, асинхронные функции (`,l.jsx(n.code,{children:`async`}),`), функции-генераторы (`,l.jsx(n.code,{children:`function*`}),`), ES6-классы, встроенные конструкторы (`,l.jsx(n.code,{children:`Date`}),`, `,l.jsx(n.code,{children:`Array`}),`, `,l.jsx(n.code,{children:`Function`}),`), связанные функции (`,l.jsx(n.code,{children:`bind`}),`) и обернутые через `,l.jsx(n.code,{children:`Proxy`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Сужение типов в TypeScript`}),` — Сохраняет известные сигнатуры вызова и конструктора при сужении объединения, а для `,l.jsx(n.code,{children:`unknown`}),` и `,l.jsx(n.code,{children:`any`}),` сужает тип до `,l.jsx(n.code,{children:`FunctionAnyType`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Безопасность к ложным и неисполняемым значениям`}),` — Возвращает `,l.jsx(n.code,{children:`false`}),` для `,l.jsx(n.code,{children:`null`}),`, `,l.jsx(n.code,{children:`undefined`}),`, `,l.jsx(n.code,{children:`0`}),`, `,l.jsx(n.code,{children:`false`}),`, `,l.jsx(n.code,{children:`NaN`}),`, пустых строк, массивов, регулярных выражений и объектов с псевдо-методами `,l.jsx(n.code,{children:`call`}),`/`,l.jsx(n.code,{children:`apply`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.strong,{children:`Изоморфность и SSR`}),` — Чистая функция без побочных эффектов, не зависящая от специфики браузера или DOM.`]}),`
`]}),`
`,l.jsx(n.p,{children:l.jsx(n.strong,{children:`Параметры:`})}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`callback: T`}),` — Проверяемое значение.`]}),`
`]}),`
`,l.jsxs(n.p,{children:[l.jsx(n.strong,{children:`Возвращает:`}),`
`,l.jsx(n.code,{children:`boolean`}),` — Возвращает `,l.jsx(n.code,{children:`true`}),` для объектов-функций (сужая `,l.jsx(n.code,{children:`callback`}),` до соответствующей функции/конструктора или `,l.jsx(n.code,{children:`FunctionAnyType`}),`) и `,l.jsx(n.code,{children:`false`}),` для остальных значений.`]}),`
`,l.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(i,{language:`typescript`,code:`
import { isFunction } from '@dxtmisha/functional-basic'

// 1. Стандартные, стрелочные и асинхронные функции
isFunction(function regular() {})        // true
isFunction(() => 'arrow')                // true
isFunction(async () => 'async')          // true
isFunction(function* generator() {})     // true

// 2. ES6-классы и встроенные конструкторы
class MyService {}
isFunction(MyService)                    // true
isFunction(Date)                         // true
isFunction(Array)                        // true
isFunction(Math.max)                     // true

// 3. Связанные функции и прокси-обертки
const greet = (name: string) => \`Привет, \${name}!\`
const boundGreet = greet.bind(null, 'Алексей')
const proxiedGreet = new Proxy(greet, {})

isFunction(boundGreet)                   // true
isFunction(proxiedGreet)                 // true

// 4. Неисполняемые объекты, массивы и экземпляры классов
isFunction({})                           // false
isFunction(new MyService())              // false
isFunction([() => {}])                   // false
isFunction(/regex/)                      // false
isFunction({ call: () => {} })           // false

// 5. Примитивы и ложные значения
isFunction(null)                         // false
isFunction(undefined)                    // false
isFunction(0)                            // false
isFunction(false)                        // false
isFunction('function() {}')              // false

// 6. Сужение типов в TypeScript
function execute(handler: string | (() => number)): number {
if (isFunction(handler)) {
  // TypeScript сужает handler до () => number
  return handler()
}

return Number(handler)
}
`})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};