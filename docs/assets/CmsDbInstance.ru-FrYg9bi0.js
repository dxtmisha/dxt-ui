import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbInstance - Жизненный цикл экземпляра БД`}),`
`,c.jsx(n.h1,{id:`класс-cmsdbinstance`,children:`Класс CmsDbInstance`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsDbInstance`}),` управляет лениво создаваемым экземпляром базы данных Drizzle PostgreSQL для CMS и полным жизненным циклом подключения в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он создаёт базовый клиент `,c.jsx(n.code,{children:`postgres`}),` через `,c.jsx(n.code,{children:`CmsDbQuery.create()`}),` при первом обращении, кэширует экземпляр для последующих запросов и безопасно закрывает соединения при смене строки подключения или вызове `,c.jsx(n.code,{children:`close()`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивая инициализация`}),` — откладывает открытие подключения к PostgreSQL до первого вызова `,c.jsx(n.code,{children:`get()`}),`, избегая лишних соединений на этапе импорта модулей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отложенная конфигурация`}),` — принимает необязательную строку подключения `,c.jsx(n.code,{children:`connectionString`}),` в конструкторе или позже через цепочечный метод `,c.jsx(n.code,{children:`setConnectionString()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное переподключение при смене URI`}),` — изменение `,c.jsx(n.code,{children:`connectionString`}),` отсоединяет и закрывает предыдущий клиент в фоне (без необработанных отклонений промисов) и создаёт новый экземпляр при следующем `,c.jsx(n.code,{children:`get()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Барьер конкурентного закрытия`}),` — отслеживает незавершённые операции закрытия через внутренний промис-барьер, чтобы параллельные или последовательные вызовы `,c.jsx(n.code,{children:`close()`}),` дожидались корректного завершения всех отсоединённых клиентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная маршрутизация ошибок без утечки учётных данных`}),` — сообщает об отсутствующей/пустой строке подключения и ошибках закрытия клиента через `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` (`,c.jsx(n.code,{children:`group: 'cms-db'`}),`, `,c.jsx(n.code,{children:`code: 'connection'`}),`), не передавая секреты из URI в полезную нагрузку ошибок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоляция экземпляров`}),` — хранит состояние строго внутри каждого экземпляра, что удобно для тестов и работы с несколькими базами данных.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.h4,{id:`new-cmsdbinstance`,children:c.jsx(n.code,{children:`new CmsDbInstance`})}),`
`,c.jsxs(n.p,{children:[`Создаёт новый менеджер экземпляра базы данных CMS без открытия сетевого соединения до первого вызова `,c.jsx(n.code,{children:`get()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`connectionString?: string`}),` — необязательная строка подключения (URI) к PostgreSQL.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsDbInstance`}),` — новый менеджер экземпляра базы данных.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbInstance } from '@dxtmisha/cms-api'

const dbInstance = new CmsDbInstance('postgres://user:password@localhost:5432/cms')
`})}),`
`,c.jsx(n.h3,{id:`состояние-и-доступ`,children:`Состояние и доступ`}),`
`,c.jsx(n.h4,{id:`has`,children:c.jsx(n.code,{children:`has`})}),`
`,c.jsx(n.p,{children:`Проверяет, был ли уже создан и закэширован управляемый экземпляр базы данных Drizzle.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если экземпляр инициализирован и находится в кэше, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (!dbInstance.has()) {
  console.log('Подключение к базе данных ещё не открыто')
}
`})}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Возвращает кэшированный экземпляр базы данных Drizzle для CMS, лениво создавая его через `,c.jsx(n.code,{children:`CmsDbQuery.create(connectionString)`}),` при первом обращении. Выбрасывает `,c.jsx(n.code,{children:`ErrorCenterError`}),` (`,c.jsx(n.code,{children:`group: 'cms-db'`}),`, `,c.jsx(n.code,{children:`code: 'connection'`}),`), если `,c.jsx(n.code,{children:`connectionString`}),` отсутствует или состоит из пробелов (`,c.jsx(n.code,{children:`!isFilled(connectionString)`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsDb`}),` — типизированный экземпляр базы данных Drizzle PostgreSQL.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbInstance } from '@dxtmisha/cms-api'

const dbInstance = new CmsDbInstance(process.env.DATABASE_URL)
const database = dbInstance.get()
`})}),`
`,c.jsx(n.h3,{id:`конфигурация-и-жизненный-цикл`,children:`Конфигурация и жизненный цикл`}),`
`,c.jsx(n.h4,{id:`setconnectionstring`,children:c.jsx(n.code,{children:`setConnectionString`})}),`
`,c.jsx(n.p,{children:`Обновляет строку подключения PostgreSQL. Если переданный URI отличается от текущего, отсоединяет и закрывает активный кэшированный экземпляр в фоне без необработанных отклонений промисов. Повторная передача того же самого URI сохраняет существующий кэшированный экземпляр.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`connectionString?: string`}),` — новая строка подключения PostgreSQL или `,c.jsx(n.code,{children:`undefined`}),` для сброса конфигурации.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — текущий экземпляр `,c.jsx(n.code,{children:`CmsDbInstance`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const dbInstance = new CmsDbInstance()
  .setConnectionString('postgres://user:password@localhost:5432/cms')

const database = dbInstance.get()
`})}),`
`,c.jsx(n.h4,{id:`close`,children:c.jsx(n.code,{children:`close`})}),`
`,c.jsxs(n.p,{children:[`Закрывает базовый клиент PostgreSQL (`,c.jsx(n.code,{children:`$client.end()`}),`) для текущего кэшированного экземпляра и дожидается завершения всех активных фоновых закрытий, запущенных ранее (например, через `,c.jsx(n.code,{children:`setConnectionString()`}),` или параллельные вызовы `,c.jsx(n.code,{children:`close()`}),`). Ошибки закрытия клиента маршрутизируются через `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` с `,c.jsx(n.code,{children:`group: 'cms-db'`}),`, `,c.jsx(n.code,{children:`code: 'connection'`}),` и исходным `,c.jsx(n.code,{children:`Error.cause`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),` — промис, завершающийся после закрытия активного и всех ранее отсоединённых клиентских соединений.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await dbInstance.close()
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsdb`,children:`CmsDb`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`PostgresJsDatabase<typeof cmsSchema> & { $client?: Sql }`}),` — типизированный экземпляр базы данных Drizzle PostgreSQL со схемой `,c.jsx(n.code,{children:`cmsSchema`}),`, опционально предоставляющий доступ к базовому клиенту `,c.jsx(n.code,{children:`postgres.js`}),` для корректного завершения работы через `,c.jsx(n.code,{children:`$client.end()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`жизненный-цикл-подключения-и-конкурентность`,children:`Жизненный цикл подключения и конкурентность`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`CmsDbInstance`}),` гарантирует детерминированное закрытие соединений при быстрых переконфигурациях и конкурентном завершении работы:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Немедленное отсоединение`}),`: `,c.jsx(n.code,{children:`close()`}),` синхронно сбрасывает `,c.jsx(n.code,{children:`this.instance = undefined`}),` до ожидания `,c.jsx(n.code,{children:`$client.end()`}),`, благодаря чему параллельные вызовы `,c.jsx(n.code,{children:`close()`}),` не вызывают `,c.jsx(n.code,{children:`end()`}),` повторно на одном и том же клиенте.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Параллельное закрытие и барьер ожидания`}),`: если предыдущий клиент ещё закрывается в фоне после `,c.jsx(n.code,{children:`setConnectionString()`}),`, новый вызов `,c.jsx(n.code,{children:`close()`}),` немедленно запускает закрытие нового клиента параллельно и удерживает внутренний барьер до завершения закрытия всех клиентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Восстановление после ошибки`}),`: если `,c.jsx(n.code,{children:`CmsDbQuery.create()`}),` выбрасывает исключение во время `,c.jsx(n.code,{children:`get()`}),`, сломанное состояние не кэшируется, позволяя сразу восстановиться после установки корректного URI.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};