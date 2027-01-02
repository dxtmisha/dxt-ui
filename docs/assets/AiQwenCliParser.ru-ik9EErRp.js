import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiQwenCliParser - Парсер вывода Qwen Code CLI`}),`
`,c.jsx(t.h1,{id:`класс-aiqwencliparser`,children:`Класс AiQwenCliParser`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiQwenCliParser`}),` наследует `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),` (который расширяет `,c.jsx(t.code,{children:`AiCliParser`}),`) и привязывает дескриптор `,c.jsx(t.code,{children:`AI_QWEN_CLI_DESCRIPTOR`}),` для преобразования одиночных JSON-конвертов результата или JSON-массивов событий (`,c.jsx(t.code,{children:`qwen --output-format json`}),`), потоковых строк NDJSON (`,c.jsx(t.code,{children:`qwen --output-format stream-json --include-partial-messages`}),`) и метрик кэша токенов в стандартизированные структуры Vercel AI SDK v4.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единое наследование Stream-JSON`}),` — специализирует `,c.jsx(t.code,{children:`AiStreamJsonCliParser<AiQwenCliStreamEvent, AiQwenCliResultPayload, AiQwenCliUsage>`}),` с дескриптором `,c.jsx(t.code,{children:`AI_QWEN_CLI_DESCRIPTOR`}),` (`,c.jsx(t.code,{children:`providerId: 'qwen-cli'`}),`, `,c.jsx(t.code,{children:`displayName: 'Qwen Code CLI'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Извлечение конверта из объекта или массива событий`}),` — переопределяет `,c.jsx(t.code,{children:`resolveResultEnvelope()`}),` для распознавания как одиночного конверта `,c.jsx(t.code,{children:`type: 'result'`}),`, так и обратного обхода JSON-массива событий (например, `,c.jsx(t.code,{children:`[system, assistant, result]`}),`) с выбором последнего конверта `,c.jsx(t.code,{children:`result`}),`, сохраняя обычный текст и произвольные пользовательские JSON-массивы/объекты как текст ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Парсинг вложенных потоковых событий`}),` — `,c.jsx(t.code,{children:`parseStreamLine()`}),` извлекает метаданные `,c.jsx(t.code,{children:`system`}),`/`,c.jsx(t.code,{children:`init`}),` (при непустом `,c.jsx(t.code,{children:`session_id`}),`), инкрементальные фрагменты `,c.jsx(t.code,{children:`stream_event`}),` (`,c.jsx(t.code,{children:`content_block_delta`}),` / `,c.jsx(t.code,{children:`text_delta`}),`) и итоговые события `,c.jsx(t.code,{children:`result`}),` (включая проверку `,c.jsx(t.code,{children:`is_error`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Агрегация токенов кэша`}),` — `,c.jsx(t.code,{children:`toUsage()`}),` суммирует `,c.jsx(t.code,{children:`input_tokens`}),`, `,c.jsx(t.code,{children:`cache_read_input_tokens`}),` и `,c.jsx(t.code,{children:`cache_creation_input_tokens`}),`, корректно сохраняя нулевые счётчики (`,c.jsx(t.code,{children:`0`}),`), поддерживая `,c.jsx(t.code,{children:`Readonly`}),` / `,c.jsx(t.code,{children:`null`}),` и отсеивая нечисловые/неконечные значения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованная маршрутизация ошибок`}),` — отправляет `,c.jsx(t.code,{children:`is_error: true`}),` и пустые не-`,c.jsx(t.code,{children:`success`}),` подтипы в `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'qwen-cli'`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Формирует нормализованный объект `,c.jsx(t.code,{children:`LanguageModelV4GenerateResult`}),` (наследуется от `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): AiQwenCliStreamEvent | undefined`}),` — Парсит строку NDJSON при наличии собственного строкового поля `,c.jsx(t.code,{children:`type`}),`, возвращая `,c.jsx(t.code,{children:`undefined`}),` для обычного текста или прочего JSON (наследуется от `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Преобразует очищенную строку NDJSON в нормализованное действие `,c.jsx(t.code,{children:`AiCliStreamAction`}),` либо `,c.jsx(t.code,{children:`undefined`}),` для обычного текста (наследуется от `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Возвращает пустой нормализованный объект статистики токенов Vercel AI SDK v4 (наследуется от `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Парсит сырой `,c.jsx(t.code,{children:`stdout`}),` (одиночный JSON-конверт или массив событий) в `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, откатываясь к обычному тексту при отсутствии конверта Qwen CLI (наследуется от `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),` с переопределённым `,c.jsx(t.code,{children:`resolveResultEnvelope()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(usage?: Readonly<AiQwenCliUsage> | null): AiCliUsage`}),` — Преобразует счётчики токенов Qwen CLI (`,c.jsx(t.code,{children:`input_tokens`}),`, `,c.jsx(t.code,{children:`cache_read_input_tokens`}),`, `,c.jsx(t.code,{children:`cache_creation_input_tokens`}),`, `,c.jsx(t.code,{children:`output_tokens`}),`) в нормализованный `,c.jsx(t.code,{children:`AiCliUsage`}),` (наследуется от `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiQwenCliParser } from '@dxtmisha/ai'

