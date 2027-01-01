import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/3. Figma/4. Работа с хранилищем`}),`
`,c.jsx(r.h1,{id:`работа-с-хранилищем`,children:`Работа с хранилищем`}),`
`,c.jsx(r.p,{children:`Figma предоставляет два основных механизма сохранения данных: локальное хранилище пользователя и общее хранилище документа. Библиотека предлагает типизированные обертки для обоих методов, обеспечивая удобный доступ и синхронизацию.`}),`
`,c.jsx(r.h2,{id:`бэкенд-backend--plugincodets`,children:`Бэкенд (Backend / plugin/code.ts)`}),`
`,c.jsx(r.p,{children:`На стороне кода плагина необходимо инициализировать слушатели сообщений для синхронизации данных с интерфейсом.`}),`
`,c.jsx(r.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { setupStorage, setupClientStorage } from '@dxtmisha/figma-code'

// Активация слушателей для обоих типов хранилищ
setupStorage()
setupClientStorage()
`})}),`
`,c.jsx(r.h3,{id:`использование-напрямую`,children:`Использование напрямую`}),`
`,c.jsx(r.p,{children:`Вы можете работать с данными хранилища прямо в коде бэкенда:`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { FigmaStorage, FigmaClientStorage } from '@dxtmisha/figma-code'

// Общее хранилище документа
const storage = FigmaStorage.getInstance<string>('project-theme')
storage.set('dark')

// Личное хранилище пользователя
const client = FigmaClientStorage.getInstance<boolean>('show-onboarding')
await client.set(true)
`})}),`
`,c.jsx(r.h2,{id:`интерфейс-ui--iframe`,children:`Интерфейс (UI / Iframe)`}),`
`,c.jsx(r.p,{children:`В интерфейсе плагина данные доступны через реактивные хуки, которые автоматически синхронизируются с бэкендом.`}),`
`,c.jsx(r.h3,{id:`реактивное-использование-vue`,children:`Реактивное использование (Vue)`}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { useFigmaStorage, useFigmaClientStorage } from '@dxtmisha/figma-ref'

// Синхронизация с документом
const { item: theme } = useFigmaStorage('project-theme', 'light')

// Синхронизация с личными настройками пользователя
const { item: isSeen } = useFigmaClientStorage('show-onboarding', false)

// При изменении .value данные автоматически улетают в Figma
theme.value = 'dark'
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};