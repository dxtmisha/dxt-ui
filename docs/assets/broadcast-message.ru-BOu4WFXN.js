import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/8. Межвкладочные сообщения`}),`
`,c.jsx(n.h1,{id:`межвкладочные-сообщения`,children:`Межвкладочные сообщения`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`BroadcastMessage`}),` является удобной оберткой над нативным API `,c.jsx(n.code,{children:`BroadcastChannel`}),`, позволяя синхронизировать данные и передавать сообщения между различными вкладками или окнами браузера в рамках одного домена.`]}),`
`,c.jsx(n.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(n.p,{children:`Для начала работы создайте экземпляр класса, указав имя канала и функцию обратного вызова (callback) для обработки входящих сообщений.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { BroadcastMessage } from '@dxtmisha/functional-basic'

// 1. Инициализация канала
const messenger = new BroadcastMessage('my-feature-channel', (event) => {
  console.log('Получено сообщение:', event.data)
})

// 2. Отправка сообщения в другие вкладки
messenger.post({ action: 'update', id: 123 })
`})}),`
`,c.jsx(n.p,{children:`Библиотека автоматически добавляет уникальный префикс к имени канала для изоляции сообщений разных сессий приложения.`}),`
`,c.jsx(n.h2,{id:`обработка-сообщений`,children:`Обработка сообщений`}),`
`,c.jsx(n.p,{children:`Вы можете установить или обновить обработчики сообщений после инициализации с помощью следующих методов:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCallback(callback)`}),` — устанавливает основной обработчик входящих сообщений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCallbackError(callback)`}),` — устанавливает обработчик ошибок сообщений (например, при проблемах с десериализацией).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`messenger.setCallback((event) => {
  if (event.data.type === 'REFRESH') {
    window.location.reload()
  }
})
`})}),`
`,c.jsx(n.h2,{id:`дополнительные-возможности`,children:`Дополнительные возможности`}),`
`,c.jsxs(n.p,{children:[`Если вам нужен прямой доступ к нативному инстансу `,c.jsx(n.code,{children:`BroadcastChannel`}),`, используйте метод `,c.jsx(n.code,{children:`getChannel()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const nativeChannel = messenger.getChannel()

if (nativeChannel) {
  console.log('Имя нативного канала:', nativeChannel.name)
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};