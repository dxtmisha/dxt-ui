import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiStreamJsonCliParser - Абстрактный парсер Stream-JSON CLI`}),`
`,c.jsx(t.h1,{id:`класс-aistreamjsoncliparser`,children:`Класс AiStreamJsonCliParser`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiStreamJsonCliParser`}),` — это `,c.jsx(t.strong,{children:`абстрактный базовый парсер`}),`, расширяющий `,c.jsx(t.code,{children:`AiCliParser`}),` для Claude-совместимых CLI с форматами `,c.jsx(t.code,{children:`--output-format json`}),` и `,c.jsx(t.code,{children:`--output-format stream-json`}),` (таких как `,c.jsx(t.code,{children:`AiClaudeCliParser`}),`, `,c.jsx(t.code,{children:`AiCursorCliParser`}),` и `,c.jsx(t.code,{children:`AiQwenCliParser`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единый парсинг Claude-совместимого протокола`}),` — нормализует события метаданных `,c.jsx(t.code,{children:`system/init`}),`, инкрементальные текстовые дельты `,c.jsx(t.code,{children:`stream_event`}),` в формате Anthropic и итоговые конверты `,c.jsx(t.code,{children:`result`}),` в структуры Vercel AI SDK v4.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Типизированная специализация подклассов`}),` — параметризован дженериками `,c.jsx(t.code,{children:`<TEvent, TPayload, TUsage>`}),` (с поддержкой опционального `,c.jsx(t.code,{children:`type?: string`}),`), сохраняя точные типы событий, конвертов и метрик токенов для каждого провайдера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Расширяемые шаблонные хуки`}),` — предоставляет `,c.jsx(t.code,{children:`parseExtraStreamEvent()`}),` для провайдер-специфичных событий потока (например, сообщений `,c.jsx(t.code,{children:`assistant`}),` в Cursor) и `,c.jsx(t.code,{children:`resolveResultEnvelope()`}),` для нестандартных JSON-обёрток (например, массивов событий в Qwen).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная нормализация конвертов и токенов`}),` — проверяет собственные свойства конверта через `,c.jsx(t.code,{children:`hasKey`}),`, сохраняет обычный текст и пользовательский JSON без конверта, нормализует пустой `,c.jsx(t.code,{children:`subtype`}),` и суммирует входные токены (без кэша, чтение и запись кэша) с сохранением `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованная обработка ошибок статуса`}),` — формирует сообщения об ошибках в `,c.jsx(t.code,{children:`toResultErrorMessage()`}),` и отправляет ошибки выполнения JSON через `,c.jsx(t.code,{children:`ErrorCenter`}),`, сохраняя непустые частичные ответы при `,c.jsx(t.code,{children:`is_error: false`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsxs(t.p,{children:[`Наследуется от `,c.jsx(t.code,{children:`AiCliParser`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new ConcreteStreamJsonCliParser(descriptor: AiCliDescriptor)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`descriptor: AiCliDescriptor`}),` — дескриптор метаданных CLI-провайдера для сообщений об ошибках и группы `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamEvent(rawLine: string): TEvent | undefined`}),` — Парсит одну строку NDJSON из `,c.jsx(t.code,{children:`--output-format stream-json`}),`, возвращая `,c.jsx(t.code,{children:`undefined`}),` для обычного текста или объектов без собственного строкового дискриминатора `,c.jsx(t.code,{children:`type`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Преобразует строку NDJSON в нормализованное действие `,c.jsx(t.code,{children:`AiCliStreamAction`}),` (`,c.jsx(t.code,{children:`metadata`}),`, `,c.jsx(t.code,{children:`text-delta`}),`, `,c.jsx(t.code,{children:`result`}),` или `,c.jsx(t.code,{children:`ignore`}),`) либо возвращает `,c.jsx(t.code,{children:`undefined`}),` для обработки как обычный текст.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Парсит сырой `,c.jsx(t.code,{children:`stdout`}),` от `,c.jsx(t.code,{children:`--output-format json`}),` в `,c.jsx(t.code,{children:`LanguageModelV4GenerateResult`}),`, используя обычный текст при отсутствии распознанного конверта результата.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toUsage(usage?: Readonly<TUsage> | null): AiCliUsage`}),` — Преобразует счётчики токенов Claude-совместимого CLI в нормализованный объект `,c.jsx(t.code,{children:`AiCliUsage`}),` Vercel AI SDK v4, сохраняя `,c.jsx(t.code,{children:`0`}),` и отфильтровывая неконечные значения.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`защищённые-методы`,children:`Защищённые методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isResultEnvelope(value: unknown): value is TPayload`}),` — Проверяет, является ли распарсенное JSON-значение объектом (не массивом) с собственным полем `,c.jsx(t.code,{children:`type === 'result'`}),` и хотя бы одним собственным ключом конверта (`,c.jsx(t.code,{children:`result`}),`, `,c.jsx(t.code,{children:`subtype`}),`, `,c.jsx(t.code,{children:`is_error`}),`, `,c.jsx(t.code,{children:`session_id`}),` или `,c.jsx(t.code,{children:`usage`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseExtraStreamEvent(_event: TEvent): AiCliStreamAction | undefined`}),` — Опциональный хук для перехвата специфичных событий потока в подклассах до стандартной обработки `,c.jsx(t.code,{children:`result`}),` и `,c.jsx(t.code,{children:`ignore`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resolveResultEnvelope(value: unknown): TPayload | undefined`}),` — Извлекает конверт результата из распарсенного JSON `,c.jsx(t.code,{children:`stdout`}),`; переопределяется в подклассах, если CLI возвращает массив событий.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toJsonGenerateResult(payload: TPayload, displayModelId: string): AiCliGenerateResult`}),` — Преобразует проверенный JSON-конверт результата в `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, регистрируя терминальные ошибки через `,c.jsx(t.code,{children:`ErrorCenter`}),` перед выбросом исключения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toResultErrorMessage(isError: boolean, subtype?: string, responseText?: string): string | undefined`}),` — Формирует сообщение об ошибке при `,c.jsx(t.code,{children:`is_error === true`}),` или пустом тексте для статуса, отличного от `,c.jsx(t.code,{children:`'success'`}),`, иначе возвращает `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`наследование-от-aistreamjsoncliparser`,children:`Наследование от AiStreamJsonCliParser`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  AiStreamJsonCliParser,
  type AiCliDescriptor,
  type AiCliStreamAction,
  type AiStreamJsonCliResultPayload,
  type AiStreamJsonCliStreamEvent,
  type AiStreamJsonCliUsage
} from '@dxtmisha/ai'

const CUSTOM_DESCRIPTOR: AiCliDescriptor = {
  providerId: 'custom-stream-cli',
  displayName: 'Custom Stream CLI',
  optionsKey: 'customStreamCli',
  defaultCommand: 'custom-cli'
}

type CustomStreamEvent = AiStreamJsonCliStreamEvent & {
  text?: string
}

class CustomStreamJsonCliParser extends AiStreamJsonCliParser<
  CustomStreamEvent,
  AiStreamJsonCliResultPayload,
  AiStreamJsonCliUsage
> {
  constructor() {
    super(CUSTOM_DESCRIPTOR)
  }

  protected override parseExtraStreamEvent(event: CustomStreamEvent): AiCliStreamAction | undefined {
    if (event.type === 'assistant' && typeof event.text === 'string' && event.text.length > 0) {
      return { type: 'text-delta', delta: event.text }
    }

    return undefined
  }
}
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aistreamjsoncliusage`,children:`AiStreamJsonCliUsage`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`input_tokens?: number`}),` — количество входных токенов без кэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache_read_input_tokens?: number`}),` — количество входных токенов из кэша.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cache_creation_input_tokens?: number`}),` — количество входных токенов, записанных в кэш.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`output_tokens?: number`}),` — количество выходных токенов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aistreamjsoncliresultpayload`,children:`AiStreamJsonCliResultPayload`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — тип события (`,c.jsx(t.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subtype?: string`}),` — подтип результата (например, `,c.jsx(t.code,{children:`'success'`}),`, `,c.jsx(t.code,{children:`'error_max_turns'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is_error?: boolean`}),` — признак ошибки CLI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`result?: string`}),` — итоговый текст ответа или описание ошибки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`session_id?: string`}),` — идентификатор сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`usage?: AiStreamJsonCliUsage`}),` — метрики расхода токенов.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aistreamjsonclistreamevent`,children:`AiStreamJsonCliStreamEvent`}),`
`,c.jsxs(t.p,{children:[`Расширяет `,c.jsx(t.code,{children:`AiStreamJsonCliResultPayload`}),` полями:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type?: string`}),` — дискриминатор типа события потока.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event?: { type?: string; delta?: { type?: string; text?: string } }`}),` — вложенное событие дельты потока в формате Anthropic.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};