import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiChatLifecycle - Менеджер жизненного цикла ходов чата`}),`
`,c.jsx(t.h1,{id:`класс-aichatlifecycle`,children:`Класс AiChatLifecycle`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiChatLifecycle`}),` управляет состоянием жизненного цикла генерации для `,c.jsx(t.code,{children:`AiChat`}),`, включая отслеживание статуса хода (`,c.jsx(t.code,{children:`status`}),`), контроль конкурентности одновременных запросов (`,c.jsx(t.code,{children:`concurrency`}),`), синхронное резервирование слотов, последовательную FIFO-очередь промисов и централизованную оркестрацию `,c.jsx(t.code,{children:`AbortController`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Политики конкурентности без гонок`}),` — синхронно применяет политики `,c.jsx(t.code,{children:`'reject'`}),`, `,c.jsx(t.code,{children:`'abort-previous'`}),`, `,c.jsx(t.code,{children:`'queue'`}),` и `,c.jsx(t.code,{children:`'allow'`}),` в момент захвата слота (`,c.jsx(t.code,{children:`activeSlots`}),` и `,c.jsx(t.code,{children:`pendingSlotControllers`}),`), исключая microtask race conditions при вызовах в одном тике.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единая оркестрация отмены`}),` — отслеживает как активные контроллеры запросов, так и ожидающие контроллеры зарезервированных слотов, безопасно отменяя их по снимку коллекций в `,c.jsx(t.code,{children:`abort()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Связывание сигналов без утечек памяти`}),` — делегирует композицию сигналов функции `,c.jsx(t.code,{children:`linkAbortSignals()`}),` внутри `,c.jsx(t.code,{children:`createAbortContext()`}),` и возвращает идемпотентный колбэк `,c.jsx(t.code,{children:`cleanup()`}),` для снятия слушателей и освобождения ссылок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Дедупликация смены статуса и цепочка вызовов`}),` — вызывает `,c.jsx(t.code,{children:`onStatusChange`}),` только при фактическом изменении `,c.jsx(t.code,{children:`status`}),`; все сеттеры и `,c.jsx(t.code,{children:`abort()`}),` возвращают `,c.jsx(t.code,{children:`this`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-безопасная изоляция экземпляров`}),` — использует только стандартный Web/Node `,c.jsx(t.code,{children:`AbortController`}),` и состояние экземпляра без зависимостей от DOM и разделяемых глобальных переменных.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiChatLifecycle(concurrency?: AiChatConcurrency)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`concurrency: AiChatConcurrency = 'reject'`}),` — начальная политика конкурентности для пересекающихся ходов чата (`,c.jsx(t.code,{children:`'reject'`}),`, `,c.jsx(t.code,{children:`'abort-previous'`}),`, `,c.jsx(t.code,{children:`'queue'`}),` или `,c.jsx(t.code,{children:`'allow'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`состояние-и-конфигурация`,children:`Состояние и конфигурация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isGenerating(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если в данный момент зарегистрирован хотя бы один активный контроллер запроса через `,c.jsx(t.code,{children:`createAbortContext()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getConcurrency(): AiChatConcurrency`}),` — Возвращает текущую политику конкурентности для одновременных ходов чата.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): AiChatStatus`}),` — Возвращает текущий статус жизненного цикла чата (`,c.jsx(t.code,{children:`'idle'`}),`, `,c.jsx(t.code,{children:`'loading'`}),`, `,c.jsx(t.code,{children:`'streaming'`}),` или `,c.jsx(t.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setConcurrency(concurrency: AiChatConcurrency): this`}),` — Обновляет политику конкурентности для последующих вызовов `,c.jsx(t.code,{children:`acquireSlot()`}),` и возвращает `,c.jsx(t.code,{children:`this`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setStatus(status: AiChatStatus, onStatusChange?: (status: AiChatStatus) => void): this`}),` — Обновляет статус жизненного цикла, вызывает `,c.jsx(t.code,{children:`onStatusChange(status)`}),` только при фактическом изменении значения и возвращает `,c.jsx(t.code,{children:`this`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конкурентность-и-оркестрация-отмены`,children:`Конкурентность и оркестрация отмены`}),`
`,c.jsx(t.h4,{id:`abort`,children:c.jsx(t.code,{children:`abort`})}),`
`,c.jsxs(t.p,{children:[`Отменяет все активные отслеживаемые контроллеры запросов (`,c.jsx(t.code,{children:`activeControllers`}),`) и ожидающие контроллеры зарезервированных слотов (`,c.jsx(t.code,{children:`pendingSlotControllers`}),`) через итерацию по снимку коллекций, чтобы контроллеры, зарегистрированные повторно внутри обработчиков события `,c.jsx(t.code,{children:`abort`}),`, не затрагивались.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reason?: unknown`}),` — необязательная причина отмены, передаваемая в каждый неотменённый `,c.jsx(t.code,{children:`AbortController`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — текущий экземпляр `,c.jsx(t.code,{children:`AiChatLifecycle`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`lifecycle.abort(new Error('Пользователь отменил генерацию'))
`})}),`
`,c.jsx(t.h4,{id:`acquireslot`,children:c.jsx(t.code,{children:`acquireSlot`})}),`
`,c.jsxs(t.p,{children:[`Захватывает слот выполнения хода согласно настроенной политике `,c.jsx(t.code,{children:`concurrency`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'allow'`}),` — немедленно возвращает `,c.jsx(t.code,{children:`{ allowed: true, release }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'reject'`}),` — синхронно резервирует слот, если нет активных слотов или выполняемой генерации; иначе возвращает `,c.jsx(t.code,{children:`{ allowed: false, release }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'abort-previous'`}),` — немедленно отменяет активные запросы и ожидающие слоты с ошибкой `,c.jsx(t.code,{children:`Error('Superseded by a newer chat request.')`}),`, резервирует новый контроллер слота и возвращает его `,c.jsx(t.code,{children:`AbortSignal`}),` в поле `,c.jsx(t.code,{children:`slot.signal`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'queue'`}),` — добавляет ход во внутреннюю FIFO-цепочку промисов, регистрирует контроллер отмены слота (чтобы `,c.jsx(t.code,{children:`abort()`}),` отменял и поставленные в очередь ходы) и разрешается с `,c.jsx(t.code,{children:`{ allowed: true, signal, release }`}),` после освобождения всех предыдущих слотов.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<AiChatTurnSlot>`}),` — флаг разрешения (`,c.jsx(t.code,{children:`allowed`}),`), опциональный `,c.jsx(t.code,{children:`signal`}),` слота и идемпотентную функцию освобождения `,c.jsx(t.code,{children:`release()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const slot = await lifecycle.acquireSlot()

if (!slot.allowed) {
  return
}

try {
  // Выполнение хода
} finally {
  slot.release()
}
`})}),`
`,c.jsx(t.h4,{id:`createabortcontext`,children:c.jsx(t.code,{children:`createAbortContext`})}),`
`,c.jsxs(t.p,{children:[`Создаёт связанный `,c.jsx(t.code,{children:`AbortController`}),` с помощью `,c.jsx(t.code,{children:`linkAbortSignals()`}),`, регистрирует его в `,c.jsx(t.code,{children:`activeControllers`}),` (после чего `,c.jsx(t.code,{children:`isGenerating()`}),` возвращает `,c.jsx(t.code,{children:`true`}),`) и возвращает дескриптор очистки для снятия всех слушателей `,c.jsx(t.code,{children:`abort`}),` и удаления контроллера из отслеживания.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`signals: ReadonlyArray<AbortSignal | null | undefined> = []`}),` — опциональные исходные сигналы отмены (например, `,c.jsx(t.code,{children:`slot.signal`}),` и пользовательские сигналы запроса), связываемые с отслеживаемым контроллером.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`AiLinkedAbortController`}),` — объект с отслеживаемым `,c.jsx(t.code,{children:`controller`}),` и идемпотентным колбэком `,c.jsx(t.code,{children:`cleanup()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const abortContext = lifecycle.createAbortContext([slot.signal, externalController.signal])

try {
  await runModelRequest({ abortSignal: abortContext.controller.signal })
} finally {
  abortContext.cleanup()
}
`})}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiChatLifecycle } from '@dxtmisha/ai'

