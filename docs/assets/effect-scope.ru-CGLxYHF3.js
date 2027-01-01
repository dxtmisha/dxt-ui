import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/9. Глобальная область эффектов`}),`
`,c.jsx(n.h1,{id:`глобальная-область-эффектов`,children:`Глобальная область эффектов`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.strong,{children:`EffectScopeGlobal`}),` предоставляет доступ к единой, долгоживущей области действия эффектов (`,c.jsx(n.strong,{children:`EffectScope`}),`) в `,c.jsx(n.strong,{children:`Vue 3`}),`. Это позволяет создавать реактивные зависимости (watch, computed), которые не зависят от жизненного цикла конкретных компонентов.`]}),`
`,c.jsx(n.h2,{id:`особенности`,children:`Особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Персистентность`}),`: Эффекты, запущенные через этот класс, живут на протяжении всего времени работы приложения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоляция`}),`: Позволяет группировать глобальные реактивные процессы в одном месте для предотвращения утечек памяти.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Контроль`}),`: Все созданные внутри `,c.jsx(n.code,{children:`run()`}),` зависимости автоматически связываются с глобальным контекстом.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsx(n.p,{children:`Обычно используется для настройки глобальных слушателей или вычисляемых свойств, которые должны быть доступны во всем приложении.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { watch, ref } from 'vue'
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
`,c.jsxs(n.p,{children:[`Этот подход гарантирует, что даже если компонент, инициировавший создание этого `,c.jsx(n.code,{children:`watch`}),`, будет уничтожен (unmounted), наблюдатель продолжит свою работу.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};