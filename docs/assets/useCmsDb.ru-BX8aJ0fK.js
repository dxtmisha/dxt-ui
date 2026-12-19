import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Composables/useCmsDb - Общий экземпляр БД`}),`
`,c.jsx(n.h1,{id:`usecmsdb`,children:c.jsx(n.code,{children:`useCmsDb`})}),`
`,c.jsxs(n.p,{children:[`Композабл, предоставляющий методы управления подключением и жизненным циклом базы данных поверх лениво инициализируемого общего синглтона `,c.jsx(n.code,{children:`CmsDbInstance`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Все вызовы `,c.jsx(n.code,{children:`useCmsDb()`}),` в рамках одного процесса Node.js возвращают обработчики, привязанные к одному и тому же экземпляру `,c.jsx(n.code,{children:`CmsDbInstance`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Общий синглтон`}),` — лениво создаёт единый `,c.jsx(n.code,{children:`CmsDbInstance`}),` при первом вызове и разделяет его между всеми обработчиками БД CMS (включая значение по умолчанию `,c.jsx(n.code,{children:`databaseInstance`}),` в `,c.jsx(n.code,{children:`CmsDbAbstract`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивое подключение`}),` — не открывает соединение с PostgreSQL до первого вызова `,c.jsx(n.code,{children:`getCmsDb()`}),` или `,c.jsx(n.code,{children:`cmsDbInstance.get()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единые хелперы жизненного цикла`}),` — предоставляет прямые функции для установки строки подключения (`,c.jsx(n.code,{children:`setCmsDbConnectionString`}),`), получения экземпляра Drizzle (`,c.jsx(n.code,{children:`getCmsDb`}),`) и корректного закрытия клиента (`,c.jsx(n.code,{children:`closeCmsDb`}),`).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Возвращает (`,c.jsx(n.code,{children:`UseCmsDbReturn`}),`):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cmsDbInstance: CmsDbInstance`}),` — управляемый общий экземпляр класса `,c.jsx(n.code,{children:`CmsDbInstance`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCmsDb: () => CmsDb`}),` — возвращает управляемый экземпляр базы данных Drizzle PostgreSQL, лениво создавая его при необходимости.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setCmsDbConnectionString: (connectionString?: string) => void`}),` — обновляет строку подключения PostgreSQL в общем `,c.jsx(n.code,{children:`CmsDbInstance`}),`, закрывая предыдущий активный клиент в фоне при изменении URI.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`closeCmsDb: () => Promise<void>`}),` — корректно закрывает базовое клиентское соединение PostgreSQL и дожидается завершения активных фоновых закрытий.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useCmsDb } from '@dxtmisha/cms-api'

const {
  cmsDbInstance,
  setCmsDbConnectionString,
  getCmsDb,
  closeCmsDb
} = useCmsDb()

// Настройка строки подключения PostgreSQL при старте сервера
setCmsDbConnectionString(process.env.DATABASE_URL)

// Ленивое получение экземпляра Drizzle БД
const database = getCmsDb()

// Корректное закрытие при завершении процесса
await closeCmsDb()
`})}),`
`,c.jsx(n.h2,{id:`архитектура`,children:`Архитектура`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`useCmsDb`}),` хранит ссылку на единственный `,c.jsx(n.code,{children:`CmsDbInstance`}),` на уровне модуля, создавая его при первом обращении. Базовые классы, такие как `,c.jsx(n.code,{children:`CmsDbAbstract`}),`, используют `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` как значение по умолчанию для параметра `,c.jsx(n.code,{children:`databaseInstance`}),`, сохраняя при этом возможность явно передавать изолированные экземпляры `,c.jsx(n.code,{children:`new CmsDbInstance(...)`}),` в коде и тестах.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};