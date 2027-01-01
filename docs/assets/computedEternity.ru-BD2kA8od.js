import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/computedEternity - Постоянное вычисляемое свойство`}),`
`,c.jsx(t.h1,{id:`computedeternity`,children:c.jsx(t.code,{children:`computedEternity`})}),`
`,c.jsxs(t.p,{children:[`Создаёт вычисляемое свойство, которое вычисляется по требованию и кешируется. Значение обновляется автоматически при изменении реактивных зависимостей, но только если к нему был осуществлён доступ хотя бы один раз. Наблюдатель запускается в `,c.jsx(t.code,{children:`EffectScopeGlobal`}),` и остаётся активным на протяжении всей работы приложения, что удобно для свойств, которые должны сохраняться глобально после первого обращения.`]}),`
`,c.jsxs(t.p,{children:[`Если асинхронные вычисления пересекаются, значение обновляет только последнее вычисление; результаты и ошибки устаревших вычислений игнорируются. Пока последнее вычисление ожидается, сохраняется предыдущее значение или `,c.jsx(t.code,{children:`initialState`}),`. Вне DOM-среды (SSR) вычисление пропускается и возвращается начальное значение.`]}),`
`,c.jsxs(t.p,{children:[`При ошибке актуального вычисления кешированное значение сбрасывается к `,c.jsx(t.code,{children:`initialState`}),`, а ошибка передаётся в `,c.jsx(t.code,{children:`ErrorCenter`}),` (группа `,c.jsx(t.code,{children:`functional`}),`, код `,c.jsx(t.code,{children:`computed-eternity`}),`). Попытка записи в возвращаемый ref также отправляет ошибку только для чтения в `,c.jsx(t.code,{children:`ErrorCenter`}),`. Реактивные зависимости должны читаться до первого выражения `,c.jsx(t.code,{children:`await`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getter: (() => Promise<T> | T) | Promise<T> | T`}),` — Синхронная или асинхронная функция, промис или прямое значение; реактивные зависимости отслеживаются до первого `,c.jsx(t.code,{children:`await`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initialState?: (() => I) | I`}),` — Начальное кешированное значение или фабрика, выполняемая сразу при создании ref.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`Ref<ComputedEternityValue<T, I>>`}),` — Реактивный custom ref с начальным или последним актуальным результатом.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { computedEternity } from '@dxtmisha/functional'

// Начальное значение
const status = computedEternity(async () => {
  await new Promise(resolve => setTimeout(resolve, 1000))
  return 'online'
}, 'offline')
// status.value будет 'offline' до завершения выполнения геттера

// Асинхронный геттер - будет вызван только при первом обращении к 'data.value'
const data = computedEternity(async () => {
  const response = await fetch('/api/data')
  return response.json()
})

// Реактивная зависимость с начальным значением
const count = ref(1)
const double = computedEternity(() => count.value * 2, 0)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};