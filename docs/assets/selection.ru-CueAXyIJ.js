import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/3. Figma/3. Работа с выделением`}),`
`,c.jsx(t.h1,{id:`работа-с-выделением`,children:`Работа с выделением`}),`
`,c.jsx(t.p,{children:`Система выделения обеспечивает связь между холстом Figma и интерфейсом плагина. Она позволяет приложению реагировать на действия пользователя в редакторе и управлять фокусом программно.`}),`
`,c.jsx(t.h2,{id:`бэкенд-backend--plugincodets`,children:`Бэкенд (Backend / plugin/code.ts)`}),`
`,c.jsx(t.p,{children:`На стороне кода плагина необходимо инициализировать механизмы синхронизации и, при необходимости, использовать функции для программного фокуса.`}),`
`,c.jsx(t.h4,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:`Вызовите одну из функций в зависимости от требуемого уровня контроля:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`setupFrameSelection()`})}),` — Рекомендуется. Настраивает двустороннюю связь (отслеживание + программное выделение из UI).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`makeFigmaFrameSelection()`})}),` — Настраивает только отслеживание изменений на холсте Figma (Backend -> UI).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setupFrameSelection } from '@dxtmisha/figma-code'

// Вызывается один раз при старте плагина
setupFrameSelection()
`})}),`
`,c.jsx(t.h4,{id:`программное-управление`,children:`Программное управление`}),`
`,c.jsx(t.p,{children:`Если нужно выделить объект и сфокусировать на нем камеру прямо из кода бэкенда:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toFrameSelection } from '@dxtmisha/figma-code'

await toFrameSelection('12:34')
`})}),`
`,c.jsx(t.h2,{id:`интерфейс-ui--iframe`,children:`Интерфейс (UI / Iframe)`}),`
`,c.jsx(t.p,{children:`Инструменты для получения данных о текущем выделении и подачи команд на его изменение из интерфейса плагина.`}),`
`,c.jsx(t.h4,{id:`реактивное-использование-vue`,children:`Реактивное использование (Vue)`}),`
`,c.jsxs(t.p,{children:[`Самый удобный способ работы через композитор `,c.jsx(t.code,{children:`useFigmaFrameSelection`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useFigmaFrameSelection } from '@dxtmisha/figma-ref'

const { 
  selection,    // Список выделенных фреймов (ComputedRef)
  setSelection, // Метод для смены выделения: setSelection(id)
  loading       // Состояние загрузки
} = useFigmaFrameSelection()
`})}),`
`,c.jsx(t.h4,{id:`прямое-управление-javascript`,children:`Прямое управление (JavaScript)`}),`
`,c.jsx(t.p,{children:`Если вы не используете Vue, можно отправить команду или вручную подписаться на изменения:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { sendFrameSelection, fetchFrameSelection } from '@dxtmisha/figma'

// Сменить выделение
sendFrameSelection('12:34')

// Подписаться на изменения вручную
fetchFrameSelection((selection) => {
  console.log('Текущее выделение:', selection)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};