const parser = new AiQwenCliParser()

const result = parser.toGenerateResult(
  JSON.stringify([
    { type: 'system', subtype: 'init', session_id: 'qwen-sess-1' },
    {
      type: 'result',
      subtype: 'success',
      is_error: false,
      session_id: 'qwen-sess-1',
      result: 'Готово.',
      usage: {
        input_tokens: 90,
        cache_read_input_tokens: 20,
        cache_creation_input_tokens: 5,
        output_tokens: 35
      }
    }
  ]),
  'qwen3-coder-plus'
)

const action = parser.parseStreamLine('{"type":"system","subtype":"init","session_id":"qwen-sess-1"}')
// { type: 'metadata', id: 'qwen-sess-1' }
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aiqwencliusage`,children:`AiQwenCliUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input_tokens?: number`}),` — количество некэшированных входных токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output_tokens?: number`}),` — количество выходных токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache_read_input_tokens?: number`}),` — количество входных токенов, прочитанных из кэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache_creation_input_tokens?: number`}),` — количество входных токенов, записанных в кэш.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiqwencliresultpayload`,children:`AiQwenCliResultPayload`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — тип события (`,c.jsx(t.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subtype?: string`}),` — подтип результата (например, `,c.jsx(t.code,{children:`'success'`}),`, `,c.jsx(t.code,{children:`'error_during_execution'`}),`, `,c.jsx(t.code,{children:`'error_max_turns'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is_error?: boolean`}),` — завершилось ли выполнение с ошибкой.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`result?: string`}),` — сгенерированный текст ответа или сообщение об ошибке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`session_id?: string`}),` — идентификатор сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiQwenCliUsage`}),` — сырые метрики токенов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiqwenclistreamevent`,children:`AiQwenCliStreamEvent`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — тип события (`,c.jsx(t.code,{children:`'system'`}),`, `,c.jsx(t.code,{children:`'stream_event'`}),`, `,c.jsx(t.code,{children:`'assistant'`}),`, `,c.jsx(t.code,{children:`'user'`}),`, `,c.jsx(t.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subtype?: string`}),` — подтип события (например, `,c.jsx(t.code,{children:`'init'`}),`, `,c.jsx(t.code,{children:`'success'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`session_id?: string`}),` — идентификатор сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is_error?: boolean`}),` — указывает ли итоговое событие `,c.jsx(t.code,{children:`result`}),` на ошибку.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`result?: string`}),` — итоговый текст результата в событии `,c.jsx(t.code,{children:`result`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiQwenCliUsage`}),` — метрики токенов в итоговом событии `,c.jsx(t.code,{children:`result`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: AiQwenCliStreamInnerEvent`}),` — вложенное потоковое событие при `,c.jsx(t.code,{children:`type === 'stream_event'`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};