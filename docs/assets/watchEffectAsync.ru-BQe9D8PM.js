import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Functions/watchEffectAsync - Асинхронный реактивный наблюдатель с проверкой актуальности`}),`
`,c.jsx(t.h1,{id:`watcheffectasync`,children:c.jsx(t.code,{children:`watchEffectAsync`})}),`
`,c.jsxs(t.p,{children:[`Расширенная асинхронная версия `,c.jsx(t.code,{children:`watchEffect`}),` из Vue 3, предоставляющая функцию проверки актуальности `,c.jsx(t.code,{children:`isCurrent`}),` первым аргументом колбэка.`]}),`
`,c.jsxs(t.p,{children:[`Автоматически отслеживает жизненный цикл текущей итерации наблюдателя с помощью встроенного механизма `,c.jsx(t.code,{children:`onCleanup`}),`: при повторном срабатывании эффекта, остановке наблюдателя или уничтожении `,c.jsx(t.code,{children:`effectScope`}),` функция `,c.jsx(t.code,{children:`isCurrent()`}),` начинает возвращать `,c.jsx(t.code,{children:`false`}),`. Это предотвращает состояние гонки (race conditions) при выполнении асинхронных операций без необходимости вручную объявлять флаги и регистрировать `,c.jsx(t.code,{children:`onCleanup`}),`.`]}),`
`,c.jsx(t.p,{children:`В среде SSR выполнение эффекта автоматически пропускается и возвращается пустая функция остановки для предотвращения фоновых асинхронных утечек памяти.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`effect: (isCurrent: () => boolean, onCleanup: (cleanupFunction: () => void) => void) => Promise<void>`}),` — Функция эффекта. Принимает проверку `,c.jsx(t.code,{children:`isCurrent`}),` и функцию регистрации очистки `,c.jsx(t.code,{children:`onCleanup`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: WatchEffectOptions`}),` — Опции конфигурации наблюдателя Vue.js (`,c.jsx(t.code,{children:`flush`}),`, `,c.jsx(t.code,{children:`onTrack`}),`, `,c.jsx(t.code,{children:`onTrigger`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`WatchStopHandle`}),` — Функция для остановки реактивного эффекта.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { watchEffectAsync } from '@dxtmisha/functional'
import { ref } from 'vue'

const query = ref('')
const results = ref<string[]>([])

// Асинхронная операция с защитой от устаревших ответов
watchEffectAsync(async (isCurrent) => {
  const currentQuery = query.value
  const response = await fetch(\`/api/search?q=\${currentQuery}\`)
  const data = await response.json()

  // Проверяем, актуален ли еще этот ответ
  if (isCurrent()) {
    results.value = data
  }
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};