import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/computedByLanguage - Вычисляемое свойство по языку`}),`
`,c.jsx(t.h1,{id:`computedbylanguage`,children:c.jsx(t.code,{children:`computedByLanguage`})}),`
`,c.jsx(t.p,{children:`Создаёт реактивное вычисляемое свойство, которое автоматически пересчитывается при изменении текущего языка или зависимостей внутри геттеров.`}),`
`,c.jsx(t.h3,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsx(t.p,{children:`Функция выполняет проверку в следующем порядке:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка языка`}),`: Проверяет наличие установленного языка через `,c.jsx(t.code,{children:`GeoRef.get().value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка условий`}),`: Если передан параметр `,c.jsx(t.code,{children:`conditions`}),`, он вызывается для дополнительной проверки (например, проверка прав доступа или состояния загрузки данных).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Выполнение основного геттера`}),`: Если обе проверки выше прошли успешно, вызывается `,c.jsx(t.code,{children:`getter`}),`. Если он возвращает значение (не `,c.jsx(t.code,{children:`undefined`}),`), это значение становится результатом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Резервный вариант`}),`: Если любая из проверок не прошла или `,c.jsx(t.code,{children:`getter`}),` вернул `,c.jsx(t.code,{children:`undefined`}),`, выполняется `,c.jsx(t.code,{children:`getterNone`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getter: ComputedGetter<T>`}),` — Основная логика получения значения. Вызывается только если язык установлен и условия выполнены.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getterNone?: D | (() => D)`}),` — Резервное значение или функция, возвращающая его. Вызывается как "план Б". По умолчанию: `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`conditions?: () => boolean`}),` — Функция-условие. Служит "затвором" (gatekeeper): если она возвращает `,c.jsx(t.code,{children:`false`}),`, основной `,c.jsx(t.code,{children:`getter`}),` даже не будет запущен.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`debugOptions?: DebuggerOptions`}),` — Опции отладки реактивных вычислений Vue.js.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`ComputedRef<T | (D extends () => infer DR ? DR : D)>`}),` — Реактивное вычисляемое свойство.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { computedByLanguage } from '@dxtmisha/functional'
import { ref } from 'vue'

// Базовый пример
const label = computedByLanguage(() => translateKey('hello'))

// С резервным значением
const title = computedByLanguage(
  () => translateKey('page.title'),
  () => 'Untitled'
)

// С дополнительным условием
const isReady = ref(true)
const content = computedByLanguage(
  () => translateKey('content'),
  () => 'Loading...',
  () => isReady.value
)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};