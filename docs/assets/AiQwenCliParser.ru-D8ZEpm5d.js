import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiQwenCliParser - Парсер вывода Qwen Code CLI`}),`
`,c.jsx(n.h1,{id:`класс-aiqwencliparser`,children:`Класс AiQwenCliParser`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiQwenCliParser`}),` наследует `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),` (который расширяет `,c.jsx(n.code,{children:`AiCliParser`}),`) и привязывает дескриптор `,c.jsx(n.code,{children:`AI_QWEN_CLI_DESCRIPTOR`}),` для преобразования одиночных JSON-конвертов результата или JSON-массивов событий (`,c.jsx(n.code,{children:`qwen --output-format json`}),`), потоковых строк NDJSON (`,c.jsx(n.code,{children:`qwen --output-format stream-json --include-partial-messages`}),`) и метрик кэша токенов в стандартизированные структуры Vercel AI SDK v4.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единое наследование Stream-JSON`}),` — специализирует `,c.jsx(n.code,{children:`AiStreamJsonCliParser<AiQwenCliStreamEvent, AiQwenCliResultPayload, AiQwenCliUsage>`}),` с дескриптором `,c.jsx(n.code,{children:`AI_QWEN_CLI_DESCRIPTOR`}),` (`,c.jsx(n.code,{children:`providerId: 'qwen-cli'`}),`, `,c.jsx(n.code,{children:`displayName: 'Qwen Code CLI'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Извлечение конверта из объекта или массива событий`}),` — переопределяет `,c.jsx(n.code,{children:`resolveResultEnvelope()`}),` для распознавания как одиночного конверта `,c.jsx(n.code,{children:`type: 'result'`}),`, так и обратного обхода JSON-массива событий (например, `,c.jsx(n.code,{children:`[system, assistant, result]`}),`) с выбором последнего конверта `,c.jsx(n.code,{children:`result`}),`, сохраняя обычный текст и произвольные пользовательские JSON-массивы/объекты как текст ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Парсинг вложенных потоковых событий`}),` — `,c.jsx(n.code,{children:`parseStreamLine()`}),` извлекает метаданные `,c.jsx(n.code,{children:`system`}),`/`,c.jsx(n.code,{children:`init`}),` (при непустом `,c.jsx(n.code,{children:`session_id`}),`), инкрементальные фрагменты `,c.jsx(n.code,{children:`stream_event`}),` (`,c.jsx(n.code,{children:`content_block_delta`}),` / `,c.jsx(n.code,{children:`text_delta`}),`) и итоговые события `,c.jsx(n.code,{children:`result`}),` (включая проверку `,c.jsx(n.code,{children:`is_error`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Агрегация токенов кэша`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` суммирует `,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`cache_read_input_tokens`}),` и `,c.jsx(n.code,{children:`cache_creation_input_tokens`}),`, корректно сохраняя нулевые счётчики (`,c.jsx(n.code,{children:`0`}),`), поддерживая `,c.jsx(n.code,{children:`Readonly`}),` / `,c.jsx(n.code,{children:`null`}),` и отсеивая нечисловые/неконечные значения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованная маршрутизация ошибок`}),` — отправляет `,c.jsx(n.code,{children:`is_error: true`}),` и пустые не-`,c.jsx(n.code,{children:`success`}),` подтипы в `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'qwen-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Формирует нормализованный объект `,c.jsx(n.code,{children:`LanguageModelV4GenerateResult`}),` (наследуется от `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiQwenCliStreamEvent | undefined`}),` — Парсит строку NDJSON при наличии собственного строкового поля `,c.jsx(n.code,{children:`type`}),`, возвращая `,c.jsx(n.code,{children:`undefined`}),` для обычного текста или прочего JSON (наследуется от `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Преобразует очищенную строку NDJSON в нормализованное действие `,c.jsx(n.code,{children:`AiCliStreamAction`}),` либо `,c.jsx(n.code,{children:`undefined`}),` для обычного текста (наследуется от `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Возвращает пустой нормализованный объект статистики токенов Vercel AI SDK v4 (наследуется от `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Парсит сырой `,c.jsx(n.code,{children:`stdout`}),` (одиночный JSON-конверт или массив событий) в `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, откатываясь к обычному тексту при отсутствии конверта Qwen CLI (наследуется от `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),` с переопределённым `,c.jsx(n.code,{children:`resolveResultEnvelope()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(usage?: Readonly<AiQwenCliUsage> | null): AiCliUsage`}),` — Преобразует счётчики токенов Qwen CLI (`,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`cache_read_input_tokens`}),`, `,c.jsx(n.code,{children:`cache_creation_input_tokens`}),`, `,c.jsx(n.code,{children:`output_tokens`}),`) в нормализованный `,c.jsx(n.code,{children:`AiCliUsage`}),` (наследуется от `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiQwenCliParser } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aiqwencliusage`,children:`AiQwenCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — количество некэшированных входных токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — количество выходных токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_read_input_tokens?: number`}),` — количество входных токенов, прочитанных из кэша.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_creation_input_tokens?: number`}),` — количество входных токенов, записанных в кэш.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiqwencliresultpayload`,children:`AiQwenCliResultPayload`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — тип события (`,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subtype?: string`}),` — подтип результата (например, `,c.jsx(n.code,{children:`'success'`}),`, `,c.jsx(n.code,{children:`'error_during_execution'`}),`, `,c.jsx(n.code,{children:`'error_max_turns'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is_error?: boolean`}),` — завершилось ли выполнение с ошибкой.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`result?: string`}),` — сгенерированный текст ответа или сообщение об ошибке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — идентификатор сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiQwenCliUsage`}),` — сырые метрики токенов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiqwenclistreamevent`,children:`AiQwenCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — тип события (`,c.jsx(n.code,{children:`'system'`}),`, `,c.jsx(n.code,{children:`'stream_event'`}),`, `,c.jsx(n.code,{children:`'assistant'`}),`, `,c.jsx(n.code,{children:`'user'`}),`, `,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subtype?: string`}),` — подтип события (например, `,c.jsx(n.code,{children:`'init'`}),`, `,c.jsx(n.code,{children:`'success'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — идентификатор сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is_error?: boolean`}),` — указывает ли итоговое событие `,c.jsx(n.code,{children:`result`}),` на ошибку.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`result?: string`}),` — итоговый текст результата в событии `,c.jsx(n.code,{children:`result`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiQwenCliUsage`}),` — метрики токенов в итоговом событии `,c.jsx(n.code,{children:`result`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: AiQwenCliStreamInnerEvent`}),` — вложенное потоковое событие при `,c.jsx(n.code,{children:`type === 'stream_event'`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};