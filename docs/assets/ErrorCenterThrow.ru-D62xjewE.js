import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ErrorCenterThrow - Регистрация и выброс ошибки`}),`
`,c.jsx(t.h1,{id:`класс-errorcenterthrow`,children:`Класс ErrorCenterThrow`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ErrorCenterThrow`}),` — это `,c.jsx(t.strong,{children:`статический фасад`}),` над `,c.jsx(t.code,{children:`ErrorCenterThrowInstance`}),`, объединяющий централизованную регистрацию ошибки и выброс исключения в одной операции. Вызов `,c.jsx(t.code,{children:`ErrorCenterThrow.on()`}),` сначала передаёт ошибку в активный `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` (запуская обработчики, глобальные колбэки и вывод в консоль), а затем немедленно выбрасывает `,c.jsx(t.code,{children:`ErrorCenterError`}),` с объединёнными метаданными причины.`]}),`
`,c.jsxs(t.p,{children:[`Статический фасад использует `,c.jsx(t.code,{children:`ServerStorage`}),` для переиспользования одного экземпляра `,c.jsx(t.code,{children:`ErrorCenterThrowInstance`}),` в рамках одного SSR-запроса. В браузере и в Node.js вне запроса используется локальное хранилище текущего рантайма.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Статический интерфейс`}),` — регистрация и выброс ошибок без ручного создания экземпляра.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоляция при SSR`}),` — управляет отдельным экземпляром `,c.jsx(t.code,{children:`ErrorCenterThrowInstance`}),` для каждого контекста запроса через `,c.jsx(t.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Слияние с реестром причин`}),` — формирует выбрасываемый `,c.jsx(t.code,{children:`ErrorCenterError`}),` через `,c.jsx(t.code,{children:`errorCenter.assign(cause)`}),`, применяя зарегистрированные `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),` и правила `,c.jsx(t.code,{children:`priority`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Строгий контракт `,c.jsx(t.code,{children:`never`}),` в TypeScript`]}),` — методы `,c.jsx(t.code,{children:`on<D = unknown>(...)`}),` и `,c.jsx(t.code,{children:`handle<D = unknown>(...)`}),` гарантируют прерывание потока выполнения и сохраняют типизацию `,c.jsx(t.code,{children:`details`}),` в выброшенном `,c.jsx(t.code,{children:`ErrorCenterError<D>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от повторной регистрации`}),` — метод `,c.jsx(t.code,{children:`handle()`}),` повторно выбрасывает существующий экземпляр `,c.jsx(t.code,{children:`ErrorCenterError`}),` напрямую, не вызывая обработчики `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` заново.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`getitem`,children:c.jsx(t.code,{children:`getItem`})}),`
`,c.jsxs(t.p,{children:[`Возвращает экземпляр `,c.jsx(t.code,{children:`ErrorCenterThrowInstance`}),` для текущего контекста хранилища.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ErrorCenterThrowInstance`}),` — активный изолированный в рамках запроса экземпляр.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterThrow } from '@dxtmisha/functional-basic'

const instance = ErrorCenterThrow.getItem()
`})}),`
`,c.jsx(t.h3,{id:`on`,children:c.jsx(t.code,{children:`on`})}),`
`,c.jsxs(t.p,{children:[`Передаёт причину ошибки в активный `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` и выбрасывает исключение `,c.jsx(t.code,{children:`ErrorCenterError<D>`}),` с объединёнными данными причины.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cause: ErrorCenterCauseItem<D>`}),` — структурированные данные причины ошибки (`,c.jsx(t.code,{children:`group`}),`, `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`priority`}),`, `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`details`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ErrorOptions`}),` — стандартные опции `,c.jsx(t.code,{children:`Error`}),` (например, `,c.jsx(t.code,{children:`{ cause: originalError }`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`never`}),` — никогда не возвращает управление штатно; всегда выбрасывает `,c.jsx(t.code,{children:`ErrorCenterError<D>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ErrorCenterThrow.on<{ resourceId: number }>({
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
  ErrorCenterThrow.handle(
    { group: 'api', code: 'server' },
    error
  )
}
`})}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`использование-статического-фасада`,children:`Использование статического фасада`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterError, ErrorCenterThrow } from '@dxtmisha/functional-basic'

try {
  ErrorCenterThrow.on({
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
`,c.jsx(t.h3,{id:`использование-с-пользовательским-errorcenterinstance`,children:`Использование с пользовательским ErrorCenterInstance`}),`
`,c.jsxs(t.p,{children:[`Для изолированных пользовательских экземпляров `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` создавайте `,c.jsx(t.code,{children:`ErrorCenterThrowInstance`}),` напрямую:`]}),`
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
  throw new SyntaxError('Unexpected token')
} catch (originalError) {
  localThrow.on(
    { group: 'storage', code: 'readFailed', details: { key: 'settings' } },
    { cause: originalError }
  )
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};