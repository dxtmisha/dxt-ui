import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Functions/linkAbortSignals - Связывание AbortSignal с AbortController`}),`
`,c.jsx(n.h1,{id:`linkabortsignals`,children:c.jsx(n.code,{children:`linkAbortSignals`})}),`
`,c.jsxs(n.p,{children:[`Связывает один или несколько опциональных экземпляров `,c.jsx(n.code,{children:`AbortSignal`}),` с целевым `,c.jsx(n.code,{children:`AbortController`}),`, чтобы отмена любого исходного сигнала немедленно прерывала контроллер с тем же `,c.jsx(n.code,{children:`reason`}),`. Возвращает `,c.jsx(n.code,{children:`controller`}),` и идемпотентную функцию `,c.jsx(n.code,{children:`cleanup()`}),` для снятия слушателей и предотвращения утечек памяти.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Немедленно возвращает объект с пустым `,c.jsx(n.code,{children:`cleanup()`}),`, если целевой `,c.jsx(n.code,{children:`controller`}),` уже отменён или передан пустой массив сигналов.`]}),`
`,c.jsxs(n.li,{children:[`Безопасно игнорирует `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),` и ссылки на собственный сигнал (`,c.jsx(n.code,{children:`signal === controller.signal`}),`), а также устраняет дубликаты за `,c.jsx(n.code,{children:`O(n)`}),` через `,c.jsx(n.code,{children:`Set`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Проверяет все исходные сигналы на состояние отмены `,c.jsx(n.strong,{children:`до`}),` регистрации слушателей: если хотя бы один сигнал уже отменён, немедленно вызывает `,c.jsx(n.code,{children:`controller.abort(signal.reason)`}),` с причиной первого отменённого сигнала и не навешивает ни одного слушателя.`]}),`
`,c.jsxs(n.li,{children:[`Подписывается на каждый уникальный активный сигнал с опцией `,c.jsx(n.code,{children:`{ once: true }`}),`. При отмене любого из них сразу снимает все соседние слушатели и передаёт `,c.jsx(n.code,{children:`signal.reason`}),` (включая falsy-значения вроде `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),` или `,c.jsx(n.code,{children:`null`}),`) в `,c.jsx(n.code,{children:`controller.abort()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Вызов `,c.jsx(n.code,{children:`cleanup()`}),` снимает все оставшиеся слушатели `,c.jsx(n.code,{children:`abort`}),` и очищает внутренние ссылки, благодаря чему повторные вызовы безопасны и не выполняют лишней работы.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`signals: ReadonlyArray<AbortSignal | null | undefined>`}),` — Исходные сигналы отмены для отслеживания. `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`null`}),`, дубликаты и сам `,c.jsx(n.code,{children:`controller.signal`}),` безопасно игнорируются.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller?: AbortController`}),` — Опциональный существующий `,c.jsx(n.code,{children:`AbortController`}),` для связывания (по умолчанию: `,c.jsx(n.code,{children:`new AbortController()`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Возвращает (`,c.jsx(n.code,{children:`AiLinkedAbortController`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller: AbortController`}),` — Целевой контроллер отмены, срабатывающий при отмене любого связанного исходного сигнала.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cleanup: () => void`}),` — Идемпотентная функция, снимающая все зарегистрированные слушатели события `,c.jsx(n.code,{children:`abort`}),` с исходных сигналов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { linkAbortSignals } from '@dxtmisha/ai'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};