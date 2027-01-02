import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useTimerRef - Countdown timer`}),`
`,c.jsx(t.h1,{id:`usetimerref`,children:c.jsx(t.code,{children:`useTimerRef`})}),`
`,c.jsxs(t.p,{children:[`Reactive countdown timer composable backed by `,c.jsx(t.code,{children:`secondToTime`}),`, with timestamp-based remaining calculation and automatic cleanup when the current Vue scope is disposed.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Timestamp Precision`}),`: Calculates `,c.jsx(t.code,{children:`remaining`}),` time from `,c.jsx(t.code,{children:`Date.now()`}),` and the target end timestamp rather than counting ticks, avoiding cumulative drift.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Formatted Output`}),`: Computes `,c.jsx(t.code,{children:`seconds`}),` (rounded up with `,c.jsx(t.code,{children:`Math.ceil`}),`) and `,c.jsx(t.code,{children:`format`}),` (`,c.jsx(t.code,{children:`MM:SS`}),` or `,c.jsx(t.code,{children:`HH:MM:SS`}),` via `,c.jsx(t.code,{children:`secondToTime`}),`, returning `,c.jsx(t.code,{children:`''`}),` when inactive).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Restarts & Guards`}),`: Calling `,c.jsx(t.code,{children:`start(delay)`}),` resets any active interval cleanly; non-positive, `,c.jsx(t.code,{children:`NaN`}),`, or `,c.jsx(t.code,{children:`Infinity`}),` delays stop the timer immediately, and invalid `,c.jsx(t.code,{children:`interval`}),` values fall back to `,c.jsx(t.code,{children:`1000`}),` ms.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Cleanup`}),`: Registers `,c.jsx(t.code,{children:`stop`}),` with `,c.jsx(t.code,{children:`onScopeDispose`}),` when invoked inside an active Vue `,c.jsx(t.code,{children:`EffectScope`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: UseTimerRefOptions`}),` `,c.jsx(t.em,{children:`(optional)`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`interval?: number`}),` — tick interval in milliseconds (default: `,c.jsx(t.code,{children:`1000`}),`; invalid values fall back to `,c.jsx(t.code,{children:`1000`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasHour?: boolean`}),` — forces `,c.jsx(t.code,{children:`HH:MM:SS`}),` formatting in `,c.jsx(t.code,{children:`format`}),` instead of `,c.jsx(t.code,{children:`MM:SS`}),` (default: `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onFinish?: () => void`}),` — callback invoked when the countdown reaches zero.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Returns (`,c.jsx(t.code,{children:`UseTimerRefReturn`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remaining: ComputedRef<number>`}),` — remaining time in milliseconds (`,c.jsx(t.code,{children:`0`}),` when inactive).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`seconds: ComputedRef<number>`}),` — remaining whole seconds rounded up (`,c.jsx(t.code,{children:`Math.ceil`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`format: ComputedRef<string>`}),` — formatted remaining time (`,c.jsx(t.code,{children:`MM:SS`}),` or `,c.jsx(t.code,{children:`HH:MM:SS`}),`), or `,c.jsx(t.code,{children:`''`}),` when stopped.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isActive: ComputedRef<boolean>`}),` — whether the countdown is currently running (`,c.jsx(t.code,{children:`remaining.value > 0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`start: (delay: number) => void`}),` — starts or restarts the countdown for the given delay in milliseconds.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stop: () => void`}),` — stops the countdown, clears the interval, and resets remaining time to `,c.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`example`,children:`Example`}),`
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
    console.log('Countdown finished')
  }
})

const sendCode = () => {
  start(60_000)
}
<\/script>

<template>
  <div>
    <button :disabled="isActive" @click="sendCode">
      {{ isActive ? \`Resend in \${format} (\${seconds}s)\` : 'Send code' }}
    </button>
    <button v-if="isActive" @click="stop">
      Reset
    </button>
  </div>
</template>
`})}),`
`,c.jsx(t.h2,{id:`ssr--lifecycle`,children:`SSR & Lifecycle`}),`
`,c.jsxs(t.p,{children:[`Creating the composable via `,c.jsx(t.code,{children:`useTimerRef()`}),` is safe in SSR because no interval is started until `,c.jsx(t.code,{children:`start()`}),` is explicitly called. Call `,c.jsx(t.code,{children:`start()`}),` in client-side event handlers or lifecycle hooks (such as `,c.jsx(t.code,{children:`onMounted`}),`) rather than unconditionally during server setup; inside components or `,c.jsx(t.code,{children:`effectScope`}),`, active intervals are automatically cleared on dispose via `,c.jsx(t.code,{children:`onScopeDispose`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};