import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiStreamJsonCliParser - Абстрактный парсер Stream-JSON CLI`}),`
`,c.jsx(n.h1,{id:`класс-aistreamjsoncliparser`,children:`Класс AiStreamJsonCliParser`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiStreamJsonCliParser`}),` — это `,c.jsx(n.strong,{children:`абстрактный базовый парсер`}),`, расширяющий `,c.jsx(n.code,{children:`AiCliParser`}),` для Claude-совместимых CLI с форматами `,c.jsx(n.code,{children:`--output-format json`}),` и `,c.jsx(n.code,{children:`--output-format stream-json`}),` (таких как `,c.jsx(n.code,{children:`AiClaudeCliParser`}),`, `,c.jsx(n.code,{children:`AiCursorCliParser`}),` и `,c.jsx(n.code,{children:`AiQwenCliParser`}),`).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единый парсинг Claude-совместимого протокола`}),` — нормализует события метаданных `,c.jsx(n.code,{children:`system/init`}),`, инкрементальные текстовые дельты `,c.jsx(n.code,{children:`stream_event`}),` в формате Anthropic и итоговые конверты `,c.jsx(n.code,{children:`result`}),` в структуры Vercel AI SDK v4.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Типизированная специализация подклассов`}),` — параметризован дженериками `,c.jsx(n.code,{children:`<TEvent, TPayload, TUsage>`}),` (с поддержкой опционального `,c.jsx(n.code,{children:`type?: string`}),`), сохраняя точные типы событий, конвертов и метрик токенов для каждого провайдера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Расширяемые шаблонные хуки`}),` — предоставляет `,c.jsx(n.code,{children:`parseExtraStreamEvent()`}),` для провайдер-специфичных событий потока (например, сообщений `,c.jsx(n.code,{children:`assistant`}),` в Cursor) и `,c.jsx(n.code,{children:`resolveResultEnvelope()`}),` для нестандартных JSON-обёрток (например, массивов событий в Qwen).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная нормализация конвертов и токенов`}),` — проверяет собственные свойства конверта через `,c.jsx(n.code,{children:`hasKey`}),`, сохраняет обычный текст и пользовательский JSON без конверта, нормализует пустой `,c.jsx(n.code,{children:`subtype`}),` и суммирует входные токены (без кэша, чтение и запись кэша) с сохранением `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованная обработка ошибок статуса`}),` — формирует сообщения об ошибках в `,c.jsx(n.code,{children:`toResultErrorMessage()`}),` и отправляет ошибки выполнения JSON через `,c.jsx(n.code,{children:`ErrorCenter`}),`, сохраняя непустые частичные ответы при `,c.jsx(n.code,{children:`is_error: false`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsxs(n.p,{children:[`Наследуется от `,c.jsx(n.code,{children:`AiCliParser`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new ConcreteStreamJsonCliParser(descriptor: AiCliDescriptor)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`descriptor: AiCliDescriptor`}),` — дескриптор метаданных CLI-провайдера для сообщений об ошибках и группы `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamEvent(rawLine: string): TEvent | undefined`}),` — Парсит одну строку NDJSON из `,c.jsx(n.code,{children:`--output-format stream-json`}),`, возвращая `,c.jsx(n.code,{children:`undefined`}),` для обычного текста или объектов без собственного строкового дискриминатора `,c.jsx(n.code,{children:`type`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — Преобразует строку NDJSON в нормализованное действие `,c.jsx(n.code,{children:`AiCliStreamAction`}),` (`,c.jsx(n.code,{children:`metadata`}),`, `,c.jsx(n.code,{children:`text-delta`}),`, `,c.jsx(n.code,{children:`result`}),` или `,c.jsx(n.code,{children:`ignore`}),`) либо возвращает `,c.jsx(n.code,{children:`undefined`}),` для обработки как обычный текст.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Парсит сырой `,c.jsx(n.code,{children:`stdout`}),` от `,c.jsx(n.code,{children:`--output-format json`}),` в `,c.jsx(n.code,{children:`LanguageModelV4GenerateResult`}),`, используя обычный текст при отсутствии распознанного конверта результата.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toUsage(usage?: Readonly<TUsage> | null): AiCliUsage`}),` — Преобразует счётчики токенов Claude-совместимого CLI в нормализованный объект `,c.jsx(n.code,{children:`AiCliUsage`}),` Vercel AI SDK v4, сохраняя `,c.jsx(n.code,{children:`0`}),` и отфильтровывая неконечные значения.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`защищённые-методы`,children:`Защищённые методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isResultEnvelope(value: unknown): value is TPayload`}),` — Проверяет, является ли распарсенное JSON-значение объектом (не массивом) с собственным полем `,c.jsx(n.code,{children:`type === 'result'`}),` и хотя бы одним собственным ключом конверта (`,c.jsx(n.code,{children:`result`}),`, `,c.jsx(n.code,{children:`subtype`}),`, `,c.jsx(n.code,{children:`is_error`}),`, `,c.jsx(n.code,{children:`session_id`}),` или `,c.jsx(n.code,{children:`usage`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseExtraStreamEvent(_event: TEvent): AiCliStreamAction | undefined`}),` — Опциональный хук для перехвата специфичных событий потока в подклассах до стандартной обработки `,c.jsx(n.code,{children:`result`}),` и `,c.jsx(n.code,{children:`ignore`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resolveResultEnvelope(value: unknown): TPayload | undefined`}),` — Извлекает конверт результата из распарсенного JSON `,c.jsx(n.code,{children:`stdout`}),`; переопределяется в подклассах, если CLI возвращает массив событий.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toJsonGenerateResult(payload: TPayload, displayModelId: string): AiCliGenerateResult`}),` — Преобразует проверенный JSON-конверт результата в `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, регистрируя терминальные ошибки через `,c.jsx(n.code,{children:`ErrorCenter`}),` перед выбросом исключения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toResultErrorMessage(isError: boolean, subtype?: string, responseText?: string): string | undefined`}),` — Формирует сообщение об ошибке при `,c.jsx(n.code,{children:`is_error === true`}),` или пустом тексте для статуса, отличного от `,c.jsx(n.code,{children:`'success'`}),`, иначе возвращает `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`наследование-от-aistreamjsoncliparser`,children:`Наследование от AiStreamJsonCliParser`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aistreamjsoncliusage`,children:`AiStreamJsonCliUsage`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`input_tokens?: number`}),` — количество входных токенов без кэша.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_read_input_tokens?: number`}),` — количество входных токенов из кэша.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cache_creation_input_tokens?: number`}),` — количество входных токенов, записанных в кэш.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`output_tokens?: number`}),` — количество выходных токенов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aistreamjsoncliresultpayload`,children:`AiStreamJsonCliResultPayload`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — тип события (`,c.jsx(n.code,{children:`'result'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subtype?: string`}),` — подтип результата (например, `,c.jsx(n.code,{children:`'success'`}),`, `,c.jsx(n.code,{children:`'error_max_turns'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is_error?: boolean`}),` — признак ошибки CLI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`result?: string`}),` — итоговый текст ответа или описание ошибки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`session_id?: string`}),` — идентификатор сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`usage?: AiStreamJsonCliUsage`}),` — метрики расхода токенов.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aistreamjsonclistreamevent`,children:`AiStreamJsonCliStreamEvent`}),`
`,c.jsxs(n.p,{children:[`Расширяет `,c.jsx(n.code,{children:`AiStreamJsonCliResultPayload`}),` полями:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: string`}),` — дискриминатор типа события потока.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event?: { type?: string; delta?: { type?: string; text?: string } }`}),` — вложенное событие дельты потока в формате Anthropic.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};