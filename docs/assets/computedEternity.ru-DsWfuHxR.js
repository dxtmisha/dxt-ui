import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Functions/computedEternity - Постоянное вычисляемое свойство`}),`
`,c.jsx(n.h1,{id:`computedeternity`,children:c.jsx(n.code,{children:`computedEternity`})}),`
`,c.jsxs(n.p,{children:[`Создаёт вычисляемое свойство, которое вычисляется по требованию и кешируется. Значение обновляется автоматически при изменении реактивных зависимостей, но только если к нему был осуществлён доступ хотя бы один раз. Наблюдатель запускается в `,c.jsx(n.code,{children:`EffectScopeGlobal`}),` и остаётся активным на протяжении всей работы приложения, что удобно для свойств, которые должны сохраняться глобально после первого обращения.`]}),`
`,c.jsxs(n.p,{children:[`Если асинхронные вычисления пересекаются, значение обновляет только последнее вычисление; результаты и ошибки устаревших вычислений игнорируются. Пока последнее вычисление ожидается, сохраняется предыдущее значение или `,c.jsx(n.code,{children:`initialState`}),`. Вне DOM-среды (SSR) вычисление пропускается и возвращается начальное значение.`]}),`
`,c.jsxs(n.p,{children:[`При ошибке актуального вычисления кешированное значение сбрасывается к `,c.jsx(n.code,{children:`initialState`}),`, а ошибка передаётся в `,c.jsx(n.code,{children:`ErrorCenter`}),` (группа `,c.jsx(n.code,{children:`functional`}),`, код `,c.jsx(n.code,{children:`computed-eternity`}),`). Попытка записи в возвращаемый ref также отправляет ошибку только для чтения в `,c.jsx(n.code,{children:`ErrorCenter`}),`. Реактивные зависимости должны читаться до первого выражения `,c.jsx(n.code,{children:`await`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getter: (() => Promise<T> | T) | Promise<T> | T`}),` — Синхронная или асинхронная функция, промис или прямое значение; реактивные зависимости отслеживаются до первого `,c.jsx(n.code,{children:`await`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initialState?: (() => I) | I`}),` — Начальное кешированное значение или фабрика, выполняемая сразу при создании ref.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`Ref<ComputedEternityValue<T, I>>`}),` — Реактивный custom ref с начальным или последним актуальным результатом.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};