import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ErrorCenterThrowInstance - Экземпляр регистрации и выброса ошибки`}),`
`,c.jsx(t.h1,{id:`класс-errorcenterthrowinstance`,children:`Класс ErrorCenterThrowInstance`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ErrorCenterThrowInstance`}),` — это `,c.jsx(t.strong,{children:`класс-обёртка`}),` над `,c.jsx(t.code,{children:`ErrorCenterInstance`}),`, объединяющий централизованную регистрацию ошибки и выброс исключения в одной операции. Вызов `,c.jsx(t.code,{children:`on()`}),` сначала передаёт ошибку в `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` (запуская обработчики, глобальные колбэки и вывод в консоль), а затем немедленно выбрасывает `,c.jsx(t.code,{children:`ErrorCenterError`}),` с объединёнными метаданными причины.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единая регистрация и выброс`}),` — исключает риск забыть либо отправить событие в телеметрию/обработчики, либо прервать выполнение исключением.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Слияние с реестром причин`}),` — формирует выбрасываемый `,c.jsx(t.code,{children:`ErrorCenterError`}),` через `,c.jsx(t.code,{children:`errorCenter.assign(cause)`}),`, применяя зарегистрированные `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),` и правила `,c.jsx(t.code,{children:`priority`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Готовность к SSR и DI`}),` — по умолчанию использует `,c.jsx(t.code,{children:`ErrorCenter.getItem()`}),` (изолированный по запросам через `,c.jsx(t.code,{children:`ServerStorage`}),`) или принимает пользовательский `,c.jsx(t.code,{children:`ErrorCenterInstance`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Строгий контракт `,c.jsx(t.code,{children:`never`}),` в TypeScript`]}),` — методы `,c.jsx(t.code,{children:`on<D = unknown>(...)`}),` и `,c.jsx(t.code,{children:`handle<D = unknown>(...)`}),` гарантируют прерывание потока выполнения и сохраняют типизацию `,c.jsx(t.code,{children:`details`}),` в выброшенном `,c.jsx(t.code,{children:`ErrorCenterError<D>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от повторной регистрации`}),` — метод `,c.jsx(t.code,{children:`handle()`}),` повторно выбрасывает существующий экземпляр `,c.jsx(t.code,{children:`ErrorCenterError`}),` напрямую, не вызывая обработчики `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` заново.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для создания экземпляра вызовите `,c.jsx(t.code,{children:`new ErrorCenterThrowInstance(errorCenter?)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCenter?: ErrorCenterInstance`}),` — целевой экземпляр `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` (по умолчанию `,c.jsx(t.code,{children:`ErrorCenter.getItem()`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterThrowInstance } from '@dxtmisha/functional-basic'

const errorThrow = new ErrorCenterThrowInstance()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`on`,children:c.jsx(t.code,{children:`on`})}),`
`,c.jsxs(t.p,{children:[`Передаёт причину ошибки в привязанный `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` и выбрасывает исключение `,c.jsx(t.code,{children:`ErrorCenterError<D>`}),` с объединёнными данными причины.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cause: ErrorCenterCauseItem<D>`}),` — структурированные данные причины ошибки (`,c.jsx(t.code,{children:`group`}),`, `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`priority`}),`, `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`details`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ErrorOptions`}),` — стандартные опции `,c.jsx(t.code,{children:`Error`}),` (например, `,c.jsx(t.code,{children:`{ cause: originalError }`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`never`}),` — никогда не возвращает управление штатно; всегда выбрасывает `,c.jsx(t.code,{children:`ErrorCenterError<D>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`errorThrow.on<{ resourceId: number }>({
  group: 'api',
  code: 'notFound',
  details: { resourceId: 42 }
})
`})}),`
`,c.jsx(t.h3,{id:`handle`,children:c.jsx(t.code,{children:`handle`})}),`
`,c.jsxs(t.p,{children:[`Обрабатывает перехваченную ошибку без повторной регистрации экземпляров `,c.jsx(t.code,{children:`ErrorCenterError`}),`. Если `,c.jsx(t.code,{children:`error`}),` является `,c.jsx(t.code,{children:`ErrorCenterError`}),`, выбрасывает его напрямую; в противном случае делегирует выполнение в `,c.jsx(t.code,{children:`on(cause, resolvedOptions)`}),`, автоматически сохраняя `,c.jsx(t.code,{children:`error`}),` в `,c.jsx(t.code,{children:`Error.cause`}),`, если `,c.jsx(t.code,{children:`error`}),` определён и `,c.jsx(t.code,{children:`options.cause`}),` не передан явно.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cause: ErrorCenterCauseItem<D>`}),` — структурированные данные причины ошибки (`,c.jsx(t.code,{children:`group`}),`, `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`priority`}),`, `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`details`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`error?: unknown`}),` — перехваченная ошибка или значение для проверки (автоматически передаётся в `,c.jsx(t.code,{children:`Error.cause`}),`, если определено и `,c.jsx(t.code,{children:`options.cause`}),` не задан).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ErrorOptions`}),` — стандартные опции `,c.jsx(t.code,{children:`Error`}),` (например, `,c.jsx(t.code,{children:`{ cause: originalError }`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`never`}),` — никогда не возвращает управление штатно; повторно выбрасывает `,c.jsx(t.code,{children:`error`}),` (если это `,c.jsx(t.code,{children:`ErrorCenterError`}),`) либо выбрасывает `,c.jsx(t.code,{children:`ErrorCenterError<D>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`try {
  // Операция, которая может выбросить как ErrorCenterError, так и неожиданную ошибку
} catch (error) {
  errorThrow.handle(
    { group: 'api', code: 'server' },
    error
  )
}
`})}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`использование-с-активным-глобальным-errorcenter`,children:`Использование с активным глобальным ErrorCenter`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterError, ErrorCenterThrowInstance } from '@dxtmisha/functional-basic'

const errorThrow = new ErrorCenterThrowInstance()

try {
  errorThrow.on({
    group: 'api',
    code: 'unauthorized',
    details: { endpoint: '/profile' }
  })
} catch (error) {
  if (error instanceof ErrorCenterError) {
    console.log(error.getCode())    // 'unauthorized'
    console.log(error.getMessage()) // Сообщение по умолчанию из реестра
    console.log(error.getDetails()) // { endpoint: '/profile' }
  }
}
`})}),`
`,c.jsx(t.h3,{id:`передача-изолированного-экземпляра-и-исходной-ошибки`,children:`Передача изолированного экземпляра и исходной ошибки`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {
  ErrorCenterHandler,
  ErrorCenterInstance,
  ErrorCenterThrowInstance
} from '@dxtmisha/functional-basic'

const localInstance = new ErrorCenterInstance(
  [{ group: 'storage', code: 'readFailed', message: 'Не удалось прочитать конфигурацию.' }],
  new ErrorCenterHandler([], false)
)

const localThrow = new ErrorCenterThrowInstance(localInstance)

try {
  // Операция, завершившаяся ошибкой
  throw new SyntaxError('Unexpected token')
} catch (originalError) {
  localThrow.on(
    { group: 'storage', code: 'readFailed', details: { key: 'settings' } },
    { cause: originalError }
  )
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};