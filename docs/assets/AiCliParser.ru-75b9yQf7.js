import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/ai/Classes/AiCliParser - Абстрактный базовый парсер вывода CLI`}),`
`,c.jsx(n.h1,{id:`класс-aicliparser`,children:`Класс AiCliParser`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`AiCliParser`}),` — это `,c.jsx(n.strong,{children:`абстрактный базовый парсер`}),`, преобразующий сырой JSON и NDJSON вывод CLI-провайдеров в стандартизированные структуры Vercel AI SDK v4 (`,c.jsx(n.code,{children:`AiCliGenerateResult`}),`, `,c.jsx(n.code,{children:`AiCliStreamAction`}),` и `,c.jsx(n.code,{children:`AiCliUsage`}),`).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единый контракт парсера`}),` — обязывает подклассы реализовать `,c.jsx(n.code,{children:`parseStreamLine()`}),` для потоковых строк NDJSON и `,c.jsx(n.code,{children:`toGenerateResult()`}),` для непотокового вывода `,c.jsx(n.code,{children:`stdout`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартизированные конструкторы ответов`}),` — предоставляет публичные конструкторы (`,c.jsx(n.code,{children:`createGenerateResult()`}),`, `,c.jsx(n.code,{children:`toEmptyUsage()`}),`) и защищённые методы (`,c.jsx(n.code,{children:`toTextGenerateResult()`}),`, `,c.jsx(n.code,{children:`toNdjsonGenerateResult()`}),`) для формирования корректной структуры `,c.jsx(n.code,{children:`LanguageModelV4GenerateResult`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Общий парсинг и агрегация NDJSON`}),` — `,c.jsx(n.code,{children:`parseJsonEvent()`}),` безопасно разбирает JSON-события с проверкой собственного строкового дискриминатора, а `,c.jsx(n.code,{children:`toNdjsonGenerateResult()`}),` собирает поток NDJSON в итоговый ответ с поддержкой запасного `,c.jsx(n.code,{children:`result.response`}),` и fallback в обычный текст.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная фильтрация чисел`}),` — `,c.jsx(n.code,{children:`toFiniteNumber()`}),` сохраняет валидное значение `,c.jsx(n.code,{children:`0`}),` и отбрасывает `,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),` и нечисловые значения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованная маршрутизация ошибок`}),` — `,c.jsx(n.code,{children:`reportStatusError()`}),` регистрирует ошибки статуса в `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: descriptor.providerId`}),`, `,c.jsx(n.code,{children:`code: 'status'`}),`) и выбрасывает исключение.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new ConcreteCliParser(descriptor: AiCliDescriptor)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`descriptor: AiCliDescriptor`}),` — дескриптор метаданных CLI-провайдера для сообщений об ошибках и группы `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createGenerateResult(text: string, displayModelId: string, metadata?: { id?: string; rawFinishReason?: string; usage?: AiCliUsage }): AiCliGenerateResult`}),` — Формирует нормализованный объект `,c.jsx(n.code,{children:`LanguageModelV4GenerateResult`}),` с опциональным ID диалога, сырым статусом завершения и статистикой токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseStreamLine(rawLine: string): AiCliStreamAction | undefined`}),` — `,c.jsx(n.em,{children:`(Абстрактный)`}),` Парсит очищенную строку NDJSON в нормализованное действие `,c.jsx(n.code,{children:`AiCliStreamAction`}),` либо возвращает `,c.jsx(n.code,{children:`undefined`}),` для обработки как обычный текст.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toEmptyUsage(): AiCliUsage`}),` — Возвращает новый пустой нормализованный объект статистики токенов Vercel AI SDK v4 через `,c.jsx(n.code,{children:`toAiUsage()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — `,c.jsx(n.em,{children:`(Абстрактный)`}),` Парсит сырой `,c.jsx(n.code,{children:`stdout`}),` непотокового запуска в `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`защищённые-методы`,children:`Защищённые методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parseJsonEvent<TEvent>(rawLine: string, discriminatorKey?: string): TEvent | undefined`}),` — Парсит строку NDJSON в типизированный JSON-объект с собственным строковым полем-дискриминатором (по умолчанию `,c.jsx(n.code,{children:`'type'`}),`) либо возвращает `,c.jsx(n.code,{children:`undefined`}),` для обычного текста и некорректных данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reportStatusError(message: string, details?: unknown): never`}),` — Регистрирует ошибку статуса CLI через `,c.jsx(n.code,{children:`ErrorCenter`}),` в группе `,c.jsx(n.code,{children:`descriptor.providerId`}),` и выбрасывает `,c.jsx(n.code,{children:`Error`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toFiniteNumber(value?: unknown): number | undefined`}),` — Возвращает конечное числовое значение (сохраняя `,c.jsx(n.code,{children:`0`}),`), иначе `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toNdjsonGenerateResult(stdoutText: string, displayModelId: string): AiCliGenerateResult`}),` — Агрегирует поток NDJSON из `,c.jsx(n.code,{children:`stdout`}),` в `,c.jsx(n.code,{children:`AiCliGenerateResult`}),` с помощью `,c.jsx(n.code,{children:`parseStreamLine()`}),`, поддерживая запасной `,c.jsx(n.code,{children:`result.response`}),` и возврат обычного текста при отсутствии распознанных событий.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toTextGenerateResult(text: string, displayModelId: string): AiCliGenerateResult`}),` — Преобразует обычный текстовый вывод CLI в `,c.jsx(n.code,{children:`AiCliGenerateResult`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`наследование-от-aicliparser`,children:`Наследование от AiCliParser`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiCliParser, type AiCliGenerateResult, type AiCliStreamAction } from '@dxtmisha/ai'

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
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aiclistreamaction`,children:`AiCliStreamAction`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`{ type: 'ignore' }`}),` — распознанное событие протокола без вывода в поток.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`{ type: 'metadata', id: string }`}),` — событие метаданных ответа с идентификатором сессии или диалога.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`{ type: 'text-delta', delta: string }`}),` — инкрементальный фрагмент текста.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`{ type: 'result', response?: string, finishStatus?: string, usage?: AiCliUsage, errorMessage?: string, errorDetails?: unknown }`}),` — итоговое событие результата или ошибки.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};