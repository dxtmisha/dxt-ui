import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiChatLifecycle - Менеджер жизненного цикла ходов чата`}),`
`,c.jsx(n.h1,{id:`класс-aichatlifecycle`,children:`Класс AiChatLifecycle`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiChatLifecycle`}),` управляет состоянием жизненного цикла генерации для `,c.jsx(n.code,{children:`AiChat`}),`, включая отслеживание статуса хода (`,c.jsx(n.code,{children:`status`}),`), контроль конкурентности одновременных запросов (`,c.jsx(n.code,{children:`concurrency`}),`), синхронное резервирование слотов, последовательную FIFO-очередь промисов и централизованную оркестрацию `,c.jsx(n.code,{children:`AbortController`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Политики конкурентности без гонок`}),` — синхронно применяет политики `,c.jsx(n.code,{children:`'reject'`}),`, `,c.jsx(n.code,{children:`'abort-previous'`}),`, `,c.jsx(n.code,{children:`'queue'`}),` и `,c.jsx(n.code,{children:`'allow'`}),` в момент захвата слота (`,c.jsx(n.code,{children:`activeSlots`}),` и `,c.jsx(n.code,{children:`pendingSlotControllers`}),`), исключая microtask race conditions при вызовах в одном тике.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единая оркестрация отмены`}),` — отслеживает как активные контроллеры запросов, так и ожидающие контроллеры зарезервированных слотов, безопасно отменяя их по снимку коллекций в `,c.jsx(n.code,{children:`abort()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Связывание сигналов без утечек памяти`}),` — делегирует композицию сигналов функции `,c.jsx(n.code,{children:`linkAbortSignals()`}),` внутри `,c.jsx(n.code,{children:`createAbortContext()`}),` и возвращает идемпотентный колбэк `,c.jsx(n.code,{children:`cleanup()`}),` для снятия слушателей и освобождения ссылок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Дедупликация смены статуса и цепочка вызовов`}),` — вызывает `,c.jsx(n.code,{children:`onStatusChange`}),` только при фактическом изменении `,c.jsx(n.code,{children:`status`}),`; все сеттеры и `,c.jsx(n.code,{children:`abort()`}),` возвращают `,c.jsx(n.code,{children:`this`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-безопасная изоляция экземпляров`}),` — использует только стандартный Web/Node `,c.jsx(n.code,{children:`AbortController`}),` и состояние экземпляра без зависимостей от DOM и разделяемых глобальных переменных.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiChatLifecycle(concurrency?: AiChatConcurrency)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`concurrency: AiChatConcurrency = 'reject'`}),` — начальная политика конкурентности для пересекающихся ходов чата (`,c.jsx(n.code,{children:`'reject'`}),`, `,c.jsx(n.code,{children:`'abort-previous'`}),`, `,c.jsx(n.code,{children:`'queue'`}),` или `,c.jsx(n.code,{children:`'allow'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`состояние-и-конфигурация`,children:`Состояние и конфигурация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isGenerating(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если в данный момент зарегистрирован хотя бы один активный контроллер запроса через `,c.jsx(n.code,{children:`createAbortContext()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getConcurrency(): AiChatConcurrency`}),` — Возвращает текущую политику конкурентности для одновременных ходов чата.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatus(): AiChatStatus`}),` — Возвращает текущий статус жизненного цикла чата (`,c.jsx(n.code,{children:`'idle'`}),`, `,c.jsx(n.code,{children:`'loading'`}),`, `,c.jsx(n.code,{children:`'streaming'`}),` или `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setConcurrency(concurrency: AiChatConcurrency): this`}),` — Обновляет политику конкурентности для последующих вызовов `,c.jsx(n.code,{children:`acquireSlot()`}),` и возвращает `,c.jsx(n.code,{children:`this`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setStatus(status: AiChatStatus, onStatusChange?: (status: AiChatStatus) => void): this`}),` — Обновляет статус жизненного цикла, вызывает `,c.jsx(n.code,{children:`onStatusChange(status)`}),` только при фактическом изменении значения и возвращает `,c.jsx(n.code,{children:`this`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конкурентность-и-оркестрация-отмены`,children:`Конкурентность и оркестрация отмены`}),`
`,c.jsx(n.h4,{id:`abort`,children:c.jsx(n.code,{children:`abort`})}),`
`,c.jsxs(n.p,{children:[`Отменяет все активные отслеживаемые контроллеры запросов (`,c.jsx(n.code,{children:`activeControllers`}),`) и ожидающие контроллеры зарезервированных слотов (`,c.jsx(n.code,{children:`pendingSlotControllers`}),`) через итерацию по снимку коллекций, чтобы контроллеры, зарегистрированные повторно внутри обработчиков события `,c.jsx(n.code,{children:`abort`}),`, не затрагивались.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reason?: unknown`}),` — необязательная причина отмены, передаваемая в каждый неотменённый `,c.jsx(n.code,{children:`AbortController`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — текущий экземпляр `,c.jsx(n.code,{children:`AiChatLifecycle`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`lifecycle.abort(new Error('Пользователь отменил генерацию'))
`})}),`
`,c.jsx(n.h4,{id:`acquireslot`,children:c.jsx(n.code,{children:`acquireSlot`})}),`
`,c.jsxs(n.p,{children:[`Захватывает слот выполнения хода согласно настроенной политике `,c.jsx(n.code,{children:`concurrency`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'allow'`}),` — немедленно возвращает `,c.jsx(n.code,{children:`{ allowed: true, release }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'reject'`}),` — синхронно резервирует слот, если нет активных слотов или выполняемой генерации; иначе возвращает `,c.jsx(n.code,{children:`{ allowed: false, release }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'abort-previous'`}),` — немедленно отменяет активные запросы и ожидающие слоты с ошибкой `,c.jsx(n.code,{children:`Error('Superseded by a newer chat request.')`}),`, резервирует новый контроллер слота и возвращает его `,c.jsx(n.code,{children:`AbortSignal`}),` в поле `,c.jsx(n.code,{children:`slot.signal`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'queue'`}),` — добавляет ход во внутреннюю FIFO-цепочку промисов, регистрирует контроллер отмены слота (чтобы `,c.jsx(n.code,{children:`abort()`}),` отменял и поставленные в очередь ходы) и разрешается с `,c.jsx(n.code,{children:`{ allowed: true, signal, release }`}),` после освобождения всех предыдущих слотов.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<AiChatTurnSlot>`}),` — флаг разрешения (`,c.jsx(n.code,{children:`allowed`}),`), опциональный `,c.jsx(n.code,{children:`signal`}),` слота и идемпотентную функцию освобождения `,c.jsx(n.code,{children:`release()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const slot = await lifecycle.acquireSlot()

if (!slot.allowed) {
  return
}

try {
  // Выполнение хода
} finally {
  slot.release()
}
`})}),`
`,c.jsx(n.h4,{id:`createabortcontext`,children:c.jsx(n.code,{children:`createAbortContext`})}),`
`,c.jsxs(n.p,{children:[`Создаёт связанный `,c.jsx(n.code,{children:`AbortController`}),` с помощью `,c.jsx(n.code,{children:`linkAbortSignals()`}),`, регистрирует его в `,c.jsx(n.code,{children:`activeControllers`}),` (после чего `,c.jsx(n.code,{children:`isGenerating()`}),` возвращает `,c.jsx(n.code,{children:`true`}),`) и возвращает дескриптор очистки для снятия всех слушателей `,c.jsx(n.code,{children:`abort`}),` и удаления контроллера из отслеживания.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`signals: ReadonlyArray<AbortSignal | null | undefined> = []`}),` — опциональные исходные сигналы отмены (например, `,c.jsx(n.code,{children:`slot.signal`}),` и пользовательские сигналы запроса), связываемые с отслеживаемым контроллером.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`AiLinkedAbortController`}),` — объект с отслеживаемым `,c.jsx(n.code,{children:`controller`}),` и идемпотентным колбэком `,c.jsx(n.code,{children:`cleanup()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const abortContext = lifecycle.createAbortContext([slot.signal, externalController.signal])

try {
  await runModelRequest({ abortSignal: abortContext.controller.signal })
} finally {
  abortContext.cleanup()
}
`})}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiChatLifecycle } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aichatturnslot`,children:`AiChatTurnSlot`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`allowed: boolean`}),` — Разрешено ли выполнение хода согласно активной политике конкурентности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`signal?: AbortSignal`}),` — Опциональный сигнал отмены слота (возвращается в режиме `,c.jsx(n.code,{children:`'abort-previous'`}),`), который отменяется, если новый ход вытеснил данный слот до начала выполнения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`release: () => void`}),` — Идемпотентная функция освобождения захваченного слота и продвижения очереди.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aichatstatus`,children:`AiChatStatus`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'idle' | 'loading' | 'streaming' | 'error'`}),` — Состояния жизненного цикла сессии `,c.jsx(n.code,{children:`AiChat`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aichatconcurrency`,children:`AiChatConcurrency`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'reject'`}),` — Отклоняет пересекающиеся ходы с `,c.jsx(n.code,{children:`{ allowed: false }`}),`, пока активен слот или выполняется генерация (по умолчанию).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'abort-previous'`}),` — Отменяет активные и ожидающие ходы и немедленно запускает самый новый ход.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'queue'`}),` — Выстраивает пересекающиеся ходы строго в FIFO-очередь; вызов `,c.jsx(n.code,{children:`abort()`}),` отменяет текущий активный запрос, а ожидающие ходы запускаются после освобождения активного слота.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'allow'`}),` — Разрешает параллельное выполнение пересекающихся ходов без ограничений.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ailinkedabortcontroller`,children:`AiLinkedAbortController`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller: AbortController`}),` — Отслеживаемый контроллер отмены, срабатывающий при вызове `,c.jsx(n.code,{children:`lifecycle.abort()`}),` или при отмене любого связанного исходного сигнала.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cleanup: () => void`}),` — Идемпотентный колбэк, снимающий слушатели с исходных сигналов и удаляющий `,c.jsx(n.code,{children:`controller`}),` из `,c.jsx(n.code,{children:`activeControllers`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};