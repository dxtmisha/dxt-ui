import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/3. Figma/1. Система мессенджеров`}),`
`,c.jsx(t.h1,{id:`работа-с-сообщениями-messenger`,children:`Работа с сообщениями (Messenger)`}),`
`,c.jsxs(t.p,{children:[`Механизм сообщений — центральное звено архитектуры Figma-плагинов. Поскольку «сторона кода» (Sandbox) и «сторона интерфейса» (UI) работают в изолированных средах, любое взаимодействие между ними требует использования системы `,c.jsx(t.code,{children:`postMessage`}),`.`]}),`
`,c.jsx(t.p,{children:`Библиотека упрощает этот процесс, предоставляя стандартизированные мессенджеры и автоматическую маршрутизацию.`}),`
`,c.jsx(t.h2,{id:`инициализация-и-безопасность`,children:`Инициализация и безопасность`}),`
`,c.jsxs(t.p,{children:[`Плагины Figma работают в среде, где одновременно могут быть активны несколько плагинов. Чтобы предотвратить конфликты сообщений и гарантировать, что ваш UI обрабатывает данные только от вашего конкретного плагина, библиотека использует систему `,c.jsx(t.code,{children:`FigmaPostCode`}),`.`]}),`
`,c.jsxs(t.p,{children:[`Обе стороны (`,c.jsx(t.strong,{children:`Бэкенд`}),` и `,c.jsx(t.strong,{children:`Интерфейс`}),`) должны быть инициализированы одним и тем же уникальным идентификатором (обычно это `,c.jsx(t.code,{children:`id`}),` из вашего `,c.jsx(t.code,{children:`manifest.json`}),`) перед использованием мессенджеров.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaPostCode } from '@dxtmisha/figma'
import manifest from '../manifest.json'

// Необходимо вызвать на обеих сторонах (Code и UI)
FigmaPostCode.set(manifest.id)
`})}),`
`,c.jsx(t.h2,{id:`бэкенд-backend--plugincodets`,children:`Бэкенд (Backend / plugin/code.ts)`}),`
`,c.jsxs(t.p,{children:[`На стороне кода используется класс `,c.jsx(t.code,{children:`FigmaPluginMessenger`}),` для подписки на события и отправки данных в UI.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaPostCode } from '@dxtmisha/figma'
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
`,c.jsx(t.h2,{id:`интерфейс-ui--iframe`,children:`Интерфейс (UI / Iframe)`}),`
`,c.jsxs(t.p,{children:[`В интерфейсе используется зеркальный класс `,c.jsx(t.code,{children:`FigmaUiMessenger`}),` для взаимодействия с бэкендом.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaPostCode } from '@dxtmisha/figma'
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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};