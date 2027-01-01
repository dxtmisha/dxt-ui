import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional/Composables/useTimerRef - Countdown timer`}),`
`,c.jsx(n.h1,{id:`usetimerref`,children:c.jsx(n.code,{children:`useTimerRef`})}),`
`,c.jsxs(n.p,{children:[`Reactive countdown timer composable backed by `,c.jsx(n.code,{children:`secondToTime`}),`, with timestamp-based remaining calculation and automatic cleanup when the current Vue scope is disposed.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Timestamp Precision`}),`: Calculates `,c.jsx(n.code,{children:`remaining`}),` time from `,c.jsx(n.code,{children:`Date.now()`}),` and the target end timestamp rather than counting ticks, avoiding cumulative drift.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Formatted Output`}),`: Computes `,c.jsx(n.code,{children:`seconds`}),` (rounded up with `,c.jsx(n.code,{children:`Math.ceil`}),`) and `,c.jsx(n.code,{children:`format`}),` (`,c.jsx(n.code,{children:`MM:SS`}),` or `,c.jsx(n.code,{children:`HH:MM:SS`}),` via `,c.jsx(n.code,{children:`secondToTime`}),`, returning `,c.jsx(n.code,{children:`''`}),` when inactive).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Restarts & Guards`}),`: Calling `,c.jsx(n.code,{children:`start(delay)`}),` resets any active interval cleanly; non-positive, `,c.jsx(n.code,{children:`NaN`}),`, or `,c.jsx(n.code,{children:`Infinity`}),` delays stop the timer immediately, and invalid `,c.jsx(n.code,{children:`interval`}),` values fall back to `,c.jsx(n.code,{children:`1000`}),` ms.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Cleanup`}),`: Registers `,c.jsx(n.code,{children:`stop`}),` with `,c.jsx(n.code,{children:`onScopeDispose`}),` when invoked inside an active Vue `,c.jsx(n.code,{children:`EffectScope`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: UseTimerRefOptions`}),` `,c.jsx(n.em,{children:`(optional)`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`interval?: number`}),` — tick interval in milliseconds (default: `,c.jsx(n.code,{children:`1000`}),`; invalid values fall back to `,c.jsx(n.code,{children:`1000`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasHour?: boolean`}),` — forces `,c.jsx(n.code,{children:`HH:MM:SS`}),` formatting in `,c.jsx(n.code,{children:`format`}),` instead of `,c.jsx(n.code,{children:`MM:SS`}),` (default: `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onFinish?: () => void`}),` — callback invoked when the countdown reaches zero.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Returns (`,c.jsx(n.code,{children:`UseTimerRefReturn`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remaining: ComputedRef<number>`}),` — remaining time in milliseconds (`,c.jsx(n.code,{children:`0`}),` when inactive).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`seconds: ComputedRef<number>`}),` — remaining whole seconds rounded up (`,c.jsx(n.code,{children:`Math.ceil`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`format: ComputedRef<string>`}),` — formatted remaining time (`,c.jsx(n.code,{children:`MM:SS`}),` or `,c.jsx(n.code,{children:`HH:MM:SS`}),`), or `,c.jsx(n.code,{children:`''`}),` when stopped.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isActive: ComputedRef<boolean>`}),` — whether the countdown is currently running (`,c.jsx(n.code,{children:`remaining.value > 0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`start: (delay: number) => void`}),` — starts or restarts the countdown for the given delay in milliseconds.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stop: () => void`}),` — stops the countdown, clears the interval, and resets remaining time to `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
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
`,c.jsx(n.h2,{id:`ssr--lifecycle`,children:`SSR & Lifecycle`}),`
`,c.jsxs(n.p,{children:[`Creating the composable via `,c.jsx(n.code,{children:`useTimerRef()`}),` is safe in SSR because no interval is started until `,c.jsx(n.code,{children:`start()`}),` is explicitly called. Call `,c.jsx(n.code,{children:`start()`}),` in client-side event handlers or lifecycle hooks (such as `,c.jsx(n.code,{children:`onMounted`}),`) rather than unconditionally during server setup; inside components or `,c.jsx(n.code,{children:`effectScope`}),`, active intervals are automatically cleared on dispose via `,c.jsx(n.code,{children:`onScopeDispose`}),`.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};