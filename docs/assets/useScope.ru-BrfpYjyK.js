import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useScope - Область эффектов`}),`
`,c.jsx(t.h1,{id:`usescope`,children:c.jsx(t.code,{children:`useScope`})}),`
`,c.jsxs(t.p,{children:[`Composable для захвата текущего или целевого контекста `,c.jsx(t.code,{children:`EffectScope`}),` в `,c.jsx(t.strong,{children:`Vue 3`}),` с вспомогательными методами проверки активности и безопасного запуска синхронных и асинхронных операций.`]}),`
`,c.jsxs(t.p,{children:[`При завершении или остановке скоупа (`,c.jsx(t.code,{children:`scope.stop()`}),`) вызовы функций автоматически прекращаются, а устаревшие асинхронные задачи отменяются и не изменяют состояние.`]}),`
`,c.jsx(t.h2,{id:`параметры`,children:`Параметры`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetScope`}),` (`,c.jsx(t.code,{children:`EffectScope | undefined`}),`, по умолчанию `,c.jsx(t.code,{children:`getCurrentScope()`}),`) — целевая область эффектов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`возвращаемое-значение`,children:`Возвращаемое значение`}),`
`,c.jsxs(t.p,{children:[`Возвращает объект `,c.jsx(t.code,{children:`UseScopeItem`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`scope`}),` (`,c.jsx(t.code,{children:`EffectScope | undefined`}),`) — текущий экземпляр области эффектов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is()`}),` (`,c.jsx(t.code,{children:`() => boolean`}),`) — возвращает `,c.jsx(t.code,{children:`true`}),`, если область активна или отсутствует (выполнение вне скоупа), и `,c.jsx(t.code,{children:`false`}),`, если область была остановлена.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`run<T>(callback: () => T): T | undefined`}),` — выполняет синхронный колбэк внутри области эффектов при её наличии. Если область остановлена, возвращает `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`runAsync<T>(callback: (isCurrent: () => boolean) => Promise<T> | T): Promise<T | undefined>`}),` — выполняет асинхронную операцию. Если запускается новый вызов или скоуп останавливается, результат устаревшего вызова отбрасывается, а ошибки подавляются.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsx(t.h3,{id:`1-синхронное-выполнение-с-привязкой-к-скоупу`,children:`1. Синхронное выполнение с привязкой к скоупу`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { effectScope } from 'vue'
import { useScope } from '@dxtmisha/functional'

const scope = effectScope()
const { is, run } = useScope(scope)

if (is()) {
  run(() => {
    // Выполняется внутри scope
  })
}
`})}),`
`,c.jsx(t.h3,{id:`2-защита-асинхронных-операций-от-состояния-гонки-race-conditions`,children:`2. Защита асинхронных операций от состояния гонки (Race Conditions)`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useScope } from '@dxtmisha/functional'

const { runAsync } = useScope()

async function loadData(query: string) {
  const result = await runAsync(async (isCurrent) => {
    const response = await fetch(\`/api/search?q=\${query}\`)
    const data = await response.json()

    // Проверяем, актуален ли еще текущий запуск
    if (!isCurrent()) {
      return undefined
    }

    return data
  })

  return result
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};