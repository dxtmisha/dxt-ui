import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Functions/linkAbortSignals - Связывание AbortSignal с AbortController`}),`
`,c.jsx(t.h1,{id:`linkabortsignals`,children:c.jsx(t.code,{children:`linkAbortSignals`})}),`
`,c.jsxs(t.p,{children:[`Связывает один или несколько опциональных экземпляров `,c.jsx(t.code,{children:`AbortSignal`}),` с целевым `,c.jsx(t.code,{children:`AbortController`}),`, чтобы отмена любого исходного сигнала немедленно прерывала контроллер с тем же `,c.jsx(t.code,{children:`reason`}),`. Возвращает `,c.jsx(t.code,{children:`controller`}),` и идемпотентную функцию `,c.jsx(t.code,{children:`cleanup()`}),` для снятия слушателей и предотвращения утечек памяти.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Немедленно возвращает объект с пустым `,c.jsx(t.code,{children:`cleanup()`}),`, если целевой `,c.jsx(t.code,{children:`controller`}),` уже отменён или передан пустой массив сигналов.`]}),`
`,c.jsxs(t.li,{children:[`Безопасно игнорирует `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),` и ссылки на собственный сигнал (`,c.jsx(t.code,{children:`signal === controller.signal`}),`), а также устраняет дубликаты за `,c.jsx(t.code,{children:`O(n)`}),` через `,c.jsx(t.code,{children:`Set`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Проверяет все исходные сигналы на состояние отмены `,c.jsx(t.strong,{children:`до`}),` регистрации слушателей: если хотя бы один сигнал уже отменён, немедленно вызывает `,c.jsx(t.code,{children:`controller.abort(signal.reason)`}),` с причиной первого отменённого сигнала и не навешивает ни одного слушателя.`]}),`
`,c.jsxs(t.li,{children:[`Подписывается на каждый уникальный активный сигнал с опцией `,c.jsx(t.code,{children:`{ once: true }`}),`. При отмене любого из них сразу снимает все соседние слушатели и передаёт `,c.jsx(t.code,{children:`signal.reason`}),` (включая falsy-значения вроде `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),` или `,c.jsx(t.code,{children:`null`}),`) в `,c.jsx(t.code,{children:`controller.abort()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Вызов `,c.jsx(t.code,{children:`cleanup()`}),` снимает все оставшиеся слушатели `,c.jsx(t.code,{children:`abort`}),` и очищает внутренние ссылки, благодаря чему повторные вызовы безопасны и не выполняют лишней работы.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`signals: ReadonlyArray<AbortSignal | null | undefined>`}),` — Исходные сигналы отмены для отслеживания. `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`null`}),`, дубликаты и сам `,c.jsx(t.code,{children:`controller.signal`}),` безопасно игнорируются.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller?: AbortController`}),` — Опциональный существующий `,c.jsx(t.code,{children:`AbortController`}),` для связывания (по умолчанию: `,c.jsx(t.code,{children:`new AbortController()`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Возвращает (`,c.jsx(t.code,{children:`AiLinkedAbortController`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller: AbortController`}),` — Целевой контроллер отмены, срабатывающий при отмене любого связанного исходного сигнала.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cleanup: () => void`}),` — Идемпотентная функция, снимающая все зарегистрированные слушатели события `,c.jsx(t.code,{children:`abort`}),` с исходных сигналов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { linkAbortSignals } from '@dxtmisha/ai'

// Связывание нескольких опциональных сигналов с новым AbortController и гарантированной очисткой
const requestController = new AbortController()
const timeoutSignal = AbortSignal.timeout(5000)

const { controller, cleanup } = linkAbortSignals([
  requestController.signal,
  timeoutSignal,
  undefined
])

try {
  await fetch('/api/generate', { signal: controller.signal })
} finally {
  cleanup()
}

// Связывание с существующим пользовательским AbortController
const sharedController = new AbortController()
const linked = linkAbortSignals([requestController.signal], sharedController)

requestController.abort(new Error('Отменено пользователем'))
// sharedController.signal.aborted === true
// sharedController.signal.reason.message === 'Отменено пользователем'

linked.cleanup()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};