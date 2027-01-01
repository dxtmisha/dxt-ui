import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Composables/useTimerRef - Таймер обратного отсчёта`}),`
`,c.jsx(n.h1,{id:`usetimerref`,children:c.jsx(n.code,{children:`useTimerRef`})}),`
`,c.jsxs(n.p,{children:[`Реактивный composable-хук таймера обратного отсчёта на базе `,c.jsx(n.code,{children:`secondToTime`}),` с расчётом остатка времени по временным меткам и автоматической очисткой при уничтожении текущего скоупа Vue.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Точность по временным меткам`}),`: вычисляет `,c.jsx(n.code,{children:`remaining`}),` через разницу `,c.jsx(n.code,{children:`Date.now()`}),` и целевой метки окончания вместо подсчёта тиков, исключая накопление погрешности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Форматированный вывод`}),`: вычисляет `,c.jsx(n.code,{children:`seconds`}),` (с округлением вверх через `,c.jsx(n.code,{children:`Math.ceil`}),`) и `,c.jsx(n.code,{children:`format`}),` (`,c.jsx(n.code,{children:`MM:SS`}),` или `,c.jsx(n.code,{children:`HH:MM:SS`}),` через `,c.jsx(n.code,{children:`secondToTime`}),`, либо `,c.jsx(n.code,{children:`''`}),` при остановке).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасный перезапуск и валидация`}),`: повторный вызов `,c.jsx(n.code,{children:`start(delay)`}),` корректно пересоздаёт интервал; неположительные значения, `,c.jsx(n.code,{children:`NaN`}),` и `,c.jsx(n.code,{children:`Infinity`}),` останавливают таймер, а некорректный `,c.jsx(n.code,{children:`interval`}),` откатывается к `,c.jsx(n.code,{children:`1000`}),` мс.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая очистка`}),`: при вызове внутри активного `,c.jsx(n.code,{children:`EffectScope`}),` регистрирует `,c.jsx(n.code,{children:`stop`}),` в `,c.jsx(n.code,{children:`onScopeDispose`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: UseTimerRefOptions`}),` `,c.jsx(n.em,{children:`(необязательно)`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`interval?: number`}),` — интервал обновления в миллисекундах (по умолчанию `,c.jsx(n.code,{children:`1000`}),`; при некорректном значении используется `,c.jsx(n.code,{children:`1000`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasHour?: boolean`}),` — принудительно использует формат `,c.jsx(n.code,{children:`HH:MM:SS`}),` в `,c.jsx(n.code,{children:`format`}),` вместо `,c.jsx(n.code,{children:`MM:SS`}),` (по умолчанию `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onFinish?: () => void`}),` — функция обратного вызова, выполняемая по завершении отсчёта.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Возвращает (`,c.jsx(n.code,{children:`UseTimerRefReturn`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remaining: ComputedRef<number>`}),` — оставшееся время в миллисекундах (`,c.jsx(n.code,{children:`0`}),` в остановленном состоянии).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seconds: ComputedRef<number>`}),` — оставшееся количество целых секунд с округлением вверх (`,c.jsx(n.code,{children:`Math.ceil`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`format: ComputedRef<string>`}),` — отформатированное время (`,c.jsx(n.code,{children:`MM:SS`}),` или `,c.jsx(n.code,{children:`HH:MM:SS`}),`), либо `,c.jsx(n.code,{children:`''`}),` при остановке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isActive: ComputedRef<boolean>`}),` — флаг активности таймера (`,c.jsx(n.code,{children:`remaining.value > 0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`start: (delay: number) => void`}),` — запускает или перезапускает отсчёт на указанную длительность в миллисекундах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stop: () => void`}),` — останавливает таймер, очищает интервал и сбрасывает остаток времени в `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-vue`,children:`<script setup lang="ts">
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
`,c.jsx(n.h2,{id:`ssr-и-жизненный-цикл`,children:`SSR и жизненный цикл`}),`
`,c.jsxs(n.p,{children:[`Инициализация `,c.jsx(n.code,{children:`useTimerRef()`}),` безопасна для SSR, так как интервал не запускается до явного вызова `,c.jsx(n.code,{children:`start()`}),`. Вызывайте `,c.jsx(n.code,{children:`start()`}),` в клиентских обработчиках событий или хуках жизненного цикла (например, `,c.jsx(n.code,{children:`onMounted`}),`), а не безусловно во время серверного `,c.jsx(n.code,{children:`setup()`}),`; внутри компонентов и `,c.jsx(n.code,{children:`effectScope`}),` активный интервал автоматически очищается через `,c.jsx(n.code,{children:`onScopeDispose`}),`.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};