import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/figma-code/Classes/FigmaPluginMessenger - Мессенджер плагина (Backend)`}),`
`,c.jsxs(n.h1,{id:`класс-figmapluginmessenger`,children:[`Класс `,c.jsx(n.code,{children:`FigmaPluginMessenger`})]}),`
`,c.jsxs(n.p,{children:[`Специализированный мессенджер для фоновой части (backend) плагина Figma. Он расширяет `,c.jsx(n.code,{children:`FigmaPostAbstract`}),`, обеспечивая надежный уровень связи между основной логикой плагина (сторона кода) и его пользовательским интерфейсом (UI).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Архитектура Синглтон`}),` — Используйте `,c.jsx(n.code,{children:`getInstance()`}),`, чтобы гарантировать, что все части плагина используют один и тот же центр связи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Упрощенный API`}),` — Оборачивает стандартные методы `,c.jsx(n.code,{children:`figma.ui.postMessage`}),` и `,c.jsx(n.code,{children:`figma.ui.onmessage`}),` в более удобный интерфейс.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Типобезопасность`}),` — Поддерживает генерики для сообщений, обеспечивая согласованность данных.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Доступ к единственному экземпляру осуществляется через статический метод `,c.jsx(n.code,{children:`getInstance()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaPluginMessenger } from '@dxtmisha/figma-code'

const messenger = FigmaPluginMessenger.getInstance()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`связь`,children:`Связь`}),`
`,c.jsx(n.p,{children:`Методы для отправки и получения сообщений.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`post<Message>(type: string, message?: Message): void`}),` — Отправляет сообщение определенного типа в UI Figma.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Сбрасывает текущий экземпляр синглтона.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(type: string, callback: (data: any) => void): this`}),` — (Наследуется) Регистрирует слушателя для сообщений из UI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(type: string): this`}),` — (Наследуется) Удаляет слушателя.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};