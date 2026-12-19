import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/ErrorCenterThrow - Регистрация и выброс ошибки`}),`
`,c.jsx(n.h1,{id:`класс-errorcenterthrow`,children:`Класс ErrorCenterThrow`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ErrorCenterThrow`}),` — это `,c.jsx(n.strong,{children:`статический фасад`}),` над `,c.jsx(n.code,{children:`ErrorCenterThrowInstance`}),`, объединяющий централизованную регистрацию ошибки и выброс исключения в одной операции. Вызов `,c.jsx(n.code,{children:`ErrorCenterThrow.on()`}),` сначала передаёт ошибку в активный `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` (запуская обработчики, глобальные колбэки и вывод в консоль), а затем немедленно выбрасывает `,c.jsx(n.code,{children:`ErrorCenterError`}),` с объединёнными метаданными причины.`]}),`
`,c.jsxs(n.p,{children:[`Статический фасад использует `,c.jsx(n.code,{children:`ServerStorage`}),` для переиспользования одного экземпляра `,c.jsx(n.code,{children:`ErrorCenterThrowInstance`}),` в рамках одного SSR-запроса. В браузере и в Node.js вне запроса используется локальное хранилище текущего рантайма.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Статический интерфейс`}),` — регистрация и выброс ошибок без ручного создания экземпляра.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоляция при SSR`}),` — управляет отдельным экземпляром `,c.jsx(n.code,{children:`ErrorCenterThrowInstance`}),` для каждого контекста запроса через `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Слияние с реестром причин`}),` — формирует выбрасываемый `,c.jsx(n.code,{children:`ErrorCenterError`}),` через `,c.jsx(n.code,{children:`errorCenter.assign(cause)`}),`, применяя зарегистрированные `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),` и правила `,c.jsx(n.code,{children:`priority`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Строгий контракт `,c.jsx(n.code,{children:`never`}),` в TypeScript`]}),` — методы `,c.jsx(n.code,{children:`on<D = unknown>(...)`}),` и `,c.jsx(n.code,{children:`handle<D = unknown>(...)`}),` гарантируют прерывание потока выполнения и сохраняют типизацию `,c.jsx(n.code,{children:`details`}),` в выброшенном `,c.jsx(n.code,{children:`ErrorCenterError<D>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от повторной регистрации`}),` — метод `,c.jsx(n.code,{children:`handle()`}),` повторно выбрасывает существующий экземпляр `,c.jsx(n.code,{children:`ErrorCenterError`}),` напрямую, не вызывая обработчики `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` заново.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`getitem`,children:c.jsx(n.code,{children:`getItem`})}),`
`,c.jsxs(n.p,{children:[`Возвращает экземпляр `,c.jsx(n.code,{children:`ErrorCenterThrowInstance`}),` для текущего контекста хранилища.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ErrorCenterThrowInstance`}),` — активный изолированный в рамках запроса экземпляр.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterThrow } from '@dxtmisha/functional-basic'

const instance = ErrorCenterThrow.getItem()
`})}),`
`,c.jsx(n.h3,{id:`on`,children:c.jsx(n.code,{children:`on`})}),`
`,c.jsxs(n.p,{children:[`Передаёт причину ошибки в активный `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` и выбрасывает исключение `,c.jsx(n.code,{children:`ErrorCenterError<D>`}),` с объединёнными данными причины.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cause: ErrorCenterCauseItem<D>`}),` — структурированные данные причины ошибки (`,c.jsx(n.code,{children:`group`}),`, `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`priority`}),`, `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`details`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ErrorOptions`}),` — стандартные опции `,c.jsx(n.code,{children:`Error`}),` (например, `,c.jsx(n.code,{children:`{ cause: originalError }`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`never`}),` — никогда не возвращает управление штатно; всегда выбрасывает `,c.jsx(n.code,{children:`ErrorCenterError<D>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ErrorCenterThrow.on<{ resourceId: number }>({
  group: 'api',
  code: 'notFound',
  details: { resourceId: 42 }
})
`})}),`
`,c.jsx(n.h3,{id:`handle`,children:c.jsx(n.code,{children:`handle`})}),`
`,c.jsxs(n.p,{children:[`Обрабатывает перехваченную ошибку без повторной регистрации экземпляров `,c.jsx(n.code,{children:`ErrorCenterError`}),`. Если `,c.jsx(n.code,{children:`error`}),` является `,c.jsx(n.code,{children:`ErrorCenterError`}),`, выбрасывает его напрямую; в противном случае делегирует выполнение в `,c.jsx(n.code,{children:`on(cause, resolvedOptions)`}),`, автоматически сохраняя `,c.jsx(n.code,{children:`error`}),` в `,c.jsx(n.code,{children:`Error.cause`}),`, если `,c.jsx(n.code,{children:`error`}),` определён и `,c.jsx(n.code,{children:`options.cause`}),` не передан явно.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cause: ErrorCenterCauseItem<D>`}),` — структурированные данные причины ошибки (`,c.jsx(n.code,{children:`group`}),`, `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`priority`}),`, `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`details`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`error?: unknown`}),` — перехваченная ошибка или значение для проверки (автоматически передаётся в `,c.jsx(n.code,{children:`Error.cause`}),`, если определено и `,c.jsx(n.code,{children:`options.cause`}),` не задан).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ErrorOptions`}),` — стандартные опции `,c.jsx(n.code,{children:`Error`}),` (например, `,c.jsx(n.code,{children:`{ cause: originalError }`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`never`}),` — никогда не возвращает управление штатно; повторно выбрасывает `,c.jsx(n.code,{children:`error`}),` (если это `,c.jsx(n.code,{children:`ErrorCenterError`}),`) либо выбрасывает `,c.jsx(n.code,{children:`ErrorCenterError<D>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`try {
  // Операция, которая может выбросить как ErrorCenterError, так и неожиданную ошибку
} catch (error) {
  ErrorCenterThrow.handle(
    { group: 'api', code: 'server' },
    error
  )
}
`})}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`использование-статического-фасада`,children:`Использование статического фасада`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterError, ErrorCenterThrow } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h3,{id:`использование-с-пользовательским-errorcenterinstance`,children:`Использование с пользовательским ErrorCenterInstance`}),`
`,c.jsxs(n.p,{children:[`Для изолированных пользовательских экземпляров `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` создавайте `,c.jsx(n.code,{children:`ErrorCenterThrowInstance`}),` напрямую:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};