const lifecycle = new AiChatLifecycle('abort-previous')

async function runTurn(
  execute: (signal: AbortSignal) => Promise<void>,
  externalSignal?: AbortSignal
): Promise<void> {
  const slot = await lifecycle.acquireSlot()

  if (!slot.allowed) {
    return
  }

  try {
    const abortContext = lifecycle.createAbortContext([slot.signal, externalSignal])
    lifecycle.setStatus('loading', (status) => {
      console.log('Статус изменён:', status)
    })

    try {
      await execute(abortContext.controller.signal)
    } finally {
      abortContext.cleanup()
      if (!lifecycle.isGenerating()) {
        lifecycle.setStatus('idle')
      }
    }
  } finally {
    slot.release()
  }
}
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aichatturnslot`,children:`AiChatTurnSlot`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`allowed: boolean`}),` — Разрешено ли выполнение хода согласно активной политике конкурентности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`signal?: AbortSignal`}),` — Опциональный сигнал отмены слота (возвращается в режиме `,c.jsx(t.code,{children:`'abort-previous'`}),`), который отменяется, если новый ход вытеснил данный слот до начала выполнения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`release: () => void`}),` — Идемпотентная функция освобождения захваченного слота и продвижения очереди.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aichatstatus`,children:`AiChatStatus`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'idle' | 'loading' | 'streaming' | 'error'`}),` — Состояния жизненного цикла сессии `,c.jsx(t.code,{children:`AiChat`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aichatconcurrency`,children:`AiChatConcurrency`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'reject'`}),` — Отклоняет пересекающиеся ходы с `,c.jsx(t.code,{children:`{ allowed: false }`}),`, пока активен слот или выполняется генерация (по умолчанию).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'abort-previous'`}),` — Отменяет активные и ожидающие ходы и немедленно запускает самый новый ход.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'queue'`}),` — Выстраивает пересекающиеся ходы строго в FIFO-очередь; вызов `,c.jsx(t.code,{children:`abort()`}),` отменяет текущий активный запрос, а ожидающие ходы запускаются после освобождения активного слота.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'allow'`}),` — Разрешает параллельное выполнение пересекающихся ходов без ограничений.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ailinkedabortcontroller`,children:`AiLinkedAbortController`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller: AbortController`}),` — Отслеживаемый контроллер отмены, срабатывающий при вызове `,c.jsx(t.code,{children:`lifecycle.abort()`}),` или при отмене любого связанного исходного сигнала.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cleanup: () => void`}),` — Идемпотентный колбэк, снимающий слушатели с исходных сигналов и удаляющий `,c.jsx(t.code,{children:`controller`}),` из `,c.jsx(t.code,{children:`activeControllers`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};