import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/figma-code/Classes/FigmaPluginMessenger - Мессенджер плагина (Backend)`}),`
`,c.jsxs(t.h1,{id:`класс-figmapluginmessenger`,children:[`Класс `,c.jsx(t.code,{children:`FigmaPluginMessenger`})]}),`
`,c.jsxs(t.p,{children:[`Специализированный мессенджер для фоновой части (backend) плагина Figma. Он расширяет `,c.jsx(t.code,{children:`FigmaPostAbstract`}),`, обеспечивая надежный уровень связи между основной логикой плагина (сторона кода) и его пользовательским интерфейсом (UI).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Архитектура Синглтон`}),` — Используйте `,c.jsx(t.code,{children:`getInstance()`}),`, чтобы гарантировать, что все части плагина используют один и тот же центр связи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Упрощенный API`}),` — Оборачивает стандартные методы `,c.jsx(t.code,{children:`figma.ui.postMessage`}),` и `,c.jsx(t.code,{children:`figma.ui.onmessage`}),` в более удобный интерфейс.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Типобезопасность`}),` — Поддерживает генерики для сообщений, обеспечивая согласованность данных.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Доступ к единственному экземпляру осуществляется через статический метод `,c.jsx(t.code,{children:`getInstance()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaPluginMessenger } from '@dxtmisha/figma-code'

const messenger = FigmaPluginMessenger.getInstance()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`связь`,children:`Связь`}),`
`,c.jsx(t.p,{children:`Методы для отправки и получения сообщений.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`post<Message>(type: string, message?: Message): void`}),` — Отправляет сообщение определенного типа в UI Figma.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Сбрасывает текущий экземпляр синглтона.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(type: string, callback: (data: any) => void): this`}),` — (Наследуется) Регистрирует слушателя для сообщений из UI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(type: string): this`}),` — (Наследуется) Удаляет слушателя.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};