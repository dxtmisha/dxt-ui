import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/figma/Classes/FigmaUiMessenger - Мессенджер UI`}),`
`,c.jsx(t.h1,{id:`класс-figmauimessenger`,children:`Класс FigmaUiMessenger`}),`
`,c.jsxs(t.p,{children:[`Мессенджер для стороны UI Figma (frontend). Обрабатывает отправку сообщений в плагин Figma и прослушивание сообщений из плагина, используя API браузера `,c.jsx(t.code,{children:`postMessage`}),`.`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Наследует `,c.jsx(t.code,{children:`FigmaPostAbstract`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaUiMessenger } from '@dxtmisha/figma'

const messenger = new FigmaUiMessenger()
  .make()
  .add('plugin-update', (data) => console.log('Плагин:', data))
`})}),`
`,c.jsx(t.h2,{id:`статические-методы`,children:`Статические методы`}),`
`,c.jsx(t.h3,{id:`getinstance`,children:c.jsx(t.code,{children:`getInstance`})}),`
`,c.jsxs(t.p,{children:[`Возвращает одиночный экземпляр (singleton) `,c.jsx(t.code,{children:`FigmaUiMessenger`}),` и автоматически инициализирует его слушатель сообщений (`,c.jsx(t.code,{children:`make()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`FigmaUiMessenger`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const messenger = FigmaUiMessenger.getInstance()
`})}),`
`,c.jsx(t.h3,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Сбрасывает текущий одиночный экземпляр (singleton) `,c.jsx(t.code,{children:`FigmaUiMessenger`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`FigmaUiMessenger.reset()
`})}),`
`,c.jsx(t.h2,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(t.h3,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует слушатель сообщений, используя событие `,c.jsx(t.code,{children:`message`}),` объекта `,c.jsx(t.code,{children:`window`}),`. Должен быть вызван один раз для начала приема сообщений из плагина (backend).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`messenger.make()
`})}),`
`,c.jsx(t.h3,{id:`add`,children:c.jsx(t.code,{children:`add`})}),`
`,c.jsx(t.p,{children:`Регистрирует слушатель для определенного типа сообщения, поступающего из плагина (backend).`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — Уникальный идентификатор типа сообщения для прослушивания.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: (message: Message) => void`}),` — функция, которую необходимо выполнить при получении соответствующего сообщения из плагина.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`messenger.add('selection-changed', (data) => {
  renderSidebar(data.nodes)
})
`})}),`
`,c.jsx(t.h3,{id:`post`,children:c.jsx(t.code,{children:`post`})}),`
`,c.jsx(t.p,{children:`Отправляет сообщение в плагин Figma.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: string`}),` — Идентификатор сообщения (тип).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`message: Message`}),` — (Опционально) Полезные данные для отправки в плагин.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`messenger.post('create-rectangles', { count: 5, color: '#FF0000' })
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};