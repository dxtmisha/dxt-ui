import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiConfig - Менеджер конфигурации клиента`}),`
`,c.jsx(n.h1,{id:`класс-aiconfig`,children:`Класс AiConfig`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiConfig`}),` управляет конфигурацией клиента `,c.jsx(n.code,{children:`@dxtmisha/ai`}),` (`,c.jsx(n.code,{children:`provider`}),`, `,c.jsx(n.code,{children:`key`}),`, `,c.jsx(n.code,{children:`model`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, `,c.jsx(n.code,{children:`headers`}),`, `,c.jsx(n.code,{children:`id`}),`, сжатием изображений, числом повторных попыток, логированием и опциями вызовов Vercel AI SDK). Он изолирует внутреннее состояние через поверхностное клонирование и уведомляет зависимые менеджеры (например, `,c.jsx(n.code,{children:`AiModel`}),`) через колбэк `,c.jsx(n.code,{children:`onInvalidate`}),` при каждом изменении параметров.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоляция снимков конфигурации`}),` — клонирует входящие и возвращаемые объекты (`,c.jsx(n.code,{children:`headers`}),`, `,c.jsx(n.code,{children:`compress`}),`, `,c.jsx(n.code,{children:`options`}),`, включая вложенные `,c.jsx(n.code,{children:`stopSequences`}),` и верхний уровень `,c.jsx(n.code,{children:`providerOptions`}),`), исключая скрытые внешние мутации внутреннего состояния.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гранулярная инвалидация`}),` — вызывает `,c.jsx(n.code,{children:`onInvalidate(true)`}),` при изменении параметров подключения (`,c.jsx(n.code,{children:`provider`}),`, `,c.jsx(n.code,{children:`key`}),`, `,c.jsx(n.code,{children:`baseURL`}),`, `,c.jsx(n.code,{children:`headers`}),`, `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`options`}),`, `,c.jsx(n.code,{children:`set`}),`) и `,c.jsx(n.code,{children:`onInvalidate(false)`}),` при лёгких обновлениях (`,c.jsx(n.code,{children:`model`}),`, `,c.jsx(n.code,{children:`compress`}),`, `,c.jsx(n.code,{children:`maxRetries`}),`, `,c.jsx(n.code,{children:`timeoutMs`}),`, `,c.jsx(n.code,{children:`logger`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасные значения по умолчанию и логирование`}),` — нормализует `,c.jsx(n.code,{children:`maxRetries`}),` и `,c.jsx(n.code,{children:`timeoutMs`}),` при отрицательных, дробных значениях, `,c.jsx(n.code,{children:`NaN`}),` и `,c.jsx(n.code,{children:`Infinity`}),`, а также безопасно форматирует строку `,c.jsx(n.code,{children:`getDetails()`}),` без утечки `,c.jsx(n.code,{children:`key`}),` и `,c.jsx(n.code,{children:`headers`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Цепочка вызовов и сброс полей`}),` — все сеттеры возвращают `,c.jsx(n.code,{children:`this`}),`, а опциональные параметры подключения можно сбросить вызовом сеттера без аргументов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiConfig(
  config?: AiConfigOptions,
  onInvalidate?: (resetClient?: boolean) => void
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiConfigOptions = {}`}),` — начальные параметры конфигурации AI-клиента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onInvalidate?: (resetClient?: boolean) => void`}),` — необязательный колбэк, вызываемый после изменений (`,c.jsx(n.code,{children:`true`}),` требует пересоздания клиента провайдера; `,c.jsx(n.code,{children:`false`}),` позволяет переиспользовать его).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`проверки-состояния`,children:`Проверки состояния`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isCompress(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если сжатие изображений включено (`,c.jsx(n.code,{children:`compress`}),` не равен `,c.jsx(n.code,{children:`undefined`}),` и `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isLogger(): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если диагностическое логирование включено (`,c.jsx(n.code,{children:`logger !== false`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`чтение-конфигурации`,children:`Чтение конфигурации`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): AiConfigOptions`}),` — Возвращает изолированную поверхностную копию текущего объекта конфигурации с клонированным объектом `,c.jsx(n.code,{children:`options`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBaseURL(): string | undefined`}),` — Возвращает настроенный пользовательский базовый URL провайдера, если он задан.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCompress(): AiImageCompressOptions`}),` — Возвращает поверхностную копию опций сжатия изображений или `,c.jsx(n.code,{children:`{}`}),`, если сжатие отключено либо задано булевым флагом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDetails(): string`}),` — Возвращает отформатированную строку `,c.jsx(n.code,{children:`options`}),` (например, `,c.jsx(n.code,{children:`' (temperature: 0.3)'`}),`) для диагностического логирования, пропуская поля со значением `,c.jsx(n.code,{children:`undefined`}),` и безопасно обрабатывая несериализуемые значения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHeaders(): Record<string, string> | undefined`}),` — Возвращает поверхностную копию пользовательских HTTP-заголовков, если они заданы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getId(): string | undefined`}),` — Возвращает уникальный идентификатор кэширования провайдера, если он задан.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getKey(): string | undefined`}),` — Возвращает настроенный API-ключ провайдера, если он задан.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLogger(): AiLoggerOption`}),` — Возвращает активную настройку логгера (`,c.jsx(n.code,{children:`true`}),`, `,c.jsx(n.code,{children:`false`}),` или пользовательскую функцию-обработчик; по умолчанию `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMaxRetries(): number`}),` — Возвращает нормализованное неотрицательное целое число повторных попыток (`,c.jsx(n.code,{children:`0`}),` для отрицательных значений, `,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),` или отсутствующего параметра).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getModel(): string | undefined`}),` — Возвращает настроенный идентификатор модели, если он задан.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getOptions(): AiCallOptions`}),` — Возвращает поверхностную копию дополнительных опций генерации и провайдера Vercel AI SDK.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getProvider(): string | undefined`}),` — Возвращает имя провайдера, зарегистрированного в `,c.jsx(n.code,{children:`AiProviders`}),`, если оно задано.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTimeoutMs(): number | undefined`}),` — Возвращает нормализованный положительный целочисленный таймаут запроса в миллисекундах или `,c.jsx(n.code,{children:`undefined`}),`, если он не задан или неположителен.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`изменение-конфигурации`,children:`Изменение конфигурации`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(config?: AiConfigOptions): this`}),` — Полностью заменяет объект конфигурации (по умолчанию `,c.jsx(n.code,{children:`{}`}),`) и вызывает `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setBaseURL(baseURL?: string): this`}),` — Устанавливает или сбрасывает пользовательский базовый URL провайдера и вызывает `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCompress(compress?: AiImageCompressOptions | boolean): this`}),` — Включает (`,c.jsx(n.code,{children:`true`}),` по умолчанию), настраивает или отключает (`,c.jsx(n.code,{children:`false`}),`) сжатие изображений и вызывает `,c.jsx(n.code,{children:`onInvalidate(false)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setHeaders(headers?: Record<string, string>): this`}),` — Устанавливает или сбрасывает пользовательские HTTP-заголовки (с клонированием) и вызывает `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setId(id?: string): this`}),` — Устанавливает или сбрасывает уникальный идентификатор кэширования провайдера и вызывает `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKey(key?: string): this`}),` — Устанавливает или сбрасывает API-ключ провайдера и вызывает `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setLogger(logger?: AiLoggerOption): this`}),` — Включает (`,c.jsx(n.code,{children:`true`}),` по умолчанию), отключает (`,c.jsx(n.code,{children:`false`}),`) или заменяет обработчик логирования и вызывает `,c.jsx(n.code,{children:`onInvalidate(false)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setMaxRetries(maxRetries?: number): this`}),` — Устанавливает или сбрасывает (по умолчанию `,c.jsx(n.code,{children:`0`}),`) максимальное количество повторных попыток при ошибке генерации и вызывает `,c.jsx(n.code,{children:`onInvalidate(false)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setModel(model?: string): this`}),` — Устанавливает или сбрасывает идентификатор целевой модели и вызывает `,c.jsx(n.code,{children:`onInvalidate(false)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setOptions(options?: AiCallOptions): this`}),` — Заменяет дополнительные опции генерации и провайдера (по умолчанию `,c.jsx(n.code,{children:`{}`}),`) и вызывает `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setProvider(provider?: string): this`}),` — Устанавливает или сбрасывает имя активного провайдера и вызывает `,c.jsx(n.code,{children:`onInvalidate(true)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setTimeoutMs(timeoutMs?: number): this`}),` — Устанавливает или сбрасывает таймаут запроса в миллисекундах без сброса клиента и вызывает `,c.jsx(n.code,{children:`onInvalidate(false)`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiConfig } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aiconfigoptions`,children:`AiConfigOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id?: string`}),` — Опциональный уникальный идентификатор для кэширования экземпляра провайдера в `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`provider?: string`}),` — Имя провайдера, зарегистрированного в `,c.jsx(n.code,{children:`AiProviders`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — API-ключ провайдера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model?: string`}),` — Идентификатор целевой модели.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseURL?: string`}),` — Пользовательский базовый URL API провайдера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`headers?: Record<string, string>`}),` — Пользовательские HTTP-заголовки для запросов к провайдеру.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compress?: AiImageCompressOptions | boolean`}),` — Опции или переключатель сжатия изображений (`,c.jsx(n.code,{children:`true`}),` для настроек по умолчанию, `,c.jsx(n.code,{children:`false`}),` для отключения).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxRetries?: number`}),` — Максимальное количество повторных попыток при ошибке генерации (по умолчанию `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeoutMs?: number`}),` — Опциональный таймаут запроса в миллисекундах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`logger?: AiLoggerOption`}),` — Переключатель логгера (`,c.jsx(n.code,{children:`true`}),` / `,c.jsx(n.code,{children:`false`}),`) или пользовательская функция-обработчик (`,c.jsx(n.code,{children:`true`}),` по умолчанию).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: AiCallOptions`}),` — Дополнительные параметры генерации Vercel AI SDK и `,c.jsx(n.code,{children:`providerOptions`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};