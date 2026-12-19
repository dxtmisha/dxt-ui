import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Functions/watchEffectAsync - Асинхронный реактивный наблюдатель с проверкой актуальности`}),`
`,c.jsx(n.h1,{id:`watcheffectasync`,children:c.jsx(n.code,{children:`watchEffectAsync`})}),`
`,c.jsxs(n.p,{children:[`Расширенная асинхронная версия `,c.jsx(n.code,{children:`watchEffect`}),` из Vue 3, предоставляющая функцию проверки актуальности `,c.jsx(n.code,{children:`isCurrent`}),` первым аргументом колбэка.`]}),`
`,c.jsxs(n.p,{children:[`Автоматически отслеживает жизненный цикл текущей итерации наблюдателя с помощью встроенного механизма `,c.jsx(n.code,{children:`onCleanup`}),`: при повторном срабатывании эффекта, остановке наблюдателя или уничтожении `,c.jsx(n.code,{children:`effectScope`}),` функция `,c.jsx(n.code,{children:`isCurrent()`}),` начинает возвращать `,c.jsx(n.code,{children:`false`}),`. Это предотвращает состояние гонки (race conditions) при выполнении асинхронных операций без необходимости вручную объявлять флаги и регистрировать `,c.jsx(n.code,{children:`onCleanup`}),`.`]}),`
`,c.jsx(n.p,{children:`В среде SSR выполнение эффекта автоматически пропускается и возвращается пустая функция остановки для предотвращения фоновых асинхронных утечек памяти.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`effect: (isCurrent: () => boolean, onCleanup: (cleanupFunction: () => void) => void) => Promise<void>`}),` — Функция эффекта. Принимает проверку `,c.jsx(n.code,{children:`isCurrent`}),` и функцию регистрации очистки `,c.jsx(n.code,{children:`onCleanup`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: WatchEffectOptions`}),` — Опции конфигурации наблюдателя Vue.js (`,c.jsx(n.code,{children:`flush`}),`, `,c.jsx(n.code,{children:`onTrack`}),`, `,c.jsx(n.code,{children:`onTrigger`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`WatchStopHandle`}),` — Функция для остановки реактивного эффекта.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { watchEffectAsync } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};