import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Functions/computedByLanguage - Вычисляемое свойство по языку`}),`
`,c.jsx(n.h1,{id:`computedbylanguage`,children:c.jsx(n.code,{children:`computedByLanguage`})}),`
`,c.jsx(n.p,{children:`Создаёт реактивное вычисляемое свойство, которое автоматически пересчитывается при изменении текущего языка или зависимостей внутри геттеров.`}),`
`,c.jsx(n.h3,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsx(n.p,{children:`Функция выполняет проверку в следующем порядке:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка языка`}),`: Проверяет наличие установленного языка через `,c.jsx(n.code,{children:`GeoRef.get().value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка условий`}),`: Если передан параметр `,c.jsx(n.code,{children:`conditions`}),`, он вызывается для дополнительной проверки (например, проверка прав доступа или состояния загрузки данных).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Выполнение основного геттера`}),`: Если обе проверки выше прошли успешно, вызывается `,c.jsx(n.code,{children:`getter`}),`. Если он возвращает значение (не `,c.jsx(n.code,{children:`undefined`}),`), это значение становится результатом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Резервный вариант`}),`: Если любая из проверок не прошла или `,c.jsx(n.code,{children:`getter`}),` вернул `,c.jsx(n.code,{children:`undefined`}),`, выполняется `,c.jsx(n.code,{children:`getterNone`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getter: ComputedGetter<T>`}),` — Основная логика получения значения. Вызывается только если язык установлен и условия выполнены.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getterNone?: D | (() => D)`}),` — Резервное значение или функция, возвращающая его. Вызывается как "план Б". По умолчанию: `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`conditions?: () => boolean`}),` — Функция-условие. Служит "затвором" (gatekeeper): если она возвращает `,c.jsx(n.code,{children:`false`}),`, основной `,c.jsx(n.code,{children:`getter`}),` даже не будет запущен.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`debugOptions?: DebuggerOptions`}),` — Опции отладки реактивных вычислений Vue.js.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`ComputedRef<T | (D extends () => infer DR ? DR : D)>`}),` — Реактивное вычисляемое свойство.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { computedByLanguage } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};