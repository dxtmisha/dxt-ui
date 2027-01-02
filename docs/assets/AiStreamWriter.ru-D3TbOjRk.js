import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiStreamWriter - Писатель потоков AI SDK v4`}),`
`,c.jsx(t.h1,{id:`класс-aistreamwriter`,children:`Класс AiStreamWriter`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiStreamWriter`}),` — это писатель состояния поверх Web Streams `,c.jsx(t.code,{children:`ReadableStreamDefaultController<AiCliStreamPart>`}),`, реализующий потоковый протокол `,c.jsx(t.code,{children:`LanguageModel`}),` Vercel AI SDK v4. Он автоматически управляет переходами блоков (`,c.jsx(t.code,{children:`stream-start`}),`, `,c.jsx(t.code,{children:`response-metadata`}),`, `,c.jsx(t.code,{children:`reasoning-start`}),`/`,c.jsx(t.code,{children:`delta`}),`/`,c.jsx(t.code,{children:`end`}),`, `,c.jsx(t.code,{children:`text-start`}),`/`,c.jsx(t.code,{children:`delta`}),`/`,c.jsx(t.code,{children:`end`}),`, `,c.jsx(t.code,{children:`error`}),` и `,c.jsx(t.code,{children:`finish`}),`), идемпотентным завершением потока и защитой от записи в закрытый контроллер для провайдеров вроде `,c.jsx(t.code,{children:`AiEndpoint`}),` и `,c.jsx(t.code,{children:`AiClaudeAgent`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматические переходы блоков`}),` — лениво открывает блоки `,c.jsx(t.code,{children:`reasoning`}),` и `,c.jsx(t.code,{children:`text`}),` при первом непустом фрагменте и автоматически закрывает активный противоположный блок при переключении между рассуждениями и текстом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Фильтрация пустых фрагментов`}),` — пропускает пустые строки `,c.jsx(t.code,{children:`''`}),` без открытия или закрытия блоков, но сохраняет значимые пробельные токены (`,c.jsx(t.code,{children:`' '`}),`, `,c.jsx(t.code,{children:`'\\n'`}),`, `,c.jsx(t.code,{children:`'\\t'`}),`) и строки вроде `,c.jsx(t.code,{children:`'0'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Идемпотентное завершение и защита закрытия`}),` — отправляет финальное событие `,c.jsx(t.code,{children:`finish`}),` не более одного раза, позволяет повторному вызову `,c.jsx(t.code,{children:`finish(..., true)`}),` закрыть поток без дублирования `,c.jsx(t.code,{children:`finish`}),` и безопасно игнорирует все операции записи после закрытия или сбоя потока.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка отмены потребителем`}),` — предоставляет `,c.jsx(t.code,{children:`markClosed()`}),` для обработчика `,c.jsx(t.code,{children:`cancel()`}),` потока `,c.jsx(t.code,{children:`ReadableStream`}),`, превращая последующие записи продюсера в безопасные no-op без исключений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Цепочка вызовов и SSR-изоляция`}),` — все изменяющие методы возвращают `,c.jsx(t.code,{children:`this`}),`, а состояние строго привязано к экземпляру без глобальных переменных и зависимостей от DOM.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiStreamWriter(
  controller: ReadableStreamDefaultController<AiCliStreamPart>,
  textBlockId?: string,
  reasoningBlockId?: string
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`controller: ReadableStreamDefaultController<AiCliStreamPart>`}),` — контроллер Web Streams, принимающий элементы потока Vercel AI SDK v4.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`textBlockId: string = 'text-0'`}),` — идентификатор, передаваемый в события `,c.jsx(t.code,{children:`text-start`}),`, `,c.jsx(t.code,{children:`text-delta`}),` и `,c.jsx(t.code,{children:`text-end`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reasoningBlockId: string = 'reasoning-0'`}),` — идентификатор, передаваемый в события `,c.jsx(t.code,{children:`reasoning-start`}),`, `,c.jsx(t.code,{children:`reasoning-delta`}),` и `,c.jsx(t.code,{children:`reasoning-end`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`проверки-состояния`,children:`Проверки состояния`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isClosed(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если контроллер потока уже закрыт, завершён с ошибкой или помечен как закрытый.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFinished(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если завершающее событие `,c.jsx(t.code,{children:`finish`}),` уже было отправлено.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasEmittedText(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если был отправлен хотя бы один непустой текстовый фрагмент.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`запись-событий-потока`,children:`Запись событий потока`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`start(): this`}),` — Отправляет начальное событие `,c.jsx(t.code,{children:`{ type: 'stream-start', warnings: [] }`}),`, если поток открыт.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`metadata(modelId: string, id?: string): this`}),` — Отправляет событие `,c.jsx(t.code,{children:`response-metadata`}),` с `,c.jsx(t.code,{children:`modelId`}),`, текущим `,c.jsx(t.code,{children:`timestamp: new Date()`}),` и опциональным непустым `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reasoning(delta: string): this`}),` — Пропускает пустые строки; иначе закрывает активный текстовый блок, лениво отправляет `,c.jsx(t.code,{children:`reasoning-start`}),` и добавляет `,c.jsx(t.code,{children:`reasoning-delta`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text(delta: string): this`}),` — Пропускает пустые строки; иначе закрывает активный блок рассуждений, лениво отправляет `,c.jsx(t.code,{children:`text-start`}),`, устанавливает флаг `,c.jsx(t.code,{children:`hasEmittedText()`}),` и добавляет `,c.jsx(t.code,{children:`text-delta`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`closeBlocks(): this`}),` — Закрывает открытые блоки рассуждений и текста (`,c.jsx(t.code,{children:`reasoning-end`}),` / `,c.jsx(t.code,{children:`text-end`}),`) без закрытия самого контроллера (безопасный no-op, если поток уже закрыт).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error(error: unknown, closeStream?: boolean): this`}),` — Отправляет событие `,c.jsx(t.code,{children:`{ type: 'error', error }`}),`; при `,c.jsx(t.code,{children:`closeStream = true`}),` (по умолчанию `,c.jsx(t.code,{children:`false`}),`) предварительно закрывает открытые блоки, а затем закрывает контроллер потока.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`завершение-и-закрытие-потока`,children:`Завершение и закрытие потока`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`finish(finishReason?: AiCliGenerateResult['finishReason'], usage?: AiCliUsage, closeStream?: boolean): this`}),` — Закрывает открытые блоки и однократно отправляет событие `,c.jsx(t.code,{children:`finish`}),` (по умолчанию `,c.jsx(t.code,{children:`{ unified: 'stop', raw: undefined }`}),` и `,c.jsx(t.code,{children:`toAiUsage()`}),`). При `,c.jsx(t.code,{children:`closeStream = true`}),` (по умолчанию `,c.jsx(t.code,{children:`false`}),`) также закрывает контроллер потока, даже если `,c.jsx(t.code,{children:`finish`}),` уже отправлялся ранее.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`close(): this`}),` — Однократно закрывает `,c.jsx(t.code,{children:`controller`}),` и помечает писатель как закрытый.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fail(error: unknown): this`}),` — Однократно завершает `,c.jsx(t.code,{children:`controller`}),` с ошибкой через `,c.jsx(t.code,{children:`controller.error(error)`}),` и помечает писатель как закрытый.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`markClosed(): this`}),` — Помечает писатель как закрытый без вызова `,c.jsx(t.code,{children:`controller.close()`}),` (предназначен для колбэка `,c.jsx(t.code,{children:`cancel()`}),` потока `,c.jsx(t.code,{children:`ReadableStream`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiStreamWriter, toAiUsage, type AiCliStreamPart } from '@dxtmisha/ai'

let writer: AiStreamWriter | undefined

const stream = new ReadableStream<AiCliStreamPart>({
  start: (controller) => {
    writer = new AiStreamWriter(controller)

    writer
      .start()
      .metadata('gpt-4o', 'session-42')
      .reasoning('Анализ запроса...')
      .text('Привет, ')
      .text('мир!')
      .finish(
        { unified: 'stop', raw: 'stop' },
        toAiUsage({ inputTotal: 12, outputTotal: 8 }),
        true
      )
  },
  cancel: () => {
    writer?.markClosed()
  }
})
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aiclistreampart`,children:`AiCliStreamPart`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Объединение типов событий потока Vercel AI SDK v4, возвращаемых `,c.jsx(t.code,{children:`LanguageModel.doStream()`}),` (`,c.jsx(t.code,{children:`stream-start`}),`, `,c.jsx(t.code,{children:`response-metadata`}),`, `,c.jsx(t.code,{children:`reasoning-start`}),`, `,c.jsx(t.code,{children:`reasoning-delta`}),`, `,c.jsx(t.code,{children:`reasoning-end`}),`, `,c.jsx(t.code,{children:`text-start`}),`, `,c.jsx(t.code,{children:`text-delta`}),`, `,c.jsx(t.code,{children:`text-end`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`finish`}),` и сопутствующие события).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicliusage`,children:`AiCliUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`inputTokens: { total?: number, noCache?: number, cacheRead?: number, cacheWrite?: number }`}),` — Нормализованные счётчики входных токенов (формируются через `,c.jsx(t.code,{children:`toAiUsage()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputTokens: { total?: number, text?: number, reasoning?: number }`}),` — Нормализованные счётчики выходных токенов (формируются через `,c.jsx(t.code,{children:`toAiUsage()`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};