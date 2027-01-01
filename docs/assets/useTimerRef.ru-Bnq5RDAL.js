import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useTimerRef - Таймер обратного отсчёта`}),`
`,c.jsx(t.h1,{id:`usetimerref`,children:c.jsx(t.code,{children:`useTimerRef`})}),`
`,c.jsxs(t.p,{children:[`Реактивный composable-хук таймера обратного отсчёта на базе `,c.jsx(t.code,{children:`secondToTime`}),` с расчётом остатка времени по временным меткам и автоматической очисткой при уничтожении текущего скоупа Vue.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Точность по временным меткам`}),`: вычисляет `,c.jsx(t.code,{children:`remaining`}),` через разницу `,c.jsx(t.code,{children:`Date.now()`}),` и целевой метки окончания вместо подсчёта тиков, исключая накопление погрешности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Форматированный вывод`}),`: вычисляет `,c.jsx(t.code,{children:`seconds`}),` (с округлением вверх через `,c.jsx(t.code,{children:`Math.ceil`}),`) и `,c.jsx(t.code,{children:`format`}),` (`,c.jsx(t.code,{children:`MM:SS`}),` или `,c.jsx(t.code,{children:`HH:MM:SS`}),` через `,c.jsx(t.code,{children:`secondToTime`}),`, либо `,c.jsx(t.code,{children:`''`}),` при остановке).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасный перезапуск и валидация`}),`: повторный вызов `,c.jsx(t.code,{children:`start(delay)`}),` корректно пересоздаёт интервал; неположительные значения, `,c.jsx(t.code,{children:`NaN`}),` и `,c.jsx(t.code,{children:`Infinity`}),` останавливают таймер, а некорректный `,c.jsx(t.code,{children:`interval`}),` откатывается к `,c.jsx(t.code,{children:`1000`}),` мс.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая очистка`}),`: при вызове внутри активного `,c.jsx(t.code,{children:`EffectScope`}),` регистрирует `,c.jsx(t.code,{children:`stop`}),` в `,c.jsx(t.code,{children:`onScopeDispose`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: UseTimerRefOptions`}),` `,c.jsx(t.em,{children:`(необязательно)`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`interval?: number`}),` — интервал обновления в миллисекундах (по умолчанию `,c.jsx(t.code,{children:`1000`}),`; при некорректном значении используется `,c.jsx(t.code,{children:`1000`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasHour?: boolean`}),` — принудительно использует формат `,c.jsx(t.code,{children:`HH:MM:SS`}),` в `,c.jsx(t.code,{children:`format`}),` вместо `,c.jsx(t.code,{children:`MM:SS`}),` (по умолчанию `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onFinish?: () => void`}),` — функция обратного вызова, выполняемая по завершении отсчёта.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Возвращает (`,c.jsx(t.code,{children:`UseTimerRefReturn`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remaining: ComputedRef<number>`}),` — оставшееся время в миллисекундах (`,c.jsx(t.code,{children:`0`}),` в остановленном состоянии).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seconds: ComputedRef<number>`}),` — оставшееся количество целых секунд с округлением вверх (`,c.jsx(t.code,{children:`Math.ceil`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`format: ComputedRef<string>`}),` — отформатированное время (`,c.jsx(t.code,{children:`MM:SS`}),` или `,c.jsx(t.code,{children:`HH:MM:SS`}),`), либо `,c.jsx(t.code,{children:`''`}),` при остановке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isActive: ComputedRef<boolean>`}),` — флаг активности таймера (`,c.jsx(t.code,{children:`remaining.value > 0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`start: (delay: number) => void`}),` — запускает или перезапускает отсчёт на указанную длительность в миллисекундах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stop: () => void`}),` — останавливает таймер, очищает интервал и сбрасывает остаток времени в `,c.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-vue`,children:`<script setup lang="ts">
import { useTimerRef } from '@dxtmisha/functional'

const {
  format,
  isActive,
  seconds,
  start,
  stop
} = useTimerRef({
  onFinish: () => {
    console.log('Отсчёт завершён')
  }
})

const sendCode = () => {
  start(60_000)
}
<\/script>

<template>
  <div>
    <button :disabled="isActive" @click="sendCode">
      {{ isActive ? \`Повторно через \${format} (\${seconds}с)\` : 'Отправить код' }}
    </button>
    <button v-if="isActive" @click="stop">
      Сбросить
    </button>
  </div>
</template>
`})}),`
`,c.jsx(t.h2,{id:`ssr-и-жизненный-цикл`,children:`SSR и жизненный цикл`}),`
`,c.jsxs(t.p,{children:[`Инициализация `,c.jsx(t.code,{children:`useTimerRef()`}),` безопасна для SSR, так как интервал не запускается до явного вызова `,c.jsx(t.code,{children:`start()`}),`. Вызывайте `,c.jsx(t.code,{children:`start()`}),` в клиентских обработчиках событий или хуках жизненного цикла (например, `,c.jsx(t.code,{children:`onMounted`}),`), а не безусловно во время серверного `,c.jsx(t.code,{children:`setup()`}),`; внутри компонентов и `,c.jsx(t.code,{children:`effectScope`}),` активный интервал автоматически очищается через `,c.jsx(t.code,{children:`onScopeDispose`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};