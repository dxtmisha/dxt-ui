import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiGeminiCliParser - Парсер вывода Gemini CLI`}),`
`,c.jsx(n.h1,{id:`класс-aigeminicliparser`,children:`Класс AiGeminiCliParser`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiGeminiCliParser`}),` наследует `,c.jsx(n.code,{children:`AiCliParser`}),` и преобразует JSON-конверты результата (`,c.jsx(n.code,{children:`gemini --output-format json`}),`), потоковые строки NDJSON (`,c.jsx(n.code,{children:`gemini --output-format stream-json`}),`) и статистику токенов Gemini CLI в стандартизированные структуры Vercel AI SDK v4.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Различение конверта CLI и пользовательского JSON`}),` — проверяет собственные свойства и типы значений (`,c.jsx(n.code,{children:`response`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`stats`}),`), отделяя конверты результата Gemini CLI от обычного текста, JSON-массивов и произвольного пользовательского JSON без потери данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация потока NDJSON`}),` — `,c.jsx(n.code,{children:`parseStreamLine()`}),` преобразует события `,c.jsx(n.code,{children:`init`}),` (`,c.jsx(n.code,{children:`session_id`}),` / `,c.jsx(n.code,{children:`sessionId`}),`), дельты сообщений ассистента `,c.jsx(n.code,{children:`message`}),`, события `,c.jsx(n.code,{children:`error`}),` (игнорируя `,c.jsx(n.code,{children:`severity: 'warning'`}),`) и `,c.jsx(n.code,{children:`result`}),` в `,c.jsx(n.code,{children:`AiCliStreamAction`}),`, возвращая `,c.jsx(n.code,{children:`undefined`}),` для обычного текста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Многоформатная нормализация статистики токенов`}),` — `,c.jsx(n.code,{children:`toUsage()`}),` поддерживает плоские поля `,c.jsx(n.code,{children:`stats`}),` (`,c.jsx(n.code,{children:`input_tokens`}),`, `,c.jsx(n.code,{children:`output_tokens`}),`, `,c.jsx(n.code,{children:`cached`}),`), вложенные `,c.jsx(n.code,{children:`stats.tokens`}),` (`,c.jsx(n.code,{children:`prompt`}),`, `,c.jsx(n.code,{children:`candidates`}),`, `,c.jsx(n.code,{children:`cached`}),`, `,c.jsx(n.code,{children:`thoughts`}),`) и автоматическую агрегацию по `,c.jsx(n.code,{children:`stats.models`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованная маршрутизация ошибок`}),` — регистрирует JSON-конверты с ошибками в `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'gemini-cli'`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`) и выбрасывает отформатированный `,c.jsx(n.code,{children:`Error`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Формирует нормализованный объект `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` (наследуется от `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): AiGeminiCliStreamEvent | undefined`}),` — Парсит строку NDJSON при наличии строкового поля `,c.jsx(n.code,{children:`type`}),`, возвращая `,c.jsx(n.code,{children:`undefined`}),` для обычного текста или прочего JSON.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Преобразует очищенную строку NDJSON в нормализованное действие `,c.jsx(n.code,{children:`AiCliStreamAction`}),` либо `,c.jsx(n.code,{children:`undefined`}),` для обычного текста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Возвращает пустой нормализованный объект статистики токенов Vercel AI SDK v4 (наследуется от `,c.jsx(n.code,{children:`AiCliParser`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Парсит сырой `,c.jsx(n.code,{children:`stdout`}),` в `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, откатываясь к обычному тексту при отсутствии конверта результата Gemini CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(stats?: Readonly<AiGeminiCliStats> | null): AiCliUsage`}),` — Преобразует сырую статистику Gemini CLI в нормализованный объект `,c.jsx(n.code,{children:`AiCliUsage`}),` (`,c.jsx(n.code,{children:`inputTokens`}),` и `,c.jsx(n.code,{children:`outputTokens`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiGeminiCliParser } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aigeminiclitokenstats`,children:`AiGeminiCliTokenStats`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`prompt?: number`}),` — количество входных токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`candidates?: number`}),` — количество сгенерированных выходных токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`total?: number`}),` — общее количество токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cached?: number`}),` — количество кэшированных входных токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`thoughts?: number`}),` — количество токенов рассуждений.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aigeminiclistats`,children:`AiGeminiCliStats`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — общее количество входных токенов в событиях `,c.jsx(n.code,{children:`result`}),` stream-json.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — общее количество выходных токенов в событиях `,c.jsx(n.code,{children:`result`}),` stream-json.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`total_tokens?: number`}),` — общее количество токенов в событиях `,c.jsx(n.code,{children:`result`}),` stream-json.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cached?: number`}),` — кэшированные входные токены в событиях `,c.jsx(n.code,{children:`result`}),` stream-json.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tokens?: AiGeminiCliTokenStats`}),` — агрегированные счётчики токенов в JSON-выводе.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`models?: Record<string, AiGeminiCliModelStats>`}),` — статистика токенов по моделям в JSON-выводе.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`duration_ms?: number`}),` — длительность выполнения в миллисекундах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`latencyMs?: number`}),` — задержка API в миллисекундах.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aigeminiclijsonpayload`,children:`AiGeminiCliJsonPayload`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — идентификатор сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response?: string`}),` — сгенерированный текст ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stats?: AiGeminiCliStats`}),` — статистика токенов и задержки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: AiGeminiCliError`}),` — детали ошибки при сбое выполнения.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aigeminiclistreamevent`,children:`AiGeminiCliStreamEvent`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — тип события (`,c.jsx(n.code,{children:`'init'`}),`, `,c.jsx(n.code,{children:`'message'`}),`, `,c.jsx(n.code,{children:`'tool_use'`}),`, `,c.jsx(n.code,{children:`'tool_result'`}),`, `,c.jsx(n.code,{children:`'error'`}),`, `,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — идентификатор сессии (вариант `,c.jsx(n.code,{children:`session_id`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sessionId?: string`}),` — идентификатор сессии (вариант `,c.jsx(n.code,{children:`sessionId`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model?: string`}),` — идентификатор активной модели.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`role?: string`}),` — роль автора сообщения (`,c.jsx(n.code,{children:`'assistant'`}),` или `,c.jsx(n.code,{children:`'user'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`content?: string`}),` — текст сообщения или инкрементальный фрагмент.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`delta?: boolean`}),` — является ли `,c.jsx(n.code,{children:`content`}),` инкрементальным фрагментом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status?: string`}),` — итоговый статус выполнения (`,c.jsx(n.code,{children:`'success'`}),` или `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response?: string`}),` — опциональный итоговый текст ответа в событиях `,c.jsx(n.code,{children:`result`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`stats?: AiGeminiCliStats`}),` — статистика токенов и задержки в событиях `,c.jsx(n.code,{children:`result`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: AiGeminiCliError`}),` — данные ошибки в событиях `,c.jsx(n.code,{children:`result`}),` или `,c.jsx(n.code,{children:`error`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — сообщение об ошибке или предупреждении в событиях `,c.jsx(n.code,{children:`error`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`severity?: string`}),` — уровень важности в событиях `,c.jsx(n.code,{children:`error`}),` (`,c.jsx(n.code,{children:`'warning'`}),` или `,c.jsx(n.code,{children:`'error'`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};