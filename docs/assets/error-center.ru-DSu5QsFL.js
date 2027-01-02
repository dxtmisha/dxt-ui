import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/6. Центр ошибок (Error Center)`}),`
`,c.jsx(t.h1,{id:`центр-ошибок`,children:`Центр ошибок`}),`
`,c.jsxs(t.p,{children:[`Модуль `,c.jsx(t.code,{children:`ErrorCenter`}),` предоставляет централизованную надежную систему для управления ошибками приложения. Он позволяет создавать словарные сопоставления кодов ошибок с понятными для пользователя сообщениями, распределять ошибки по группам и подключать целевые слушатели для их обработки там, где это необходимо.`]}),`
`,c.jsx(t.h2,{id:`быстрый-старт`,children:`Быстрый старт`}),`
`,c.jsxs(t.p,{children:[`Самый быстрый способ начать работу — использовать статический класс `,c.jsx(t.code,{children:`ErrorCenter`}),`, который выступает в роли глобального синглтона для всего вашего приложения.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ErrorCenter } from '@dxtmisha/functional-basic'

// 1. Добавление определений ошибок
ErrorCenter.add({
  group: 'network',
  code: '503',
  label: 'Сервис недоступен',
  message: 'В настоящее время сервер не может обработать запрос.'
})

// 2. Подключение слушателя к определенным группам ошибок
ErrorCenter.addHandler('network', (cause) => {
  // Выполнение реакции UI (например, показ уведомления)
  alert(\`[СЕТЕВАЯ ОШИБКА] \${cause.label}: \${cause.message}\`)
})

// 3. Вызов ошибки в любом месте кода приложения
ErrorCenter.on({ group: 'network', code: '503' })
`})}),`
`,c.jsxs(t.h2,{id:`архитектура-errorcenter-против-errorcenterinstance`,children:[`Архитектура: `,c.jsx(t.code,{children:`ErrorCenter`}),` против `,c.jsx(t.code,{children:`ErrorCenterInstance`})]}),`
`,c.jsx(t.p,{children:`В основе модуля лежат два уровня: статическая обертка (мост) и базовый инстанцируемый движок. Понимание того, какой из них использовать, имеет решающее значение для поддержания чистой архитектуры.`}),`
`,c.jsxs(t.h3,{id:`когда-использовать-errorcenter-статическая-обертка`,children:[`Когда использовать `,c.jsx(t.code,{children:`ErrorCenter`}),` (Статическая обертка)`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ErrorCenter`}),` — это глобально доступный статический класс, который управляет ошибками на уровне приложения. Внутри себя он автоматически инициализирует один экземпляр `,c.jsx(t.code,{children:`ErrorCenterInstance`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Сценарии использования:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Глобальные сетевые запросы:`}),` Перехват необработанных HTTP-статусов (`,c.jsx(t.code,{children:`401`}),`, `,c.jsx(t.code,{children:`403`}),`, `,c.jsx(t.code,{children:`500`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инициализация приложения:`}),` Регистрация проблем с авторизацией или устареванием сессии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронизация микрофронтендов:`}),` Глобальный обмен контекстом ошибок без необходимости передачи пропсов или инъекции зависимостей.`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`когда-использовать-new-errorcenterinstance`,children:[`Когда использовать `,c.jsx(t.code,{children:`new ErrorCenterInstance()`})]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ErrorCenterInstance`}),` — это базовый движок, который фактически управляет состояниями и обработчиками. Вы можете создать его экземпляр напрямую, чтобы сформировать `,c.jsx(t.strong,{children:`изолированные`}),` зоны управления ошибками.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Сценарии использования:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сложные формы и валидации:`}),` Конкретный компонент формы должен отслеживать и реагировать исключительно на свои локальные ошибки валидации, не загрязняя глобальные логи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Модульные подсистемы:`}),` Независимые плагины, виджеты или сторонние интеграции, работающие внутри приложения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Модульное тестирование:`}),` Безопасное мокирование и проверка поведения обработчиков ошибок без побочных эффектов между наборами тестов.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { ErrorCenterInstance } from '@dxtmisha/functional-basic'

// Изолированная среда ошибок для конкретного модуля
const formErrorCenter = new ErrorCenterInstance()

formErrorCenter.add({
  group: 'validation',
  code: 'missing_field',
  message: 'Это поле обязательно для заполнения.'
})

formErrorCenter.addHandler('validation', (cause) => {
  // Обновляет локальное состояние UI специально для этой формы
  showLocalFieldError(cause)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};