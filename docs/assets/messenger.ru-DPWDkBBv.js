import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/3. Figma/1. Система мессенджеров`}),`
`,c.jsx(n.h1,{id:`работа-с-сообщениями-messenger`,children:`Работа с сообщениями (Messenger)`}),`
`,c.jsxs(n.p,{children:[`Механизм сообщений — центральное звено архитектуры Figma-плагинов. Поскольку «сторона кода» (Sandbox) и «сторона интерфейса» (UI) работают в изолированных средах, любое взаимодействие между ними требует использования системы `,c.jsx(n.code,{children:`postMessage`}),`.`]}),`
`,c.jsx(n.p,{children:`Библиотека упрощает этот процесс, предоставляя стандартизированные мессенджеры и автоматическую маршрутизацию.`}),`
`,c.jsx(n.h2,{id:`инициализация-и-безопасность`,children:`Инициализация и безопасность`}),`
`,c.jsxs(n.p,{children:[`Плагины Figma работают в среде, где одновременно могут быть активны несколько плагинов. Чтобы предотвратить конфликты сообщений и гарантировать, что ваш UI обрабатывает данные только от вашего конкретного плагина, библиотека использует систему `,c.jsx(n.code,{children:`FigmaPostCode`}),`.`]}),`
`,c.jsxs(n.p,{children:[`Обе стороны (`,c.jsx(n.strong,{children:`Бэкенд`}),` и `,c.jsx(n.strong,{children:`Интерфейс`}),`) должны быть инициализированы одним и тем же уникальным идентификатором (обычно это `,c.jsx(n.code,{children:`id`}),` из вашего `,c.jsx(n.code,{children:`manifest.json`}),`) перед использованием мессенджеров.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaPostCode } from '@dxtmisha/figma'
import manifest from '../manifest.json'

// Необходимо вызвать на обеих сторонах (Code и UI)
FigmaPostCode.set(manifest.id)
`})}),`
`,c.jsx(n.h2,{id:`бэкенд-backend--plugincodets`,children:`Бэкенд (Backend / plugin/code.ts)`}),`
`,c.jsxs(n.p,{children:[`На стороне кода используется класс `,c.jsx(n.code,{children:`FigmaPluginMessenger`}),` для подписки на события и отправки данных в UI.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaPostCode } from '@dxtmisha/figma'
import { FigmaPluginMessenger } from '@dxtmisha/figma-code'
import manifest from '../manifest.json'

// 1. Инициализация идентификации
FigmaPostCode.set(manifest.id)

// 2. Работа с мессенджером
const messenger = FigmaPluginMessenger.getInstance()

messenger.add('my-action', (data) => {
  console.log('Данные получены:', data)
  messenger.post('my-action', { status: 'success' })
})
`})}),`
`,c.jsx(n.h2,{id:`интерфейс-ui--iframe`,children:`Интерфейс (UI / Iframe)`}),`
`,c.jsxs(n.p,{children:[`В интерфейсе используется зеркальный класс `,c.jsx(n.code,{children:`FigmaUiMessenger`}),` для взаимодействия с бэкендом.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaPostCode } from '@dxtmisha/figma'
import { FigmaUiMessenger } from '@dxtmisha/figma'
import manifest from '../manifest.json'

// 1. Инициализация идентификации (тот же ID, что и в бэкенде)
FigmaPostCode.set(manifest.id)

// 2. Работа с мессенджером
const messenger = FigmaUiMessenger.getInstance()

messenger.post('my-action', { payload: 'hello' })

messenger.add('my-action', (result) => {
  console.log('Результат:', result)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};