import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Composables/useCmsDb - Общий экземпляр БД`}),`
`,c.jsx(t.h1,{id:`usecmsdb`,children:c.jsx(t.code,{children:`useCmsDb`})}),`
`,c.jsxs(t.p,{children:[`Композабл, предоставляющий методы управления подключением и жизненным циклом базы данных поверх лениво инициализируемого общего синглтона `,c.jsx(t.code,{children:`CmsDbInstance`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Все вызовы `,c.jsx(t.code,{children:`useCmsDb()`}),` в рамках одного процесса Node.js возвращают обработчики, привязанные к одному и тому же экземпляру `,c.jsx(t.code,{children:`CmsDbInstance`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Общий синглтон`}),` — лениво создаёт единый `,c.jsx(t.code,{children:`CmsDbInstance`}),` при первом вызове и разделяет его между всеми обработчиками БД CMS (включая значение по умолчанию `,c.jsx(t.code,{children:`databaseInstance`}),` в `,c.jsx(t.code,{children:`CmsDbAbstract`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивое подключение`}),` — не открывает соединение с PostgreSQL до первого вызова `,c.jsx(t.code,{children:`getCmsDb()`}),` или `,c.jsx(t.code,{children:`cmsDbInstance.get()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единые хелперы жизненного цикла`}),` — предоставляет прямые функции для установки строки подключения (`,c.jsx(t.code,{children:`setCmsDbConnectionString`}),`), получения экземпляра Drizzle (`,c.jsx(t.code,{children:`getCmsDb`}),`) и корректного закрытия клиента (`,c.jsx(t.code,{children:`closeCmsDb`}),`).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Возвращает (`,c.jsx(t.code,{children:`UseCmsDbReturn`}),`):`]})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cmsDbInstance: CmsDbInstance`}),` — управляемый общий экземпляр класса `,c.jsx(t.code,{children:`CmsDbInstance`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCmsDb: () => CmsDb`}),` — возвращает управляемый экземпляр базы данных Drizzle PostgreSQL, лениво создавая его при необходимости.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setCmsDbConnectionString: (connectionString?: string) => void`}),` — обновляет строку подключения PostgreSQL в общем `,c.jsx(t.code,{children:`CmsDbInstance`}),`, закрывая предыдущий активный клиент в фоне при изменении URI.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`closeCmsDb: () => Promise<void>`}),` — корректно закрывает базовое клиентское соединение PostgreSQL и дожидается завершения активных фоновых закрытий.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useCmsDb } from '@dxtmisha/cms-api'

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
`,c.jsx(t.h2,{id:`архитектура`,children:`Архитектура`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`useCmsDb`}),` хранит ссылку на единственный `,c.jsx(t.code,{children:`CmsDbInstance`}),` на уровне модуля, создавая его при первом обращении. Базовые классы, такие как `,c.jsx(t.code,{children:`CmsDbAbstract`}),`, используют `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),` как значение по умолчанию для параметра `,c.jsx(t.code,{children:`databaseInstance`}),`, сохраняя при этом возможность явно передавать изолированные экземпляры `,c.jsx(t.code,{children:`new CmsDbInstance(...)`}),` в коде и тестах.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};