import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/8. Межвкладочные сообщения`}),`
`,c.jsx(t.h1,{id:`межвкладочные-сообщения`,children:`Межвкладочные сообщения`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`BroadcastMessage`}),` является удобной оберткой над нативным API `,c.jsx(t.code,{children:`BroadcastChannel`}),`, позволяя синхронизировать данные и передавать сообщения между различными вкладками или окнами браузера в рамках одного домена.`]}),`
`,c.jsx(t.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(t.p,{children:`Для начала работы создайте экземпляр класса, указав имя канала и функцию обратного вызова (callback) для обработки входящих сообщений.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { BroadcastMessage } from '@dxtmisha/functional-basic'

// 1. Инициализация канала
const messenger = new BroadcastMessage('my-feature-channel', (event) => {
  console.log('Получено сообщение:', event.data)
})

// 2. Отправка сообщения в другие вкладки
messenger.post({ action: 'update', id: 123 })
`})}),`
`,c.jsx(t.p,{children:`Библиотека автоматически добавляет уникальный префикс к имени канала для изоляции сообщений разных сессий приложения.`}),`
`,c.jsx(t.h2,{id:`обработка-сообщений`,children:`Обработка сообщений`}),`
`,c.jsx(t.p,{children:`Вы можете установить или обновить обработчики сообщений после инициализации с помощью следующих методов:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCallback(callback)`}),` — устанавливает основной обработчик входящих сообщений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCallbackError(callback)`}),` — устанавливает обработчик ошибок сообщений (например, при проблемах с десериализацией).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`messenger.setCallback((event) => {
  if (event.data.type === 'REFRESH') {
    window.location.reload()
  }
})
`})}),`
`,c.jsx(t.h2,{id:`дополнительные-возможности`,children:`Дополнительные возможности`}),`
`,c.jsxs(t.p,{children:[`Если вам нужен прямой доступ к нативному инстансу `,c.jsx(t.code,{children:`BroadcastChannel`}),`, используйте метод `,c.jsx(t.code,{children:`getChannel()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const nativeChannel = messenger.getChannel()

if (nativeChannel) {
  console.log('Имя нативного канала:', nativeChannel.name)
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};