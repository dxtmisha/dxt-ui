import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/3. Figma/3. Работа с выделением`}),`
`,c.jsx(n.h1,{id:`работа-с-выделением`,children:`Работа с выделением`}),`
`,c.jsx(n.p,{children:`Система выделения обеспечивает связь между холстом Figma и интерфейсом плагина. Она позволяет приложению реагировать на действия пользователя в редакторе и управлять фокусом программно.`}),`
`,c.jsx(n.h2,{id:`бэкенд-backend--plugincodets`,children:`Бэкенд (Backend / plugin/code.ts)`}),`
`,c.jsx(n.p,{children:`На стороне кода плагина необходимо инициализировать механизмы синхронизации и, при необходимости, использовать функции для программного фокуса.`}),`
`,c.jsx(n.h4,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:`Вызовите одну из функций в зависимости от требуемого уровня контроля:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`setupFrameSelection()`})}),` — Рекомендуется. Настраивает двустороннюю связь (отслеживание + программное выделение из UI).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`makeFigmaFrameSelection()`})}),` — Настраивает только отслеживание изменений на холсте Figma (Backend -> UI).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setupFrameSelection } from '@dxtmisha/figma-code'

// Вызывается один раз при старте плагина
setupFrameSelection()
`})}),`
`,c.jsx(n.h4,{id:`программное-управление`,children:`Программное управление`}),`
`,c.jsx(n.p,{children:`Если нужно выделить объект и сфокусировать на нем камеру прямо из кода бэкенда:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toFrameSelection } from '@dxtmisha/figma-code'

await toFrameSelection('12:34')
`})}),`
`,c.jsx(n.h2,{id:`интерфейс-ui--iframe`,children:`Интерфейс (UI / Iframe)`}),`
`,c.jsx(n.p,{children:`Инструменты для получения данных о текущем выделении и подачи команд на его изменение из интерфейса плагина.`}),`
`,c.jsx(n.h4,{id:`реактивное-использование-vue`,children:`Реактивное использование (Vue)`}),`
`,c.jsxs(n.p,{children:[`Самый удобный способ работы через композитор `,c.jsx(n.code,{children:`useFigmaFrameSelection`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useFigmaFrameSelection } from '@dxtmisha/figma-ref'

const { 
  selection,    // Список выделенных фреймов (ComputedRef)
  setSelection, // Метод для смены выделения: setSelection(id)
  loading       // Состояние загрузки
} = useFigmaFrameSelection()
`})}),`
`,c.jsx(n.h4,{id:`прямое-управление-javascript`,children:`Прямое управление (JavaScript)`}),`
`,c.jsx(n.p,{children:`Если вы не используете Vue, можно отправить команду или вручную подписаться на изменения:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { sendFrameSelection, fetchFrameSelection } from '@dxtmisha/figma'

// Сменить выделение
sendFrameSelection('12:34')

// Подписаться на изменения вручную
fetchFrameSelection((selection) => {
  console.log('Текущее выделение:', selection)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};