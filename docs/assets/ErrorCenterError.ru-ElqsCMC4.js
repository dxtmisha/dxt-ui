import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/ErrorCenterError - Объект ошибки`}),`
`,c.jsx(n.h1,{id:`класс-errorcentererror`,children:`Класс ErrorCenterError`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ErrorCenterError<D = unknown>`}),` — это `,c.jsxs(n.strong,{children:[`пользовательский подкласс `,c.jsx(n.code,{children:`Error`})]}),`, предназначенный для строго типизированной обработки ошибок совместно с `,c.jsx(n.code,{children:`ErrorCenter`}),`. Он инкапсулирует структурированный объект `,c.jsx(n.code,{children:`ErrorCenterCauseItem<D>`}),`, позволяя вызывающему коду в блоке `,c.jsx(n.code,{children:`try / catch`}),` выполнять сужение типа через `,c.jsx(n.code,{children:`instanceof`}),` и безопасно получать метаданные ошибки (`,c.jsx(n.code,{children:`group`}),`, `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`details`}),`).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Строгая типизация TypeScript`}),` — параметризует поле `,c.jsx(n.code,{children:`details`}),` через дженерик `,c.jsx(n.code,{children:`<D = unknown>`}),` без использования `,c.jsx(n.code,{children:`any`}),` и небезопасных приведений типов.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Поддержка нативного `,c.jsx(n.code,{children:`Error`}),` и ES2022 `,c.jsx(n.code,{children:`cause`})]}),` — наследует `,c.jsx(n.code,{children:`Error`}),`, устанавливает `,c.jsx(n.code,{children:`name = 'ErrorCenterError'`}),`, формирует `,c.jsx(n.code,{children:`message`}),` (`,c.jsx(n.code,{children:`causeItem.message ?? causeItem.code`}),`) и заполняет `,c.jsx(n.code,{children:`error.cause`}),` (по умолчанию `,c.jsx(n.code,{children:`causeItem`}),`, либо переданным значением из `,c.jsx(n.code,{children:`ErrorOptions`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Целостность цепочки прототипов`}),` — вызывает `,c.jsx(n.code,{children:`Object.setPrototypeOf(this, new.target.prototype)`}),`, гарантируя корректную работу `,c.jsx(n.code,{children:`instanceof`}),` при дальнейшем наследовании и транспиляции.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инкапсуляция данных`}),` — хранит только исходный `,c.jsx(n.code,{children:`causeItem`}),` и предоставляет типизированные методы получения каждого поля.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для создания экземпляра передайте в конструктор `,c.jsx(n.code,{children:`new ErrorCenterError(causeItem, options)`}),` объект причины ошибки и опциональные параметры `,c.jsx(n.code,{children:`ErrorOptions`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`causeItem: ErrorCenterCauseItem<D>`}),` — структурированные данные причины ошибки (`,c.jsx(n.code,{children:`group`}),`, `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`details`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ErrorOptions`}),` — стандартные опции `,c.jsx(n.code,{children:`Error`}),` (например, `,c.jsx(n.code,{children:`{ cause: originalError }`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterError } from '@dxtmisha/functional-basic'

throw new ErrorCenterError<{ userId: number }>({
  group: 'api',
  code: 'notFound',
  label: 'Ресурс не найден',
  message: 'Пользователь не существует',
  details: { userId: 42 }
})
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`методы-доступа`,children:`Методы доступа`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCauseItem(): ErrorCenterCauseItem<D>`}),` — Возвращает полный структурированный объект причины ошибки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string`}),` — Возвращает код ошибки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDetails(): D | undefined`}),` — Возвращает типизированные дополнительные детали ошибки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getGroup(): ErrorCenterGroup`}),` — Возвращает идентификатор группы ошибки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLabel(): string | undefined`}),` — Возвращает название ошибки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMessage(): string | undefined`}),` — Возвращает сообщение об ошибке из `,c.jsx(n.code,{children:`causeItem`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`errorcentercauseitemd`,children:`ErrorCenterCauseItem<D>`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: ErrorCenterGroup`}),` — идентификатор группы ошибки (например, `,c.jsx(n.code,{children:`'api'`}),`, `,c.jsx(n.code,{children:`'auth'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — уникальный код ошибки внутри группы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`priority?: number`}),` — приоритет слияния (по умолчанию `,c.jsx(n.code,{children:`500`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label?: string`}),` — краткий заголовок ошибки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`message?: string`}),` — подробное сообщение об ошибке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`details?: D`}),` — типизированные дополнительные данные.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsxs(n.h3,{id:`перехват-и-сужение-типа-через-instanceof`,children:[`Перехват и сужение типа через `,c.jsx(n.code,{children:`instanceof`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenterError } from '@dxtmisha/functional-basic'

try {
  // Операция, выбрасывающая ErrorCenterError
} catch (error) {
  if (error instanceof ErrorCenterError) {
    console.log(error.getGroup())
    console.log(error.getCode())
    console.log(error.getDetails())
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};