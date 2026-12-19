import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/6. Центр ошибок (Error Center)`}),`
`,c.jsx(n.h1,{id:`центр-ошибок`,children:`Центр ошибок`}),`
`,c.jsxs(n.p,{children:[`Модуль `,c.jsx(n.code,{children:`ErrorCenter`}),` предоставляет централизованную надежную систему для управления ошибками приложения. Он позволяет создавать словарные сопоставления кодов ошибок с понятными для пользователя сообщениями, распределять ошибки по группам и подключать целевые слушатели для их обработки там, где это необходимо.`]}),`
`,c.jsx(n.h2,{id:`быстрый-старт`,children:`Быстрый старт`}),`
`,c.jsxs(n.p,{children:[`Самый быстрый способ начать работу — использовать статический класс `,c.jsx(n.code,{children:`ErrorCenter`}),`, который выступает в роли глобального синглтона для всего вашего приложения.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { ErrorCenter } from '@dxtmisha/functional-basic'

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
`,c.jsxs(n.h2,{id:`архитектура-errorcenter-против-errorcenterinstance`,children:[`Архитектура: `,c.jsx(n.code,{children:`ErrorCenter`}),` против `,c.jsx(n.code,{children:`ErrorCenterInstance`})]}),`
`,c.jsx(n.p,{children:`В основе модуля лежат два уровня: статическая обертка (мост) и базовый инстанцируемый движок. Понимание того, какой из них использовать, имеет решающее значение для поддержания чистой архитектуры.`}),`
`,c.jsxs(n.h3,{id:`когда-использовать-errorcenter-статическая-обертка`,children:[`Когда использовать `,c.jsx(n.code,{children:`ErrorCenter`}),` (Статическая обертка)`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ErrorCenter`}),` — это глобально доступный статический класс, который управляет ошибками на уровне приложения. Внутри себя он автоматически инициализирует один экземпляр `,c.jsx(n.code,{children:`ErrorCenterInstance`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Сценарии использования:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Глобальные сетевые запросы:`}),` Перехват необработанных HTTP-статусов (`,c.jsx(n.code,{children:`401`}),`, `,c.jsx(n.code,{children:`403`}),`, `,c.jsx(n.code,{children:`500`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инициализация приложения:`}),` Регистрация проблем с авторизацией или устареванием сессии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронизация микрофронтендов:`}),` Глобальный обмен контекстом ошибок без необходимости передачи пропсов или инъекции зависимостей.`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`когда-использовать-new-errorcenterinstance`,children:[`Когда использовать `,c.jsx(n.code,{children:`new ErrorCenterInstance()`})]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ErrorCenterInstance`}),` — это базовый движок, который фактически управляет состояниями и обработчиками. Вы можете создать его экземпляр напрямую, чтобы сформировать `,c.jsx(n.strong,{children:`изолированные`}),` зоны управления ошибками.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Сценарии использования:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сложные формы и валидации:`}),` Конкретный компонент формы должен отслеживать и реагировать исключительно на свои локальные ошибки валидации, не загрязняя глобальные логи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Модульные подсистемы:`}),` Независимые плагины, виджеты или сторонние интеграции, работающие внутри приложения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Модульное тестирование:`}),` Безопасное мокирование и проверка поведения обработчиков ошибок без побочных эффектов между наборами тестов.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { ErrorCenterInstance } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};