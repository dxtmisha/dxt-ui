import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/figma-code/Functions/setupFrameSelection - Настройка двустороннего выделения`}),`
`,c.jsx(r.h1,{id:`setupframeselection`,children:c.jsx(r.code,{children:`setupFrameSelection`})}),`
`,c.jsx(r.p,{children:`Настраивает двустороннее управление выделением фреймов между бэкендом Figma и интерфейсом плагина. Эта одна функция отвечает как за автоматическое отслеживание текущего выделения пользователя, так и за программное выделение объектов из интерфейса.`}),`
`,c.jsxs(r.ol,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.strong,{children:`Отслеживание выделения`}),` — Автоматически вызывает `,c.jsx(r.code,{children:`makeFigmaFrameSelection()`}),`, которая начинает наблюдать за изменениями выделения в Figma и отправляет подробные данные (имена, ID, скриншоты) в UI.`]}),`
`,c.jsxs(r.li,{children:[c.jsx(r.strong,{children:`Дистанционное управление`}),` — Регистрирует слушатель сообщения `,c.jsx(r.code,{children:`UI_FIGMA_FRAME_SET_SELECTION`}),`. Когда UI отправляет это сообщение с ID объекта, бэкенд находит его, выделяет и фокусирует камеру на нем.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Возвращает:`}),`
`,c.jsx(r.code,{children:`void`})]}),`
`,c.jsx(r.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { setupFrameSelection } from '@dxtmisha/figma-code'

// Вызовите это при инициализации бэкенда плагина
setupFrameSelection()
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};