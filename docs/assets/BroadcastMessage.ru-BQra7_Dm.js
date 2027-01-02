import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/BroadcastMessage - Сообщения BroadcastChannel`}),`
`,c.jsx(t.h1,{id:`класс-broadcastmessage`,children:`Класс BroadcastMessage`}),`
`,c.jsxs(t.p,{children:[`Класс для работы с сообщениями между различными контекстами браузера (вкладками, окнами, iframe) с использованием API `,c.jsx(t.code,{children:`BroadcastChannel`}),`. Предоставляет удобный интерфейс для отправки и получения данных с автоматическим управлением жизненным циклом канала и обработкой ошибок.`]}),`
`,c.jsxs(t.p,{children:[`Включает автоматическое префиксное именование для предотвращения конфликтов и интегрируется с `,c.jsx(t.code,{children:`ErrorCenter`}),` для мониторинга сбоев инициализации.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Межконтекстное взаимодействие`}),` — простая синхронизация данных между всеми окнами одного и того же источника (origin).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`На основе колбэков`}),` — автоматическая обработка входящих сообщений и ошибок через регистрируемые функции обратного вызова.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасность выполнения`}),` — встроенная проверка среды DOM предотвращает ошибки при серверном рендеринге (SSR).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоляция каналов`}),` — автоматическое добавление уникального префикса к именам каналов через `,c.jsx(t.code,{children:`DataStorage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Строгая типизация`}),` — полная поддержка TypeScript дженериков для обеспечения целостности данных сообщения.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`BroadcastMessage(name, callback, callbackError, errorCenter)`}),`.`]}),`
`,c.jsx(t.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`Message = unknown`}),` — тип полезной нагрузки сообщения.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — уникальное имя канала связи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback?: (event: MessageEvent<Message>) => void`}),` — функция обратного вызова при получении сообщения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callbackError?: (event: MessageEvent<Message>) => void`}),` — функция обратного вызова при ошибке сообщения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorCenter: ErrorCenterInstance`}),` — экземпляр центра ошибок (по умолчанию: `,c.jsx(t.code,{children:`ErrorCenter.getItem()`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { BroadcastMessage } from '@dxtmisha/functional-basic'

const messenger = new BroadcastMessage<string>(
  'my-channel',
  (event) => console.log('Получено:', event.data)
)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`действие`,children:`Действие`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`post(message: Message): this`}),` — Отправляет сообщение слушателям того же канала. При синхронной ошибке отправки передаёт её в центр ошибок и возвращает экземпляр.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`destroy(): this`}),` — Закрывает канал и прекращает прослушивание сообщений.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`настройка-и-доступ`,children:`Настройка и доступ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getChannel(): BroadcastChannel | undefined`}),` — Возвращает базовый экземпляр `,c.jsx(t.code,{children:`BroadcastChannel`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCallback(callback?: (event: MessageEvent<Message>) => void): this`}),` — Обновляет функцию обработки входящих сообщений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCallbackError(callbackError?: (event: MessageEvent<Message>) => void): this`}),` — Обновляет функцию обработки ошибок.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`синхронизация-состояния-между-вкладками`,children:`Синхронизация состояния между вкладками`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { BroadcastMessage } from '@dxtmisha/functional-basic'

// Во всех вкладках приложения
const authChannel = new BroadcastMessage<string>('auth-status', (event) => {
  if (event.data === 'LOGOUT') {
    authModule.clearSession()
    window.location.reload()
  }
})

// При выходе пользователя в одной из вкладок
function onLogout() {
  authChannel.post('LOGOUT')
}
`})}),`
`,c.jsx(t.h3,{id:`обновление-обработчика-на-лету`,children:`Обновление обработчика на лету`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const messenger = new BroadcastMessage('data-sync')

messenger.setCallback((event) => {
  console.log('Данные получены:', event.data)
})

messenger.post({ id: 1, status: 'active' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};