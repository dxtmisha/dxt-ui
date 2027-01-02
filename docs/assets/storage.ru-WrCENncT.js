import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/3. Figma/4. Работа с хранилищем`}),`
`,c.jsx(t.h1,{id:`работа-с-хранилищем`,children:`Работа с хранилищем`}),`
`,c.jsx(t.p,{children:`Figma предоставляет два основных механизма сохранения данных: локальное хранилище пользователя и общее хранилище документа. Библиотека предлагает типизированные обертки для обоих методов, обеспечивая удобный доступ и синхронизацию.`}),`
`,c.jsx(t.h2,{id:`бэкенд-backend--plugincodets`,children:`Бэкенд (Backend / plugin/code.ts)`}),`
`,c.jsx(t.p,{children:`На стороне кода плагина необходимо инициализировать слушатели сообщений для синхронизации данных с интерфейсом.`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setupStorage, setupClientStorage } from '@dxtmisha/figma-code'

// Активация слушателей для обоих типов хранилищ
setupStorage()
setupClientStorage()
`})}),`
`,c.jsx(t.h3,{id:`использование-напрямую`,children:`Использование напрямую`}),`
`,c.jsx(t.p,{children:`Вы можете работать с данными хранилища прямо в коде бэкенда:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaStorage, FigmaClientStorage } from '@dxtmisha/figma-code'

// Общее хранилище документа
const storage = FigmaStorage.getInstance<string>('project-theme')
storage.set('dark')

// Личное хранилище пользователя
const client = FigmaClientStorage.getInstance<boolean>('show-onboarding')
await client.set(true)
`})}),`
`,c.jsx(t.h2,{id:`интерфейс-ui--iframe`,children:`Интерфейс (UI / Iframe)`}),`
`,c.jsx(t.p,{children:`В интерфейсе плагина данные доступны через реактивные хуки, которые автоматически синхронизируются с бэкендом.`}),`
`,c.jsx(t.h3,{id:`реактивное-использование-vue`,children:`Реактивное использование (Vue)`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useFigmaStorage, useFigmaClientStorage } from '@dxtmisha/figma-ref'

// Синхронизация с документом
const { item: theme } = useFigmaStorage('project-theme', 'light')

// Синхронизация с личными настройками пользователя
const { item: isSeen } = useFigmaClientStorage('show-onboarding', false)

// При изменении .value данные автоматически улетают в Figma
theme.value = 'dark'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};