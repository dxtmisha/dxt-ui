import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbInstance - Жизненный цикл экземпляра БД`}),`
`,c.jsx(t.h1,{id:`класс-cmsdbinstance`,children:`Класс CmsDbInstance`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsDbInstance`}),` управляет лениво создаваемым экземпляром базы данных Drizzle PostgreSQL для CMS и полным жизненным циклом подключения в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он создаёт базовый клиент `,c.jsx(t.code,{children:`postgres`}),` через `,c.jsx(t.code,{children:`CmsDbQuery.create()`}),` при первом обращении, кэширует экземпляр для последующих запросов и безопасно закрывает соединения при смене строки подключения или вызове `,c.jsx(t.code,{children:`close()`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивая инициализация`}),` — откладывает открытие подключения к PostgreSQL до первого вызова `,c.jsx(t.code,{children:`get()`}),`, избегая лишних соединений на этапе импорта модулей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Отложенная конфигурация`}),` — принимает необязательную строку подключения `,c.jsx(t.code,{children:`connectionString`}),` в конструкторе или позже через цепочечный метод `,c.jsx(t.code,{children:`setConnectionString()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасное переподключение при смене URI`}),` — изменение `,c.jsx(t.code,{children:`connectionString`}),` отсоединяет и закрывает предыдущий клиент в фоне (без необработанных отклонений промисов) и создаёт новый экземпляр при следующем `,c.jsx(t.code,{children:`get()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Барьер конкурентного закрытия`}),` — отслеживает незавершённые операции закрытия через внутренний промис-барьер, чтобы параллельные или последовательные вызовы `,c.jsx(t.code,{children:`close()`}),` дожидались корректного завершения всех отсоединённых клиентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная маршрутизация ошибок без утечки учётных данных`}),` — сообщает об отсутствующей/пустой строке подключения и ошибках закрытия клиента через `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` (`,c.jsx(t.code,{children:`group: 'cms-db'`}),`, `,c.jsx(t.code,{children:`code: 'connection'`}),`), не передавая секреты из URI в полезную нагрузку ошибок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоляция экземпляров`}),` — хранит состояние строго внутри каждого экземпляра, что удобно для тестов и работы с несколькими базами данных.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.h4,{id:`new-cmsdbinstance`,children:c.jsx(t.code,{children:`new CmsDbInstance`})}),`
`,c.jsxs(t.p,{children:[`Создаёт новый менеджер экземпляра базы данных CMS без открытия сетевого соединения до первого вызова `,c.jsx(t.code,{children:`get()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`connectionString?: string`}),` — необязательная строка подключения (URI) к PostgreSQL.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsDbInstance`}),` — новый менеджер экземпляра базы данных.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbInstance } from '@dxtmisha/cms-api'

const dbInstance = new CmsDbInstance('postgres://user:password@localhost:5432/cms')
`})}),`
`,c.jsx(t.h3,{id:`состояние-и-доступ`,children:`Состояние и доступ`}),`
`,c.jsx(t.h4,{id:`has`,children:c.jsx(t.code,{children:`has`})}),`
`,c.jsx(t.p,{children:`Проверяет, был ли уже создан и закэширован управляемый экземпляр базы данных Drizzle.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если экземпляр инициализирован и находится в кэше, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (!dbInstance.has()) {
  console.log('Подключение к базе данных ещё не открыто')
}
`})}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsxs(t.p,{children:[`Возвращает кэшированный экземпляр базы данных Drizzle для CMS, лениво создавая его через `,c.jsx(t.code,{children:`CmsDbQuery.create(connectionString)`}),` при первом обращении. Выбрасывает `,c.jsx(t.code,{children:`ErrorCenterError`}),` (`,c.jsx(t.code,{children:`group: 'cms-db'`}),`, `,c.jsx(t.code,{children:`code: 'connection'`}),`), если `,c.jsx(t.code,{children:`connectionString`}),` отсутствует или состоит из пробелов (`,c.jsx(t.code,{children:`!isFilled(connectionString)`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsDb`}),` — типизированный экземпляр базы данных Drizzle PostgreSQL.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbInstance } from '@dxtmisha/cms-api'

const dbInstance = new CmsDbInstance(process.env.DATABASE_URL)
const database = dbInstance.get()
`})}),`
`,c.jsx(t.h3,{id:`конфигурация-и-жизненный-цикл`,children:`Конфигурация и жизненный цикл`}),`
`,c.jsx(t.h4,{id:`setconnectionstring`,children:c.jsx(t.code,{children:`setConnectionString`})}),`
`,c.jsx(t.p,{children:`Обновляет строку подключения PostgreSQL. Если переданный URI отличается от текущего, отсоединяет и закрывает активный кэшированный экземпляр в фоне без необработанных отклонений промисов. Повторная передача того же самого URI сохраняет существующий кэшированный экземпляр.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`connectionString?: string`}),` — новая строка подключения PostgreSQL или `,c.jsx(t.code,{children:`undefined`}),` для сброса конфигурации.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — текущий экземпляр `,c.jsx(t.code,{children:`CmsDbInstance`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const dbInstance = new CmsDbInstance()
  .setConnectionString('postgres://user:password@localhost:5432/cms')

const database = dbInstance.get()
`})}),`
`,c.jsx(t.h4,{id:`close`,children:c.jsx(t.code,{children:`close`})}),`
`,c.jsxs(t.p,{children:[`Закрывает базовый клиент PostgreSQL (`,c.jsx(t.code,{children:`$client.end()`}),`) для текущего кэшированного экземпляра и дожидается завершения всех активных фоновых закрытий, запущенных ранее (например, через `,c.jsx(t.code,{children:`setConnectionString()`}),` или параллельные вызовы `,c.jsx(t.code,{children:`close()`}),`). Ошибки закрытия клиента маршрутизируются через `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` с `,c.jsx(t.code,{children:`group: 'cms-db'`}),`, `,c.jsx(t.code,{children:`code: 'connection'`}),` и исходным `,c.jsx(t.code,{children:`Error.cause`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<void>`}),` — промис, завершающийся после закрытия активного и всех ранее отсоединённых клиентских соединений.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await dbInstance.close()
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsdb`,children:`CmsDb`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`PostgresJsDatabase<typeof cmsSchema> & { $client?: Sql }`}),` — типизированный экземпляр базы данных Drizzle PostgreSQL со схемой `,c.jsx(t.code,{children:`cmsSchema`}),`, опционально предоставляющий доступ к базовому клиенту `,c.jsx(t.code,{children:`postgres.js`}),` для корректного завершения работы через `,c.jsx(t.code,{children:`$client.end()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`жизненный-цикл-подключения-и-конкурентность`,children:`Жизненный цикл подключения и конкурентность`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`CmsDbInstance`}),` гарантирует детерминированное закрытие соединений при быстрых переконфигурациях и конкурентном завершении работы:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Немедленное отсоединение`}),`: `,c.jsx(t.code,{children:`close()`}),` синхронно сбрасывает `,c.jsx(t.code,{children:`this.instance = undefined`}),` до ожидания `,c.jsx(t.code,{children:`$client.end()`}),`, благодаря чему параллельные вызовы `,c.jsx(t.code,{children:`close()`}),` не вызывают `,c.jsx(t.code,{children:`end()`}),` повторно на одном и том же клиенте.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Параллельное закрытие и барьер ожидания`}),`: если предыдущий клиент ещё закрывается в фоне после `,c.jsx(t.code,{children:`setConnectionString()`}),`, новый вызов `,c.jsx(t.code,{children:`close()`}),` немедленно запускает закрытие нового клиента параллельно и удерживает внутренний барьер до завершения закрытия всех клиентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Восстановление после ошибки`}),`: если `,c.jsx(t.code,{children:`CmsDbQuery.create()`}),` выбрасывает исключение во время `,c.jsx(t.code,{children:`get()`}),`, сломанное состояние не кэшируется, позволяя сразу восстановиться после установки корректного URI.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};