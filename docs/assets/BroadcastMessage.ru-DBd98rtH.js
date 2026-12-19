import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/BroadcastMessage - Сообщения BroadcastChannel`}),`
`,c.jsx(n.h1,{id:`класс-broadcastmessage`,children:`Класс BroadcastMessage`}),`
`,c.jsxs(n.p,{children:[`Класс для работы с сообщениями между различными контекстами браузера (вкладками, окнами, iframe) с использованием API `,c.jsx(n.code,{children:`BroadcastChannel`}),`. Предоставляет удобный интерфейс для отправки и получения данных с автоматическим управлением жизненным циклом канала и обработкой ошибок.`]}),`
`,c.jsxs(n.p,{children:[`Включает автоматическое префиксное именование для предотвращения конфликтов и интегрируется с `,c.jsx(n.code,{children:`ErrorCenter`}),` для мониторинга сбоев инициализации.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Межконтекстное взаимодействие`}),` — простая синхронизация данных между всеми окнами одного и того же источника (origin).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`На основе колбэков`}),` — автоматическая обработка входящих сообщений и ошибок через регистрируемые функции обратного вызова.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасность выполнения`}),` — встроенная проверка среды DOM предотвращает ошибки при серверном рендеринге (SSR).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоляция каналов`}),` — автоматическое добавление уникального префикса к именам каналов через `,c.jsx(n.code,{children:`DataStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Строгая типизация`}),` — полная поддержка TypeScript дженериков для обеспечения целостности данных сообщения.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`BroadcastMessage(name, callback, callbackError, errorCenter)`}),`.`]}),`
`,c.jsx(n.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`Message = unknown`}),` — тип полезной нагрузки сообщения.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — уникальное имя канала связи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback?: (event: MessageEvent<Message>) => void`}),` — функция обратного вызова при получении сообщения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callbackError?: (event: MessageEvent<Message>) => void`}),` — функция обратного вызова при ошибке сообщения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorCenter: ErrorCenterInstance`}),` — экземпляр центра ошибок (по умолчанию: `,c.jsx(n.code,{children:`ErrorCenter.getItem()`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { BroadcastMessage } from '@dxtmisha/functional-basic'

const messenger = new BroadcastMessage<string>(
  'my-channel',
  (event) => console.log('Получено:', event.data)
)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`действие`,children:`Действие`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`post(message: Message): this`}),` — Отправляет сообщение слушателям того же канала. При синхронной ошибке отправки передаёт её в центр ошибок и возвращает экземпляр.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`destroy(): this`}),` — Закрывает канал и прекращает прослушивание сообщений.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`настройка-и-доступ`,children:`Настройка и доступ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getChannel(): BroadcastChannel | undefined`}),` — Возвращает базовый экземпляр `,c.jsx(n.code,{children:`BroadcastChannel`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCallback(callback?: (event: MessageEvent<Message>) => void): this`}),` — Обновляет функцию обработки входящих сообщений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCallbackError(callbackError?: (event: MessageEvent<Message>) => void): this`}),` — Обновляет функцию обработки ошибок.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`синхронизация-состояния-между-вкладками`,children:`Синхронизация состояния между вкладками`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { BroadcastMessage } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h3,{id:`обновление-обработчика-на-лету`,children:`Обновление обработчика на лету`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const messenger = new BroadcastMessage('data-sync')

messenger.setCallback((event) => {
  console.log('Данные получены:', event.data)
})

messenger.post({ id: 1, status: 'active' })
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};