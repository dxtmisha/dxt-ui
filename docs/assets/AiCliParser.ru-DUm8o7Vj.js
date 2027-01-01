import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/ai/Classes/AiCliParser - Абстрактный базовый парсер вывода CLI`}),`
`,c.jsx(t.h1,{id:`класс-aicliparser`,children:`Класс AiCliParser`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`AiCliParser`}),` — это `,c.jsx(t.strong,{children:`абстрактный базовый парсер`}),`, преобразующий сырой JSON и NDJSON вывод CLI-провайдеров в стандартизированные структуры Vercel AI SDK v4 (`,c.jsx(t.code,{children:`AiCliGenerateResult`}),`, `,c.jsx(t.code,{children:`AiCliStreamAction`}),` и `,c.jsx(t.code,{children:`AiCliUsage`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единый контракт парсера`}),` — обязывает подклассы реализовать `,c.jsx(t.code,{children:`parseStreamLine()`}),` для потоковых строк NDJSON и `,c.jsx(t.code,{children:`toGenerateResult()`}),` для непотокового вывода `,c.jsx(t.code,{children:`stdout`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартизированные конструкторы ответов`}),` — предоставляет публичные конструкторы (`,c.jsx(t.code,{children:`createGenerateResult()`}),`, `,c.jsx(t.code,{children:`toEmptyUsage()`}),`) и защищённые методы (`,c.jsx(t.code,{children:`toTextGenerateResult()`}),`, `,c.jsx(t.code,{children:`toNdjsonGenerateResult()`}),`) для формирования корректной структуры `,c.jsx(t.code,{children:`LanguageModelV4GenerateResult`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Общий парсинг и агрегация NDJSON`}),` — `,c.jsx(t.code,{children:`parseJsonEvent()`}),` безопасно разбирает JSON-события с проверкой собственного строкового дискриминатора, а `,c.jsx(t.code,{children:`toNdjsonGenerateResult()`}),` собирает поток NDJSON в итоговый ответ с поддержкой запасного `,c.jsx(t.code,{children:`result.response`}),` и fallback в обычный текст.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная фильтрация чисел`}),` — `,c.jsx(t.code,{children:`toFiniteNumber()`}),` сохраняет валидное значение `,c.jsx(t.code,{children:`0`}),` и отбрасывает `,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),` и нечисловые значения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованная маршрутизация ошибок`}),` — `,c.jsx(t.code,{children:`reportStatusError()`}),` регистрирует ошибки статуса в `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: descriptor.providerId`}),`, `,c.jsx(t.code,{children:`code: 'status'`}),`) и выбрасывает исключение.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new ConcreteCliParser(descriptor: AiCliDescriptor)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`descriptor: AiCliDescriptor`}),` — дескриптор метаданных CLI-провайдера для сообщений об ошибках и группы `,c.jsx(t.code,{children:`ErrorCenter`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Формирует нормализованный объект `,c.jsx(t.code,{children:`LanguageModelV4GenerateResult`}),` с опциональным ID диалога, сырым статусом завершения и статистикой токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — `,c.jsx(t.em,{children:`(Абстрактный)`}),` Парсит очищенную строку NDJSON в нормализованное действие `,c.jsx(t.code,{children:`AiCliStreamAction`}),` либо возвращает `,c.jsx(t.code,{children:`undefined`}),` для обработки как обычный текст.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Возвращает новый пустой нормализованный объект статистики токенов Vercel AI SDK v4 через `,c.jsx(t.code,{children:`toAiUsage()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — `,c.jsx(t.em,{children:`(Абстрактный)`}),` Парсит сырой `,c.jsx(t.code,{children:`stdout`}),` непотокового запуска в `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`защищённые-методы`,children:`Защищённые методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parseJsonEvent<TEvent>(rawLine: string, discriminatorKey?: string): TEvent | undefined`}),` — Парсит строку NDJSON в типизированный JSON-объект с собственным строковым полем-дискриминатором (по умолчанию `,c.jsx(t.code,{children:`'type'`}),`) либо возвращает `,c.jsx(t.code,{children:`undefined`}),` для обычного текста и некорректных данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reportStatusError(message: string, details?: unknown): never`}),` — Регистрирует ошибку статуса CLI через `,c.jsx(t.code,{children:`ErrorCenter`}),` в группе `,c.jsx(t.code,{children:`descriptor.providerId`}),` и выбрасывает `,c.jsx(t.code,{children:`Error`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toFiniteNumber(value?: unknown): number | undefined`}),` — Возвращает конечное числовое значение (сохраняя `,c.jsx(t.code,{children:`0`}),`), иначе `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toNdjsonGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Агрегирует поток NDJSON из `,c.jsx(t.code,{children:`stdout`}),` в `,c.jsx(t.code,{children:`AiCliGenerateResult`}),` с помощью `,c.jsx(t.code,{children:`parseStreamLine()`}),`, поддерживая запасной `,c.jsx(t.code,{children:`result.response`}),` и возврат обычного текста при отсутствии распознанных событий.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toTextGenerateResult(text: string, displayModelId: string): AiCliGenerateResult`}),` — Преобразует обычный текстовый вывод CLI в `,c.jsx(t.code,{children:`AiCliGenerateResult`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`наследование-от-aicliparser`,children:`Наследование от AiCliParser`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiCliParser, type AiCliGenerateResult, type AiCliStreamAction } from '@dxtmisha/ai'

type CustomCliEvent = {
  type: string
  delta?: string
  sessionId?: string
}

class CustomCliParser extends AiCliParser {
  parseStreamLine(rawLine: string): AiCliStreamAction | undefined {
    const event = this.parseJsonEvent<CustomCliEvent>(rawLine)

    if (!event) {
      return undefined
    }

    if (event.type === 'init' && event.sessionId) {
      return { type: 'metadata', id: event.sessionId }
    }

    if (event.type === 'delta' && typeof event.delta === 'string') {
      return { type: 'text-delta', delta: event.delta }
    }

    return { type: 'ignore' }
  }

  toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult {
    return this.toNdjsonGenerateResult(stdoutText, displayModelId)
  }
}
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aiclistreamaction`,children:`AiCliStreamAction`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{ type: 'ignore' }`}),` — распознанное событие протокола без вывода в поток.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{ type: 'metadata', id: string }`}),` — событие метаданных ответа с идентификатором сессии или диалога.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{ type: 'text-delta', delta: string }`}),` — инкрементальный фрагмент текста.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`{ type: 'result', response?: string, finishStatus?: string, usage?: AiCliUsage, errorMessage?: string, errorDetails?: unknown }`}),` — итоговое событие результата или ошибки.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};