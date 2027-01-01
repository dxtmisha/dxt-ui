import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/9. Глобальная область эффектов`}),`
`,c.jsx(t.h1,{id:`глобальная-область-эффектов`,children:`Глобальная область эффектов`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.strong,{children:`EffectScopeGlobal`}),` предоставляет доступ к единой, долгоживущей области действия эффектов (`,c.jsx(t.strong,{children:`EffectScope`}),`) в `,c.jsx(t.strong,{children:`Vue 3`}),`. Это позволяет создавать реактивные зависимости (watch, computed), которые не зависят от жизненного цикла конкретных компонентов.`]}),`
`,c.jsx(t.h2,{id:`особенности`,children:`Особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Персистентность`}),`: Эффекты, запущенные через этот класс, живут на протяжении всего времени работы приложения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоляция`}),`: Позволяет группировать глобальные реактивные процессы в одном месте для предотвращения утечек памяти.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Контроль`}),`: Все созданные внутри `,c.jsx(t.code,{children:`run()`}),` зависимости автоматически связываются с глобальным контекстом.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsx(t.p,{children:`Обычно используется для настройки глобальных слушателей или вычисляемых свойств, которые должны быть доступны во всем приложении.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { watch, ref } from 'vue'
import { EffectScopeGlobal } from '@dxtmisha/functional'

const globalState = ref(0)

// 1. Запуск глобального процесса
EffectScopeGlobal.run(() => {
  watch(globalState, (val) => {
    console.log('Глобальное состояние изменилось:', val)
  })
})

// 2. Создание долгоживущих computed-свойств
const persistentValue = EffectScopeGlobal.run(() => {
  return computed(() => globalState.value * 2)
})
`})}),`
`,c.jsxs(t.p,{children:[`Этот подход гарантирует, что даже если компонент, инициировавший создание этого `,c.jsx(t.code,{children:`watch`}),`, будет уничтожен (unmounted), наблюдатель продолжит свою работу.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};