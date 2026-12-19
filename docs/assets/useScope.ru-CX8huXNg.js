import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Composables/useScope - Область эффектов`}),`
`,c.jsx(n.h1,{id:`usescope`,children:c.jsx(n.code,{children:`useScope`})}),`
`,c.jsxs(n.p,{children:[`Composable для захвата текущего или целевого контекста `,c.jsx(n.code,{children:`EffectScope`}),` в `,c.jsx(n.strong,{children:`Vue 3`}),` с вспомогательными методами проверки активности и безопасного запуска синхронных и асинхронных операций.`]}),`
`,c.jsxs(n.p,{children:[`При завершении или остановке скоупа (`,c.jsx(n.code,{children:`scope.stop()`}),`) вызовы функций автоматически прекращаются, а устаревшие асинхронные задачи отменяются и не изменяют состояние.`]}),`
`,c.jsx(n.h2,{id:`параметры`,children:`Параметры`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetScope`}),` (`,c.jsx(n.code,{children:`EffectScope | undefined`}),`, по умолчанию `,c.jsx(n.code,{children:`getCurrentScope()`}),`) — целевая область эффектов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`возвращаемое-значение`,children:`Возвращаемое значение`}),`
`,c.jsxs(n.p,{children:[`Возвращает объект `,c.jsx(n.code,{children:`UseScopeItem`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`scope`}),` (`,c.jsx(n.code,{children:`EffectScope | undefined`}),`) — текущий экземпляр области эффектов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is()`}),` (`,c.jsx(n.code,{children:`() => boolean`}),`) — возвращает `,c.jsx(n.code,{children:`true`}),`, если область активна или отсутствует (выполнение вне скоупа), и `,c.jsx(n.code,{children:`false`}),`, если область была остановлена.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`run<T>(callback: () => T): T | undefined`}),` — выполняет синхронный колбэк внутри области эффектов при её наличии. Если область остановлена, возвращает `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`runAsync<T>(callback: (isCurrent: () => boolean) => Promise<T> | T): Promise<T | undefined>`}),` — выполняет асинхронную операцию. Если запускается новый вызов или скоуп останавливается, результат устаревшего вызова отбрасывается, а ошибки подавляются.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsx(n.h3,{id:`1-синхронное-выполнение-с-привязкой-к-скоупу`,children:`1. Синхронное выполнение с привязкой к скоупу`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { effectScope } from 'vue'
import { useScope } from '@dxtmisha/functional'

const scope = effectScope()
const { is, run } = useScope(scope)

if (is()) {
  run(() => {
    // Выполняется внутри scope
  })
}
`})}),`
`,c.jsx(n.h3,{id:`2-защита-асинхронных-операций-от-состояния-гонки-race-conditions`,children:`2. Защита асинхронных операций от состояния гонки (Race Conditions)`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useScope } from '@dxtmisha/functional'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};