import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiGeminiCliParser - Парсер вывода Gemini CLI`}),`
`,c.jsx(t.h1,{id:`класс-aigeminicliparser`,children:`Класс AiGeminiCliParser`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiGeminiCliParser`}),` наследует `,c.jsx(t.code,{children:`AiCliParser`}),` и преобразует JSON-конверты результата (`,c.jsx(t.code,{children:`gemini --output-format json`}),`), потоковые строки NDJSON (`,c.jsx(t.code,{children:`gemini --output-format stream-json`}),`) и статистику токенов Gemini CLI в стандартизированные структуры Vercel AI SDK v4.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Различение конверта CLI и пользовательского JSON`}),` — проверяет собственные свойства и типы значений (`,c.jsx(t.code,{children:`response`}),`, `,c.jsx(t.code,{children:`error`}),`, `,c.jsx(t.code,{children:`stats`}),`), отделяя конверты результата Gemini CLI от обычного текста, JSON-массивов и произвольного пользовательского JSON без потери данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация потока NDJSON`}),` — `,c.jsx(t.code,{children:`parseStreamLine()`}),` преобразует события `,c.jsx(t.code,{children:`init`}),` (`,c.jsx(t.code,{children:`session_id`}),` / `,c.jsx(t.code,{children:`sessionId`}),`), дельты сообщений ассистента `,c.jsx(t.code,{children:`message`}),`, события `,c.jsx(t.code,{children:`error`}),` (игнорируя `,c.jsx(t.code,{children:`severity: 'warning'`}),`) и `,c.jsx(t.code,{children:`result`}),` в `,c.jsx(t.code,{children:`AiCliStreamAction`}),`, возвращая `,c.jsx(t.code,{children:`undefined`}),` для обычного текста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Многоформатная нормализация статистики токенов`}),` — `,c.jsx(t.code,{children:`toUsage()`}),` поддерживает плоские поля `,c.jsx(t.code,{children:`stats`}),` (`,c.jsx(t.code,{children:`input_tokens`}),`, `,c.jsx(t.code,{children:`output_tokens`}),`, `,c.jsx(t.code,{children:`cached`}),`), вложенные `,c.jsx(t.code,{children:`stats.tokens`}),` (`,c.jsx(t.code,{children:`prompt`}),`, `,c.jsx(t.code,{children:`candidates`}),`, `,c.jsx(t.code,{children:`cached`}),`, `,c.jsx(t.code,{children:`thoughts`}),`) и автоматическую агрегацию по `,c.jsx(t.code,{children:`stats.models`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованная маршрутизация ошибок`}),` — регистрирует JSON-конверты с ошибками в `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'gemini-cli'`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`) и выбрасывает отформатированный `,c.jsx(t.code,{children:`Error`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Формирует нормализованный объект `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` (наследуется от `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): AiGeminiCliStreamEvent | undefined`}),` — Парсит строку NDJSON при наличии строкового поля `,c.jsx(t.code,{children:`type`}),`, возвращая `,c.jsx(t.code,{children:`undefined`}),` для обычного текста или прочего JSON.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Преобразует очищенную строку NDJSON в нормализованное действие `,c.jsx(t.code,{children:`AiCliStreamAction`}),` либо `,c.jsx(t.code,{children:`undefined`}),` для обычного текста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Возвращает пустой нормализованный объект статистики токенов Vercel AI SDK v4 (наследуется от `,c.jsx(t.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Парсит сырой `,c.jsx(t.code,{children:`stdout`}),` в `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, откатываясь к обычному тексту при отсутствии конверта результата Gemini CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(stats?: Readonly<AiGeminiCliStats> | null): AiCliUsage`}),` — Преобразует сырую статистику Gemini CLI в нормализованный объект `,c.jsx(t.code,{children:`AiCliUsage`}),` (`,c.jsx(t.code,{children:`inputTokens`}),` и `,c.jsx(t.code,{children:`outputTokens`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiGeminiCliParser } from '@dxtmisha/ai'

const parser = new AiGeminiCliParser()

const result = parser.toGenerateResult(
  JSON.stringify({
    session_id: 'session-1',
    response: 'Готово.',
    stats: {
      models: {
        'gemini-2.5-pro': {
          tokens: { prompt: 100, candidates: 40, cached: 20, thoughts: 10 }
        }
      }
    }
  }),
  'gemini-2.5-pro'
)

const action = parser.parseStreamLine('{"type":"init","session_id":"session-1"}')
// { type: 'metadata', id: 'session-1' }
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aigeminiclitokenstats`,children:`AiGeminiCliTokenStats`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`prompt?: number`}),` — количество входных токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`candidates?: number`}),` — количество сгенерированных выходных токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`total?: number`}),` — общее количество токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cached?: number`}),` — количество кэшированных входных токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`thoughts?: number`}),` — количество токенов рассуждений.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aigeminiclistats`,children:`AiGeminiCliStats`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input_tokens?: number`}),` — общее количество входных токенов в событиях `,c.jsx(t.code,{children:`result`}),` stream-json.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output_tokens?: number`}),` — общее количество выходных токенов в событиях `,c.jsx(t.code,{children:`result`}),` stream-json.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`total_tokens?: number`}),` — общее количество токенов в событиях `,c.jsx(t.code,{children:`result`}),` stream-json.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cached?: number`}),` — кэшированные входные токены в событиях `,c.jsx(t.code,{children:`result`}),` stream-json.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tokens?: AiGeminiCliTokenStats`}),` — агрегированные счётчики токенов в JSON-выводе.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`models?: Record<string, AiGeminiCliModelStats>`}),` — статистика токенов по моделям в JSON-выводе.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`duration_ms?: number`}),` — длительность выполнения в миллисекундах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`latencyMs?: number`}),` — задержка API в миллисекундах.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aigeminiclijsonpayload`,children:`AiGeminiCliJsonPayload`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`session_id?: string`}),` — идентификатор сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response?: string`}),` — сгенерированный текст ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stats?: AiGeminiCliStats`}),` — статистика токенов и задержки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: AiGeminiCliError`}),` — детали ошибки при сбое выполнения.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aigeminiclistreamevent`,children:`AiGeminiCliStreamEvent`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — тип события (`,c.jsx(t.code,{children:`'init'`}),`, `,c.jsx(t.code,{children:`'message'`}),`, `,c.jsx(t.code,{children:`'tool_use'`}),`, `,c.jsx(t.code,{children:`'tool_result'`}),`, `,c.jsx(t.code,{children:`'error'`}),`, `,c.jsx(t.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`session_id?: string`}),` — идентификатор сессии (вариант `,c.jsx(t.code,{children:`session_id`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sessionId?: string`}),` — идентификатор сессии (вариант `,c.jsx(t.code,{children:`sessionId`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model?: string`}),` — идентификатор активной модели.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`role?: string`}),` — роль автора сообщения (`,c.jsx(t.code,{children:`'assistant'`}),` или `,c.jsx(t.code,{children:`'user'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`content?: string`}),` — текст сообщения или инкрементальный фрагмент.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`delta?: boolean`}),` — является ли `,c.jsx(t.code,{children:`content`}),` инкрементальным фрагментом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status?: string`}),` — итоговый статус выполнения (`,c.jsx(t.code,{children:`'success'`}),` или `,c.jsx(t.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response?: string`}),` — опциональный итоговый текст ответа в событиях `,c.jsx(t.code,{children:`result`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`stats?: AiGeminiCliStats`}),` — статистика токенов и задержки в событиях `,c.jsx(t.code,{children:`result`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: AiGeminiCliError`}),` — данные ошибки в событиях `,c.jsx(t.code,{children:`result`}),` или `,c.jsx(t.code,{children:`error`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — сообщение об ошибке или предупреждении в событиях `,c.jsx(t.code,{children:`error`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`severity?: string`}),` — уровень важности в событиях `,c.jsx(t.code,{children:`error`}),` (`,c.jsx(t.code,{children:`'warning'`}),` или `,c.jsx(t.code,{children:`'error'`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};