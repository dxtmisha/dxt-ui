import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,c,f as i,s,z as o}from"./blocks-Cup6idoX.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/Типы и проверки/isFunction - Проверка на функцию`}),`
`,l.jsx(t.h1,{id:`isfunction`,children:l.jsx(t.code,{children:`isFunction`})}),`
`,l.jsx(t.p,{children:`Предикат типа распознаёт объекты-функции, включая обычные функции, конструкторы классов и функции из других контекстов.`}),`
`,l.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Проверка значения`}),` — Использует `,l.jsx(t.code,{children:`typeof callback === 'function'`}),` без обхода цепочки прототипов.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Поддержка кросс-контекстов (Cross-Realm & Iframe)`}),` — Корректно определяет функции из соседних фреймов (iframe), отдельных окон и изолированных контекстов Node.js VM, где стандартный `,l.jsx(t.code,{children:`instanceof Function`}),` завершается с `,l.jsx(t.code,{children:`false`}),` из-за разных экземпляров прототипов.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Полный охват исполняемых сущностей`}),` — Распознает все виды функций: обычные объявления, стрелочные функции, асинхронные функции (`,l.jsx(t.code,{children:`async`}),`), функции-генераторы (`,l.jsx(t.code,{children:`function*`}),`), ES6-классы, встроенные конструкторы (`,l.jsx(t.code,{children:`Date`}),`, `,l.jsx(t.code,{children:`Array`}),`, `,l.jsx(t.code,{children:`Function`}),`), связанные функции (`,l.jsx(t.code,{children:`bind`}),`) и обернутые через `,l.jsx(t.code,{children:`Proxy`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Сужение типов в TypeScript`}),` — Сохраняет известные сигнатуры вызова и конструктора при сужении объединения, а для `,l.jsx(t.code,{children:`unknown`}),` и `,l.jsx(t.code,{children:`any`}),` сужает тип до `,l.jsx(t.code,{children:`FunctionAnyType`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Безопасность к ложным и неисполняемым значениям`}),` — Возвращает `,l.jsx(t.code,{children:`false`}),` для `,l.jsx(t.code,{children:`null`}),`, `,l.jsx(t.code,{children:`undefined`}),`, `,l.jsx(t.code,{children:`0`}),`, `,l.jsx(t.code,{children:`false`}),`, `,l.jsx(t.code,{children:`NaN`}),`, пустых строк, массивов, регулярных выражений и объектов с псевдо-методами `,l.jsx(t.code,{children:`call`}),`/`,l.jsx(t.code,{children:`apply`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.strong,{children:`Изоморфность и SSR`}),` — Чистая функция без побочных эффектов, не зависящая от специфики браузера или DOM.`]}),`
`]}),`
`,l.jsx(t.p,{children:l.jsx(t.strong,{children:`Параметры:`})}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`callback: T`}),` — Проверяемое значение.`]}),`
`]}),`
`,l.jsxs(t.p,{children:[l.jsx(t.strong,{children:`Возвращает:`}),`
`,l.jsx(t.code,{children:`boolean`}),` — Возвращает `,l.jsx(t.code,{children:`true`}),` для объектов-функций (сужая `,l.jsx(t.code,{children:`callback`}),` до соответствующей функции/конструктора или `,l.jsx(t.code,{children:`FunctionAnyType`}),`) и `,l.jsx(t.code,{children:`false`}),` для остальных значений.`]}),`
`,l.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,l.jsx(c,{language:`typescript`,code:`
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
`})]})}function r(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{r as default};