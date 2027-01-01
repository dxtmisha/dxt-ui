import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ErrorCenterError - Объект ошибки`}),`
`,c.jsx(t.h1,{id:`класс-errorcentererror`,children:`Класс ErrorCenterError`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ErrorCenterError<D = unknown>`}),` — это `,c.jsxs(t.strong,{children:[`пользовательский подкласс `,c.jsx(t.code,{children:`Error`})]}),`, предназначенный для строго типизированной обработки ошибок совместно с `,c.jsx(t.code,{children:`ErrorCenter`}),`. Он инкапсулирует структурированный объект `,c.jsx(t.code,{children:`ErrorCenterCauseItem<D>`}),`, позволяя вызывающему коду в блоке `,c.jsx(t.code,{children:`try / catch`}),` выполнять сужение типа через `,c.jsx(t.code,{children:`instanceof`}),` и безопасно получать метаданные ошибки (`,c.jsx(t.code,{children:`group`}),`, `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`details`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Строгая типизация TypeScript`}),` — параметризует поле `,c.jsx(t.code,{children:`details`}),` через дженерик `,c.jsx(t.code,{children:`<D = unknown>`}),` без использования `,c.jsx(t.code,{children:`any`}),` и небезопасных приведений типов.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Поддержка нативного `,c.jsx(t.code,{children:`Error`}),` и ES2022 `,c.jsx(t.code,{children:`cause`})]}),` — наследует `,c.jsx(t.code,{children:`Error`}),`, устанавливает `,c.jsx(t.code,{children:`name = 'ErrorCenterError'`}),`, формирует `,c.jsx(t.code,{children:`message`}),` (`,c.jsx(t.code,{children:`causeItem.message ?? causeItem.code`}),`) и заполняет `,c.jsx(t.code,{children:`error.cause`}),` (по умолчанию `,c.jsx(t.code,{children:`causeItem`}),`, либо переданным значением из `,c.jsx(t.code,{children:`ErrorOptions`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Целостность цепочки прототипов`}),` — вызывает `,c.jsx(t.code,{children:`Object.setPrototypeOf(this, new.target.prototype)`}),`, гарантируя корректную работу `,c.jsx(t.code,{children:`instanceof`}),` при дальнейшем наследовании и транспиляции.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инкапсуляция данных`}),` — хранит только исходный `,c.jsx(t.code,{children:`causeItem`}),` и предоставляет типизированные методы получения каждого поля.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для создания экземпляра передайте в конструктор `,c.jsx(t.code,{children:`new ErrorCenterError(causeItem, options)`}),` объект причины ошибки и опциональные параметры `,c.jsx(t.code,{children:`ErrorOptions`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`causeItem: ErrorCenterCauseItem<D>`}),` — структурированные данные причины ошибки (`,c.jsx(t.code,{children:`group`}),`, `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`details`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ErrorOptions`}),` — стандартные опции `,c.jsx(t.code,{children:`Error`}),` (например, `,c.jsx(t.code,{children:`{ cause: originalError }`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterError } from '@dxtmisha/functional-basic'

throw new ErrorCenterError<{ userId: number }>({
  group: 'api',
  code: 'notFound',
  label: 'Ресурс не найден',
  message: 'Пользователь не существует',
  details: { userId: 42 }
})
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`методы-доступа`,children:`Методы доступа`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCauseItem(): ErrorCenterCauseItem<D>`}),` — Возвращает полный структурированный объект причины ошибки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode(): string`}),` — Возвращает код ошибки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDetails(): D | undefined`}),` — Возвращает типизированные дополнительные детали ошибки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getGroup(): ErrorCenterGroup`}),` — Возвращает идентификатор группы ошибки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLabel(): string | undefined`}),` — Возвращает название ошибки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMessage(): string | undefined`}),` — Возвращает сообщение об ошибке из `,c.jsx(t.code,{children:`causeItem`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`errorcentercauseitemd`,children:`ErrorCenterCauseItem<D>`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: ErrorCenterGroup`}),` — идентификатор группы ошибки (например, `,c.jsx(t.code,{children:`'api'`}),`, `,c.jsx(t.code,{children:`'auth'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — уникальный код ошибки внутри группы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`priority?: number`}),` — приоритет слияния (по умолчанию `,c.jsx(t.code,{children:`500`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label?: string`}),` — краткий заголовок ошибки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message?: string`}),` — подробное сообщение об ошибке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`details?: D`}),` — типизированные дополнительные данные.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsxs(t.h3,{id:`перехват-и-сужение-типа-через-instanceof`,children:[`Перехват и сужение типа через `,c.jsx(t.code,{children:`instanceof`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenterError } from '@dxtmisha/functional-basic'

try {
  // Операция, выбрасывающая ErrorCenterError
} catch (error) {
  if (error instanceof ErrorCenterError) {
    console.log(error.getGroup())
    console.log(error.getCode())
    console.log(error.getDetails())
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};