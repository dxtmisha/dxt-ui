import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiConfig - Менеджер конфигурации клиента`}),`
`,c.jsx(t.h1,{id:`класс-aiconfig`,children:`Класс AiConfig`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiConfig`}),` управляет конфигурацией клиента `,c.jsx(t.code,{children:`@dxtmisha/ai`}),` (`,c.jsx(t.code,{children:`provider`}),`, `,c.jsx(t.code,{children:`key`}),`, `,c.jsx(t.code,{children:`model`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, `,c.jsx(t.code,{children:`headers`}),`, `,c.jsx(t.code,{children:`id`}),`, сжатием изображений, числом повторных попыток, логированием и опциями вызовов Vercel AI SDK). Он изолирует внутреннее состояние через поверхностное клонирование и уведомляет зависимые менеджеры (например, `,c.jsx(t.code,{children:`AiModel`}),`) через колбэк `,c.jsx(t.code,{children:`onInvalidate`}),` при каждом изменении параметров.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоляция снимков конфигурации`}),` — клонирует входящие и возвращаемые объекты (`,c.jsx(t.code,{children:`headers`}),`, `,c.jsx(t.code,{children:`compress`}),`, `,c.jsx(t.code,{children:`options`}),`, включая вложенные `,c.jsx(t.code,{children:`stopSequences`}),` и верхний уровень `,c.jsx(t.code,{children:`providerOptions`}),`), исключая скрытые внешние мутации внутреннего состояния.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гранулярная инвалидация`}),` — вызывает `,c.jsx(t.code,{children:`onInvalidate(true)`}),` при изменении параметров подключения (`,c.jsx(t.code,{children:`provider`}),`, `,c.jsx(t.code,{children:`key`}),`, `,c.jsx(t.code,{children:`baseURL`}),`, `,c.jsx(t.code,{children:`headers`}),`, `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`options`}),`, `,c.jsx(t.code,{children:`set`}),`) и `,c.jsx(t.code,{children:`onInvalidate(false)`}),` при лёгких обновлениях (`,c.jsx(t.code,{children:`model`}),`, `,c.jsx(t.code,{children:`compress`}),`, `,c.jsx(t.code,{children:`maxRetries`}),`, `,c.jsx(t.code,{children:`timeoutMs`}),`, `,c.jsx(t.code,{children:`logger`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасные значения по умолчанию и логирование`}),` — нормализует `,c.jsx(t.code,{children:`maxRetries`}),` и `,c.jsx(t.code,{children:`timeoutMs`}),` при отрицательных, дробных значениях, `,c.jsx(t.code,{children:`NaN`}),` и `,c.jsx(t.code,{children:`Infinity`}),`, а также безопасно форматирует строку `,c.jsx(t.code,{children:`getDetails()`}),` без утечки `,c.jsx(t.code,{children:`key`}),` и `,c.jsx(t.code,{children:`headers`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Цепочка вызовов и сброс полей`}),` — все сеттеры возвращают `,c.jsx(t.code,{children:`this`}),`, а опциональные параметры подключения можно сбросить вызовом сеттера без аргументов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiConfig(
  config?: AiConfigOptions,
  onInvalidate?: (resetClient?: boolean) => void
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiConfigOptions = {}`}),` — начальные параметры конфигурации AI-клиента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onInvalidate?: (resetClient?: boolean) => void`}),` — необязательный колбэк, вызываемый после изменений (`,c.jsx(t.code,{children:`true`}),` требует пересоздания клиента провайдера; `,c.jsx(t.code,{children:`false`}),` позволяет переиспользовать его).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`проверки-состояния`,children:`Проверки состояния`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isCompress(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если сжатие изображений включено (`,c.jsx(t.code,{children:`compress`}),` не равен `,c.jsx(t.code,{children:`undefined`}),` и `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isLogger(): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если диагностическое логирование включено (`,c.jsx(t.code,{children:`logger !== false`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`чтение-конфигурации`,children:`Чтение конфигурации`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): AiConfigOptions`}),` — Возвращает изолированную поверхностную копию текущего объекта конфигурации с клонированным объектом `,c.jsx(t.code,{children:`options`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBaseURL(): string | undefined`}),` — Возвращает настроенный пользовательский базовый URL провайдера, если он задан.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCompress(): AiImageCompressOptions`}),` — Возвращает поверхностную копию опций сжатия изображений или `,c.jsx(t.code,{children:`{}`}),`, если сжатие отключено либо задано булевым флагом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDetails(): string`}),` — Возвращает отформатированную строку `,c.jsx(t.code,{children:`options`}),` (например, `,c.jsx(t.code,{children:`' (temperature: 0.3)'`}),`) для диагностического логирования, пропуская поля со значением `,c.jsx(t.code,{children:`undefined`}),` и безопасно обрабатывая несериализуемые значения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHeaders(): Record<string, string> | undefined`}),` — Возвращает поверхностную копию пользовательских HTTP-заголовков, если они заданы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getId(): string | undefined`}),` — Возвращает уникальный идентификатор кэширования провайдера, если он задан.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getKey(): string | undefined`}),` — Возвращает настроенный API-ключ провайдера, если он задан.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLogger(): AiLoggerOption`}),` — Возвращает активную настройку логгера (`,c.jsx(t.code,{children:`true`}),`, `,c.jsx(t.code,{children:`false`}),` или пользовательскую функцию-обработчик; по умолчанию `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMaxRetries(): number`}),` — Возвращает нормализованное неотрицательное целое число повторных попыток (`,c.jsx(t.code,{children:`0`}),` для отрицательных значений, `,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),` или отсутствующего параметра).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getModel(): string | undefined`}),` — Возвращает настроенный идентификатор модели, если он задан.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getOptions(): AiCallOptions`}),` — Возвращает поверхностную копию дополнительных опций генерации и провайдера Vercel AI SDK.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getProvider(): string | undefined`}),` — Возвращает имя провайдера, зарегистрированного в `,c.jsx(t.code,{children:`AiProviders`}),`, если оно задано.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTimeoutMs(): number | undefined`}),` — Возвращает нормализованный положительный целочисленный таймаут запроса в миллисекундах или `,c.jsx(t.code,{children:`undefined`}),`, если он не задан или неположителен.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`изменение-конфигурации`,children:`Изменение конфигурации`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(config?: AiConfigOptions): this`}),` — Полностью заменяет объект конфигурации (по умолчанию `,c.jsx(t.code,{children:`{}`}),`) и вызывает `,c.jsx(t.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setBaseURL(baseURL?: string): this`}),` — Устанавливает или сбрасывает пользовательский базовый URL провайдера и вызывает `,c.jsx(t.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCompress(compress?: AiImageCompressOptions | boolean): this`}),` — Включает (`,c.jsx(t.code,{children:`true`}),` по умолчанию), настраивает или отключает (`,c.jsx(t.code,{children:`false`}),`) сжатие изображений и вызывает `,c.jsx(t.code,{children:`onInvalidate(false)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setHeaders(headers?: Record<string, string>): this`}),` — Устанавливает или сбрасывает пользовательские HTTP-заголовки (с клонированием) и вызывает `,c.jsx(t.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setId(id?: string): this`}),` — Устанавливает или сбрасывает уникальный идентификатор кэширования провайдера и вызывает `,c.jsx(t.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKey(key?: string): this`}),` — Устанавливает или сбрасывает API-ключ провайдера и вызывает `,c.jsx(t.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setLogger(logger?: AiLoggerOption): this`}),` — Включает (`,c.jsx(t.code,{children:`true`}),` по умолчанию), отключает (`,c.jsx(t.code,{children:`false`}),`) или заменяет обработчик логирования и вызывает `,c.jsx(t.code,{children:`onInvalidate(false)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setMaxRetries(maxRetries?: number): this`}),` — Устанавливает или сбрасывает (по умолчанию `,c.jsx(t.code,{children:`0`}),`) максимальное количество повторных попыток при ошибке генерации и вызывает `,c.jsx(t.code,{children:`onInvalidate(false)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setModel(model?: string): this`}),` — Устанавливает или сбрасывает идентификатор целевой модели и вызывает `,c.jsx(t.code,{children:`onInvalidate(false)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setOptions(options?: AiCallOptions): this`}),` — Заменяет дополнительные опции генерации и провайдера (по умолчанию `,c.jsx(t.code,{children:`{}`}),`) и вызывает `,c.jsx(t.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setProvider(provider?: string): this`}),` — Устанавливает или сбрасывает имя активного провайдера и вызывает `,c.jsx(t.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setTimeoutMs(timeoutMs?: number): this`}),` — Устанавливает или сбрасывает таймаут запроса в миллисекундах без сброса клиента и вызывает `,c.jsx(t.code,{children:`onInvalidate(false)`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiConfig } from '@dxtmisha/ai'

const config = new AiConfig(
  {
    provider: 'openai',
    key: process.env.OPENAI_API_KEY,
    model: 'gpt-4o',
    maxRetries: 2,
    options: { temperature: 0.3 }
  },
  (resetClient) => {
    console.log('Конфигурация обновлена, сброс клиента:', resetClient)
  }
)

config
  .setModel('gpt-4.1')
  .setCompress({ maxSize: 1280, mime: 'image/webp' })

console.log(config.getModel())   // 'gpt-4.1'
console.log(config.getDetails()) // ' (temperature: 0.3)'
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aiconfigoptions`,children:`AiConfigOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id?: string`}),` — Опциональный уникальный идентификатор для кэширования экземпляра провайдера в `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`provider?: string`}),` — Имя провайдера, зарегистрированного в `,c.jsx(t.code,{children:`AiProviders`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: string`}),` — API-ключ провайдера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model?: string`}),` — Идентификатор целевой модели.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseURL?: string`}),` — Пользовательский базовый URL API провайдера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`headers?: Record<string, string>`}),` — Пользовательские HTTP-заголовки для запросов к провайдеру.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`compress?: AiImageCompressOptions | boolean`}),` — Опции или переключатель сжатия изображений (`,c.jsx(t.code,{children:`true`}),` для настроек по умолчанию, `,c.jsx(t.code,{children:`false`}),` для отключения).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxRetries?: number`}),` — Максимальное количество повторных попыток при ошибке генерации (по умолчанию `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeoutMs?: number`}),` — Опциональный таймаут запроса в миллисекундах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`logger?: AiLoggerOption`}),` — Переключатель логгера (`,c.jsx(t.code,{children:`true`}),` / `,c.jsx(t.code,{children:`false`}),`) или пользовательская функция-обработчик (`,c.jsx(t.code,{children:`true`}),` по умолчанию).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: AiCallOptions`}),` — Дополнительные параметры генерации Vercel AI SDK и `,c.jsx(t.code,{children:`providerOptions`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};