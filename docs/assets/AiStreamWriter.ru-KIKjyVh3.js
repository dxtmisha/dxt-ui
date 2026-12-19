import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiStreamWriter - Писатель потоков AI SDK v4`}),`
`,c.jsx(n.h1,{id:`класс-aistreamwriter`,children:`Класс AiStreamWriter`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiStreamWriter`}),` — это писатель состояния поверх Web Streams `,c.jsx(n.code,{children:`ReadableStreamDefaultController<AiCliStreamPart>`}),`, реализующий потоковый протокол `,c.jsx(n.code,{children:`LanguageModel`}),` Vercel AI SDK v4. Он автоматически управляет переходами блоков (`,c.jsx(n.code,{children:`stream-start`}),`, `,c.jsx(n.code,{children:`response-metadata`}),`, `,c.jsx(n.code,{children:`reasoning-start`}),`/`,c.jsx(n.code,{children:`delta`}),`/`,c.jsx(n.code,{children:`end`}),`, `,c.jsx(n.code,{children:`text-start`}),`/`,c.jsx(n.code,{children:`delta`}),`/`,c.jsx(n.code,{children:`end`}),`, `,c.jsx(n.code,{children:`error`}),` и `,c.jsx(n.code,{children:`finish`}),`), идемпотентным завершением потока и защитой от записи в закрытый контроллер для провайдеров вроде `,c.jsx(n.code,{children:`AiEndpoint`}),` и `,c.jsx(n.code,{children:`AiClaudeAgent`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматические переходы блоков`}),` — лениво открывает блоки `,c.jsx(n.code,{children:`reasoning`}),` и `,c.jsx(n.code,{children:`text`}),` при первом непустом фрагменте и автоматически закрывает активный противоположный блок при переключении между рассуждениями и текстом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Фильтрация пустых фрагментов`}),` — пропускает пустые строки `,c.jsx(n.code,{children:`''`}),` без открытия или закрытия блоков, но сохраняет значимые пробельные токены (`,c.jsx(n.code,{children:`' '`}),`, `,c.jsx(n.code,{children:`'\\n'`}),`, `,c.jsx(n.code,{children:`'\\t'`}),`) и строки вроде `,c.jsx(n.code,{children:`'0'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Идемпотентное завершение и защита закрытия`}),` — отправляет финальное событие `,c.jsx(n.code,{children:`finish`}),` не более одного раза, позволяет повторному вызову `,c.jsx(n.code,{children:`finish(..., true)`}),` закрыть поток без дублирования `,c.jsx(n.code,{children:`finish`}),` и безопасно игнорирует все операции записи после закрытия или сбоя потока.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка отмены потребителем`}),` — предоставляет `,c.jsx(n.code,{children:`markClosed()`}),` для обработчика `,c.jsx(n.code,{children:`cancel()`}),` потока `,c.jsx(n.code,{children:`ReadableStream`}),`, превращая последующие записи продюсера в безопасные no-op без исключений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Цепочка вызовов и SSR-изоляция`}),` — все изменяющие методы возвращают `,c.jsx(n.code,{children:`this`}),`, а состояние строго привязано к экземпляру без глобальных переменных и зависимостей от DOM.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiStreamWriter(
  controller: ReadableStreamDefaultController<AiCliStreamPart>,
  textBlockId?: string,
  reasoningBlockId?: string
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`controller: ReadableStreamDefaultController<AiCliStreamPart>`}),` — контроллер Web Streams, принимающий элементы потока Vercel AI SDK v4.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`textBlockId: string = 'text-0'`}),` — идентификатор, передаваемый в события `,c.jsx(n.code,{children:`text-start`}),`, `,c.jsx(n.code,{children:`text-delta`}),` и `,c.jsx(n.code,{children:`text-end`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reasoningBlockId: string = 'reasoning-0'`}),` — идентификатор, передаваемый в события `,c.jsx(n.code,{children:`reasoning-start`}),`, `,c.jsx(n.code,{children:`reasoning-delta`}),` и `,c.jsx(n.code,{children:`reasoning-end`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`проверки-состояния`,children:`Проверки состояния`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isClosed(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если контроллер потока уже закрыт, завершён с ошибкой или помечен как закрытый.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFinished(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если завершающее событие `,c.jsx(n.code,{children:`finish`}),` уже было отправлено.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasEmittedText(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если был отправлен хотя бы один непустой текстовый фрагмент.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`запись-событий-потока`,children:`Запись событий потока`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`start(): this`}),` — Отправляет начальное событие `,c.jsx(n.code,{children:`{ type: 'stream-start', warnings: [] }`}),`, если поток открыт.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`metadata(modelId: string, id?: string): this`}),` — Отправляет событие `,c.jsx(n.code,{children:`response-metadata`}),` с `,c.jsx(n.code,{children:`modelId`}),`, текущим `,c.jsx(n.code,{children:`timestamp: new Date()`}),` и опциональным непустым `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reasoning(delta: string): this`}),` — Пропускает пустые строки; иначе закрывает активный текстовый блок, лениво отправляет `,c.jsx(n.code,{children:`reasoning-start`}),` и добавляет `,c.jsx(n.code,{children:`reasoning-delta`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text(delta: string): this`}),` — Пропускает пустые строки; иначе закрывает активный блок рассуждений, лениво отправляет `,c.jsx(n.code,{children:`text-start`}),`, устанавливает флаг `,c.jsx(n.code,{children:`hasEmittedText()`}),` и добавляет `,c.jsx(n.code,{children:`text-delta`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`closeBlocks(): this`}),` — Закрывает открытые блоки рассуждений и текста (`,c.jsx(n.code,{children:`reasoning-end`}),` / `,c.jsx(n.code,{children:`text-end`}),`) без закрытия самого контроллера (безопасный no-op, если поток уже закрыт).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error(error: unknown, closeStream?: boolean): this`}),` — Отправляет событие `,c.jsx(n.code,{children:`{ type: 'error', error }`}),`; при `,c.jsx(n.code,{children:`closeStream = true`}),` (по умолчанию `,c.jsx(n.code,{children:`false`}),`) предварительно закрывает открытые блоки, а затем закрывает контроллер потока.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`завершение-и-закрытие-потока`,children:`Завершение и закрытие потока`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`finish(finishReason?: AiCliGenerateResult['finishReason'], usage?: AiCliUsage, closeStream?: boolean): this`}),` — Закрывает открытые блоки и однократно отправляет событие `,c.jsx(n.code,{children:`finish`}),` (по умолчанию `,c.jsx(n.code,{children:`{ unified: 'stop', raw: undefined }`}),` и `,c.jsx(n.code,{children:`toAiUsage()`}),`). При `,c.jsx(n.code,{children:`closeStream = true`}),` (по умолчанию `,c.jsx(n.code,{children:`false`}),`) также закрывает контроллер потока, даже если `,c.jsx(n.code,{children:`finish`}),` уже отправлялся ранее.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`close(): this`}),` — Однократно закрывает `,c.jsx(n.code,{children:`controller`}),` и помечает писатель как закрытый.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fail(error: unknown): this`}),` — Однократно завершает `,c.jsx(n.code,{children:`controller`}),` с ошибкой через `,c.jsx(n.code,{children:`controller.error(error)`}),` и помечает писатель как закрытый.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`markClosed(): this`}),` — Помечает писатель как закрытый без вызова `,c.jsx(n.code,{children:`controller.close()`}),` (предназначен для колбэка `,c.jsx(n.code,{children:`cancel()`}),` потока `,c.jsx(n.code,{children:`ReadableStream`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiStreamWriter, toAiUsage, type AiCliStreamPart } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aiclistreampart`,children:`AiCliStreamPart`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Объединение типов событий потока Vercel AI SDK v4, возвращаемых `,c.jsx(n.code,{children:`LanguageModel.doStream()`}),` (`,c.jsx(n.code,{children:`stream-start`}),`, `,c.jsx(n.code,{children:`response-metadata`}),`, `,c.jsx(n.code,{children:`reasoning-start`}),`, `,c.jsx(n.code,{children:`reasoning-delta`}),`, `,c.jsx(n.code,{children:`reasoning-end`}),`, `,c.jsx(n.code,{children:`text-start`}),`, `,c.jsx(n.code,{children:`text-delta`}),`, `,c.jsx(n.code,{children:`text-end`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`finish`}),` и сопутствующие события).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aicliusage`,children:`AiCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`inputTokens: { total?: number, noCache?: number, cacheRead?: number, cacheWrite?: number }`}),` — Нормализованные счётчики входных токенов (формируются через `,c.jsx(n.code,{children:`toAiUsage()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputTokens: { total?: number, text?: number, reasoning?: number }`}),` — Нормализованные счётчики выходных токенов (формируются через `,c.jsx(n.code,{children:`toAiUsage()`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};