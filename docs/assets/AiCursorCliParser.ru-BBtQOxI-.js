import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiCursorCliParser - Парсер вывода Cursor Agent CLI`}),`
`,c.jsx(t.h1,{id:`класс-aicursorcliparser`,children:`Класс AiCursorCliParser`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiCursorCliParser`}),` наследует `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),` (который расширяет `,c.jsx(t.code,{children:`AiCliParser`}),`) и привязывает дескриптор `,c.jsx(t.code,{children:`AI_CURSOR_CLI_DESCRIPTOR`}),` для преобразования JSON-конвертов результата Cursor Agent CLI (`,c.jsx(t.code,{children:`agent --output-format json`}),`), потоковых строк NDJSON (`,c.jsx(t.code,{children:`agent --output-format stream-json --stream-partial-output`}),`), специфичных для Cursor блоков сообщений `,c.jsx(t.code,{children:`assistant`}),` и метрик токенов в стандартизированные структуры Vercel AI SDK v4.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единое наследование Stream-JSON`}),` — специализирует `,c.jsx(t.code,{children:`AiStreamJsonCliParser<AiCursorCliStreamEvent, AiCursorCliResultPayload, AiCursorCliUsage>`}),` с дескриптором `,c.jsx(t.code,{children:`AI_CURSOR_CLI_DESCRIPTOR`}),` (`,c.jsx(t.code,{children:`providerId: 'cursor-cli'`}),`, `,c.jsx(t.code,{children:`displayName: 'Cursor Agent CLI'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Извлечение событий `,c.jsx(t.code,{children:`assistant`}),` Cursor`]}),` — переопределяет `,c.jsx(t.code,{children:`parseExtraStreamEvent()`}),` для извлечения непустых фрагментов `,c.jsx(t.code,{children:`text-delta`}),` из событий `,c.jsx(t.code,{children:`type: 'assistant'`}),`, поддерживая как строковый `,c.jsx(t.code,{children:`message.content`}),`, так и массив блоков `,c.jsx(t.code,{children:`{ type: 'text', text }`}),` с безопасным пропуском нетекстовых и некорректных элементов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Двойная поддержка потоковых дельт`}),` — обрабатывает как сообщения `,c.jsx(t.code,{children:`assistant`}),` Cursor, так и вложенные события `,c.jsx(t.code,{children:`stream_event`}),` (`,c.jsx(t.code,{children:`content_block_delta`}),` / `,c.jsx(t.code,{children:`text_delta`}),`) наряду с метаданными сессии `,c.jsx(t.code,{children:`system`}),`/`,c.jsx(t.code,{children:`init`}),` и итоговыми событиями `,c.jsx(t.code,{children:`result`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Различение конверта CLI и пользовательского JSON`}),` — распознаёт подлинные конверты `,c.jsx(t.code,{children:`type: 'result'`}),` с собственными ключами конверта и сохраняет обычный текст, JSON-массивы и произвольный пользовательский JSON как текст ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Агрегация токенов кэша`}),` — `,c.jsx(t.code,{children:`toUsage()`}),` суммирует `,c.jsx(t.code,{children:`input_tokens`}),`, `,c.jsx(t.code,{children:`cache_read_input_tokens`}),` и `,c.jsx(t.code,{children:`cache_creation_input_tokens`}),`, корректно сохраняя нулевые счётчики (`,c.jsx(t.code,{children:`0`}),`), поддерживая `,c.jsx(t.code,{children:`Readonly`}),` / `,c.jsx(t.code,{children:`null`}),` и отсеивая нечисловые/неконечные значения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованная маршрутизация ошибок`}),` — отправляет `,c.jsx(t.code,{children:`is_error: true`}),` и пустые не-`,c.jsx(t.code,{children:`success`}),` подтипы в `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'cursor-cli'`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Формирует нормализованный объект `,c.jsx(t.code,{children:`LanguageModelV4GenerateResult`}),` (наследуется от `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): AiCursorCliStreamEvent | undefined`}),` — Парсит строку NDJSON при наличии собственного строкового поля `,c.jsx(t.code,{children:`type`}),`, возвращая `,c.jsx(t.code,{children:`undefined`}),` для обычного текста или прочего JSON (наследуется от `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Преобразует очищенную строку NDJSON в нормализованное действие `,c.jsx(t.code,{children:`AiCliStreamAction`}),` либо `,c.jsx(t.code,{children:`undefined`}),` для обычного текста (наследуется от `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Возвращает пустой нормализованный объект статистики токенов Vercel AI SDK v4 (наследуется от `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Парсит сырой `,c.jsx(t.code,{children:`stdout`}),` в `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, откатываясь к обычному тексту при отсутствии конверта Cursor Agent CLI (наследуется от `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(usage?: Readonly<AiCursorCliUsage> | null): AiCliUsage`}),` — Преобразует счётчики токенов Cursor Agent CLI (`,c.jsx(t.code,{children:`input_tokens`}),`, `,c.jsx(t.code,{children:`cache_read_input_tokens`}),`, `,c.jsx(t.code,{children:`cache_creation_input_tokens`}),`, `,c.jsx(t.code,{children:`output_tokens`}),`) в нормализованный `,c.jsx(t.code,{children:`AiCliUsage`}),` (наследуется от `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`защищённые-методы`,children:`Защищённые методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseExtraStreamEvent(event: AiCursorCliStreamEvent): AiCliStreamAction | undefined`}),` — Перехватывает потоковые события Cursor `,c.jsx(t.code,{children:`type === 'assistant'`}),` и возвращает `,c.jsx(t.code,{children:`{ type: 'text-delta', delta }`}),`, если извлечённый текст не пуст.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toAssistantText(message?: Readonly<AiCursorCliAssistantMessage> | null): string`}),` — Извлекает и объединяет текст из полезной нагрузки сообщения `,c.jsx(t.code,{children:`assistant`}),` Cursor (строка или массив частей `,c.jsx(t.code,{children:`{ type: 'text', text }`}),`), возвращая `,c.jsx(t.code,{children:`''`}),` для пустых, nullish или нетекстовых данных.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCursorCliParser } from '@dxtmisha/ai'

const parser = new AiCursorCliParser()

const result = parser.toGenerateResult(
  JSON.stringify({
    type: 'result',
    subtype: 'success',
    is_error: false,
    session_id: 'cursor-sess-1',
    result: 'Ответ Cursor',
    usage: {
      input_tokens: 100,
      cache_read_input_tokens: 30,
      cache_creation_input_tokens: 10,
      output_tokens: 45
    }
  }),
  'gpt-5'
)

const action = parser.parseStreamLine(
  JSON.stringify({
    type: 'assistant',
    message: {
      role: 'assistant',
      content: [{ type: 'text', text: 'Привет, Cursor!' }]
    }
  })
)
// { type: 'text-delta', delta: 'Привет, Cursor!' }
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aicursorcliusage`,children:`AiCursorCliUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input_tokens?: number`}),` — количество некэшированных входных токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output_tokens?: number`}),` — количество выходных токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache_read_input_tokens?: number`}),` — количество входных токенов, прочитанных из кэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache_creation_input_tokens?: number`}),` — количество входных токенов, записанных в кэш.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicursorcliresultpayload`,children:`AiCursorCliResultPayload`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — тип события (`,c.jsx(t.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subtype?: string`}),` — подтип результата (например, `,c.jsx(t.code,{children:`'success'`}),`, `,c.jsx(t.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is_error?: boolean`}),` — завершилось ли выполнение с ошибкой.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`result?: string`}),` — сгенерированный текст ответа или сообщение об ошибке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`session_id?: string`}),` — идентификатор сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiCursorCliUsage`}),` — сырые метрики токенов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicursorclimessagecontentpart`,children:`AiCursorCliMessageContentPart`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — тип части содержимого (например, `,c.jsx(t.code,{children:`'text'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: string`}),` — текстовое содержимое.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicursorcliassistantmessage`,children:`AiCursorCliAssistantMessage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`role?: string`}),` — роль сообщения (`,c.jsx(t.code,{children:`'assistant'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`content?: AiCursorCliMessageContentPart[] | string`}),` — массив частей содержимого или строка текста.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicursorclistreamdelta`,children:`AiCursorCliStreamDelta`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — тип фрагмента (например, `,c.jsx(t.code,{children:`'text_delta'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`text?: string`}),` — инкрементальный фрагмент текста.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicursorclistreaminnerevent`,children:`AiCursorCliStreamInnerEvent`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — тип внутреннего события (например, `,c.jsx(t.code,{children:`'content_block_delta'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delta?: AiCursorCliStreamDelta`}),` — данные инкрементального фрагмента.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aicursorclistreamevent`,children:`AiCursorCliStreamEvent`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — тип события (`,c.jsx(t.code,{children:`'system'`}),`, `,c.jsx(t.code,{children:`'user'`}),`, `,c.jsx(t.code,{children:`'thinking'`}),`, `,c.jsx(t.code,{children:`'assistant'`}),`, `,c.jsx(t.code,{children:`'tool_call'`}),`, `,c.jsx(t.code,{children:`'stream_event'`}),`, `,c.jsx(t.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subtype?: string`}),` — подтип события (например, `,c.jsx(t.code,{children:`'init'`}),`, `,c.jsx(t.code,{children:`'success'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`session_id?: string`}),` — идентификатор сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is_error?: boolean`}),` — указывает ли итоговое событие `,c.jsx(t.code,{children:`result`}),` на ошибку.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`result?: string`}),` — итоговый текст результата в событии `,c.jsx(t.code,{children:`result`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiCursorCliUsage`}),` — метрики токенов в итоговом событии `,c.jsx(t.code,{children:`result`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: AiCursorCliAssistantMessage`}),` — данные сообщения ассистента при `,c.jsx(t.code,{children:`type === 'assistant'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: AiCursorCliStreamInnerEvent`}),` — вложенное событие потока при `,c.jsx(t.code,{children:`type === 'stream_event'`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};