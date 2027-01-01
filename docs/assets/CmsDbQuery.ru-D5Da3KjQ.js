import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbQuery - Выполнение запросов к БД (Static)`}),`
`,c.jsx(t.h1,{id:`класс-cmsdbquery`,children:`Класс CmsDbQuery`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsDbQuery`}),` — это `,c.jsx(t.strong,{children:`основной статический вспомогательный класс`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` для создания экземпляров Drizzle PostgreSQL и выполнения типизированных CRUD- и агрегатных запросов с централизованной обработкой ошибок через `,c.jsx(t.code,{children:`ErrorCenterThrow`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единый статический интерфейс`}),` — выполняет операции `,c.jsx(t.code,{children:`create`}),`, `,c.jsx(t.code,{children:`execute`}),`, `,c.jsx(t.code,{children:`has`}),`, `,c.jsx(t.code,{children:`findOne`}),`, `,c.jsx(t.code,{children:`find`}),`, `,c.jsx(t.code,{children:`findByRelation`}),`, `,c.jsx(t.code,{children:`count`}),`, `,c.jsx(t.code,{children:`insert`}),`, `,c.jsx(t.code,{children:`update`}),` и `,c.jsx(t.code,{children:`delete`}),` без ручного создания экземпляров класса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка транзакций`}),` — все методы запросов принимают как корневой экземпляр `,c.jsx(t.code,{children:`CmsDb`}),`, так и исполнитель транзакции Drizzle (`,c.jsx(t.code,{children:`CmsDbExecutor`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованная маршрутизация ошибок`}),` — перенаправляет исключения БД и драйвера через `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` с доменными кодами (`,c.jsx(t.code,{children:`connection`}),`, `,c.jsx(t.code,{children:`query`}),`, `,c.jsx(t.code,{children:`read`}),`, `,c.jsx(t.code,{children:`count`}),`, `,c.jsx(t.code,{children:`create`}),`, `,c.jsx(t.code,{children:`update`}),`, `,c.jsx(t.code,{children:`delete`}),`) и настраиваемой группой ошибок `,c.jsx(t.code,{children:`errorGroup`}),` (по умолчанию `,c.jsx(t.code,{children:`CMS_DB_ERROR_GROUP`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Защита от пустого условия `,c.jsx(t.code,{children:`WHERE`})]}),` — `,c.jsx(t.code,{children:`has()`}),`, `,c.jsx(t.code,{children:`findOne()`}),`, `,c.jsx(t.code,{children:`update()`}),` и `,c.jsx(t.code,{children:`delete()`}),` безопасно завершаются без обращения к БД при `,c.jsx(t.code,{children:`whereCondition === undefined`}),`, предотвращая случайное изменение или сканирование всей таблицы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка payload обновления`}),` — `,c.jsx(t.code,{children:`update()`}),` пропускает запрос и возвращает `,c.jsx(t.code,{children:`undefined`}),`, если `,c.jsx(t.code,{children:`values`}),` не является обычным объектом или не содержит ни одного определённого собственного значения, при этом сохраняя корректные falsy-значения (`,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`null`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Детерминированная сортировка и пагинация`}),` — `,c.jsx(t.code,{children:`find()`}),` нормализует `,c.jsx(t.code,{children:`orderBy`}),` через `,c.jsx(t.code,{children:`toOrderBy(table, options.orderBy)`}),` (по умолчанию сортировка по возрастанию `,c.jsx(t.code,{children:`table.id`}),`) и поддерживает явные параметры `,c.jsx(t.code,{children:`limit`}),` и `,c.jsx(t.code,{children:`offset`}),`, включая `,c.jsx(t.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`подключение-и-выполнение`,children:`Подключение и выполнение`}),`
`,c.jsx(t.h4,{id:`cmsdbquerycreate`,children:c.jsx(t.code,{children:`CmsDbQuery.create`})}),`
`,c.jsxs(t.p,{children:[`Создаёт клиент `,c.jsx(t.code,{children:`postgres`}),` по переданной строке подключения PostgreSQL и оборачивает его в Drizzle ORM со схемой `,c.jsx(t.code,{children:`cmsSchema`}),`. Синхронные ошибки инициализации маршрутизируются через `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` с `,c.jsx(t.code,{children:`group: 'cms-db'`}),` и `,c.jsx(t.code,{children:`code: 'connection'`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`connectionString: string`}),` — строка подключения (URI) к PostgreSQL.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsDb`}),` — типизированный экземпляр базы данных Drizzle PostgreSQL со схемой CMS.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbQuery } from '@dxtmisha/cms-api'

const database = CmsDbQuery.create('postgres://user:password@localhost:5432/cms')
`})}),`
`,c.jsx(t.h4,{id:`cmsdbqueryexecute`,children:c.jsx(t.code,{children:`CmsDbQuery.execute`})}),`
`,c.jsxs(t.p,{children:[`Выполняет асинхронный колбэк запроса к БД (или `,c.jsx(t.code,{children:`PromiseLike`}),`-thenable) и передаёт любые выброшенные исключения в `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),`. Уже существующие экземпляры `,c.jsx(t.code,{children:`ErrorCenterError`}),` пробрасываются без повторной обёртки.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: () => PromiseLike<TResult>`}),` — асинхронный колбэк операции с БД.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string = 'query'`}),` — код ошибки ErrorCenter при сбое.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group: string = CMS_DB_ERROR_GROUP`}),` — группа ошибок ErrorCenter при сбое (по умолчанию `,c.jsx(t.code,{children:`'cms-db'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<TResult>`}),` — результат выполнения колбэка.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbQuery } from '@dxtmisha/cms-api'

const result = await CmsDbQuery.execute(
  () => database.select().from(permissions),
  'read',
  'cms-permission'
)
`})}),`
`,c.jsx(t.h3,{id:`запросы-чтения-и-подсчёта`,children:`Запросы чтения и подсчёта`}),`
`,c.jsx(t.h4,{id:`cmsdbqueryhas`,children:c.jsx(t.code,{children:`CmsDbQuery.has`})}),`
`,c.jsxs(t.p,{children:[`Проверяет существование хотя бы одной записи, удовлетворяющей SQL-предикату в указанной таблице. Выбирает только колонку `,c.jsx(t.code,{children:`{ id: table.id }`}),` через `,c.jsx(t.code,{children:`findOne()`}),` и возвращает `,c.jsx(t.code,{children:`false`}),` без запроса к БД, если `,c.jsx(t.code,{children:`whereCondition`}),` равен `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — исполнитель БД или транзакции.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: CmsIdTable`}),` — схема таблицы Drizzle PostgreSQL с обязательной колонкой `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`whereCondition: SQL | undefined`}),` — SQL-условие фильтрации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — необязательная группа ошибок ErrorCenter (по умолчанию `,c.jsx(t.code,{children:`'cms-db'`}),`, код ошибки `,c.jsx(t.code,{children:`'read'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если подходящая запись найдена, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery } from '@dxtmisha/cms-api'

const exists = await CmsDbQuery.has(
  database,
  permissions,
  eq(permissions.id, 10),
  'cms-permission'
)
`})}),`
`,c.jsx(t.h4,{id:`cmsdbqueryfindone`,children:c.jsx(t.code,{children:`CmsDbQuery.findOne`})}),`
`,c.jsxs(t.p,{children:[`Находит одну запись по SQL-предикату в указанной таблице с ограничением `,c.jsx(t.code,{children:`.limit(1)`}),`. Возвращает `,c.jsx(t.code,{children:`undefined`}),` без обращения к БД, если `,c.jsx(t.code,{children:`whereCondition`}),` равен `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — исполнитель БД или транзакции.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: CmsIdTable`}),` — схема таблицы Drizzle PostgreSQL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`whereCondition: SQL | undefined`}),` — SQL-условие фильтрации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`select?: SelectedFields`}),` — необязательная карта выбираемых колонок Drizzle.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — необязательная группа ошибок ErrorCenter (по умолчанию `,c.jsx(t.code,{children:`'cms-db'`}),`, код ошибки `,c.jsx(t.code,{children:`'read'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<TRecord | undefined>`}),` — найденная запись или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery, type CmsPermission } from '@dxtmisha/cms-api'

const record = await CmsDbQuery.findOne<CmsPermission>(
  database,
  permissions,
  eq(permissions.id, 10)
)
`})}),`
`,c.jsx(t.h4,{id:`cmsdbqueryfind`,children:c.jsx(t.code,{children:`CmsDbQuery.find`})}),`
`,c.jsxs(t.p,{children:[`Загружает список записей по необязательному SQL-предикату с поддержкой выбора колонок (`,c.jsx(t.code,{children:`select`}),`), сортировки (`,c.jsx(t.code,{children:`toOrderBy`}),`) и пагинации (`,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — исполнитель БД или транзакции.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: CmsIdTable`}),` — схема таблицы Drizzle PostgreSQL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`whereCondition?: SQL`}),` — необязательное SQL-условие фильтрации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsDbFindOptions = {}`}),` — опции проекции колонок (`,c.jsx(t.code,{children:`select`}),`), сортировки (`,c.jsx(t.code,{children:`orderBy`}),`) и пагинации (`,c.jsx(t.code,{children:`limit`}),`, `,c.jsx(t.code,{children:`offset`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — необязательная группа ошибок ErrorCenter (по умолчанию `,c.jsx(t.code,{children:`'cms-db'`}),`, код ошибки `,c.jsx(t.code,{children:`'read'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<TRecord[]>`}),` — список найденных записей.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { desc, eq } from 'drizzle-orm'
import { CmsDbQuery, CmsSystemStatus, type CmsPermission } from '@dxtmisha/cms-api'

const list = await CmsDbQuery.find<CmsPermission>(
  database,
  permissions,
  eq(permissions.systemStatus, CmsSystemStatus.active),
  {
    orderBy: desc(permissions.id),
    limit: 20,
    offset: 0
  }
)
`})}),`
`,c.jsx(t.h4,{id:`cmsdbqueryfindbyrelation`,children:c.jsx(t.code,{children:`CmsDbQuery.findByRelation`})}),`
`,c.jsxs(t.p,{children:[`Загружает записи целевой таблицы, связанные с исходной сущностью через связующую таблицу (`,c.jsx(t.code,{children:`INNER JOIN`}),`), нормализуя сортировку через `,c.jsx(t.code,{children:`toOrderBy(options.targetTable, options.orderBy)`}),`. Возвращает пустой массив без обращения к БД, если `,c.jsx(t.code,{children:`options.sourceId`}),` не является положительным целым числом.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — исполнитель БД или транзакции.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsDbRelationFindOptions<TTargetTable>`}),` — связующая таблица, колонки соединения, `,c.jsx(t.code,{children:`sourceId`}),`, `,c.jsx(t.code,{children:`targetTable`}),` и необязательный `,c.jsx(t.code,{children:`orderBy`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — необязательная группа ошибок ErrorCenter (по умолчанию `,c.jsx(t.code,{children:`'cms-db'`}),`, код ошибки `,c.jsx(t.code,{children:`'read'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<TRecord[]>`}),` — список связанных записей целевой таблицы (по умолчанию `,c.jsx(t.code,{children:`TTargetTable['$inferSelect']`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbQuery } from '@dxtmisha/cms-api'

const assignedPermissions = await CmsDbQuery.findByRelation(
  database,
  {
    relationTable: rolePermissions,
    sourceColumn: rolePermissions.roleId,
    sourceId: 2,
    targetColumn: rolePermissions.permissionId,
    targetTable: permissions
  },
  'cms-role'
)
`})}),`
`,c.jsx(t.h4,{id:`cmsdbquerycount`,children:c.jsx(t.code,{children:`CmsDbQuery.count`})}),`
`,c.jsxs(t.p,{children:[`Подсчитывает количество записей в указанной таблице по необязательному SQL-предикату. Возвращает `,c.jsx(t.code,{children:`0`}),`, если выборка пуста.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — исполнитель БД или транзакции.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: CmsIdTable`}),` — схема таблицы Drizzle PostgreSQL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`whereCondition?: SQL`}),` — необязательное SQL-условие фильтрации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — необязательная группа ошибок ErrorCenter (по умолчанию `,c.jsx(t.code,{children:`'cms-db'`}),`, код ошибки `,c.jsx(t.code,{children:`'count'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<number>`}),` — количество найденных записей.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery, CmsSystemStatus } from '@dxtmisha/cms-api'

const total = await CmsDbQuery.count(
  database,
  permissions,
  eq(permissions.systemStatus, CmsSystemStatus.active)
)
`})}),`
`,c.jsx(t.h3,{id:`запросы-записи-и-удаления`,children:`Запросы записи и удаления`}),`
`,c.jsx(t.h4,{id:`cmsdbqueryinsert`,children:c.jsx(t.code,{children:`CmsDbQuery.insert`})}),`
`,c.jsxs(t.p,{children:[`Вставляет новую запись в указанную таблицу и возвращает первую вставленную строку через `,c.jsx(t.code,{children:`.returning()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — исполнитель БД или транзакции.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: TTable`}),` — схема таблицы Drizzle PostgreSQL (`,c.jsx(t.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — значения колонок для вставки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — необязательная группа ошибок ErrorCenter (по умолчанию `,c.jsx(t.code,{children:`'cms-db'`}),`, код ошибки `,c.jsx(t.code,{children:`'create'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<TRecord | undefined>`}),` — вставленная запись или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsDbQuery, type CmsPermission } from '@dxtmisha/cms-api'

const created = await CmsDbQuery.insert<CmsPermission, typeof permissions>(
  database,
  permissions,
  {
    code: 'posts:read',
    name: 'Read Posts'
  },
  'cms-permission'
)
`})}),`
`,c.jsx(t.h4,{id:`cmsdbqueryupdate`,children:c.jsx(t.code,{children:`CmsDbQuery.update`})}),`
`,c.jsxs(t.p,{children:[`Обновляет записи по SQL-предикату и возвращает первую обновлённую строку через `,c.jsx(t.code,{children:`.returning()`}),`. Возвращает `,c.jsx(t.code,{children:`undefined`}),` без выполнения SQL-запроса, если `,c.jsx(t.code,{children:`whereCondition`}),` равен `,c.jsx(t.code,{children:`undefined`}),`, `,c.jsx(t.code,{children:`values`}),` не является обычным объектом или не содержит ни одного определённого значения свойства.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — исполнитель БД или транзакции.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: TTable`}),` — схема таблицы Drizzle PostgreSQL (`,c.jsx(t.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`whereCondition: SQL | undefined`}),` — SQL-условие фильтрации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — частичные значения колонок для обновления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — необязательная группа ошибок ErrorCenter (по умолчанию `,c.jsx(t.code,{children:`'cms-db'`}),`, код ошибки `,c.jsx(t.code,{children:`'update'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<TRecord | undefined>`}),` — обновлённая запись или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery, type CmsPermission } from '@dxtmisha/cms-api'

const updated = await CmsDbQuery.update<CmsPermission, typeof permissions>(
  database,
  permissions,
  eq(permissions.id, 10),
  { name: 'Updated Permission Name' },
  'cms-permission'
)
`})}),`
`,c.jsx(t.h4,{id:`cmsdbquerydelete`,children:c.jsx(t.code,{children:`CmsDbQuery.delete`})}),`
`,c.jsxs(t.p,{children:[`Удаляет записи по SQL-предикату в указанной таблице и возвращает признак того, была ли удалена хотя бы одна строка. Возвращает `,c.jsx(t.code,{children:`false`}),` без обращения к БД при `,c.jsx(t.code,{children:`whereCondition === undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`executor: CmsDbExecutor`}),` — исполнитель БД или транзакции.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`table: CmsIdTable`}),` — схема таблицы Drizzle PostgreSQL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`whereCondition: SQL | undefined`}),` — SQL-условие фильтрации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`errorGroup?: string`}),` — необязательная группа ошибок ErrorCenter (по умолчанию `,c.jsx(t.code,{children:`'cms-db'`}),`, код ошибки `,c.jsx(t.code,{children:`'delete'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если удалена хотя бы одна запись, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery } from '@dxtmisha/cms-api'

const deleted = await CmsDbQuery.delete(
  database,
  permissions,
  eq(permissions.id, 10),
  'cms-permission'
)
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsdbfindoptions`,children:`CmsDbFindOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`select?: SelectedFields`}),` — необязательная карта выбираемых колонок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`orderBy?: SQL | readonly SQL[]`}),` — SQL-выражение или список выражений сортировки; при отсутствии или пустом массиве используется сортировка по возрастанию `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit?: number`}),` — максимальное количество возвращаемых записей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`offset?: number`}),` — количество пропускаемых записей.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbrelationfindoptions`,children:`CmsDbRelationFindOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`relationTable: PgTable`}),` — схема связующей таблицы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sourceColumn: PgColumn`}),` — колонка идентификатора исходной сущности в связующей таблице.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sourceId: number`}),` — значение идентификатора исходной сущности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetColumn: PgColumn`}),` — колонка идентификатора целевой сущности в связующей таблице.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetTable: TTargetTable`}),` — схема целевой таблицы (`,c.jsx(t.code,{children:`TTargetTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`orderBy?: SQL | readonly SQL[]`}),` — необязательное SQL-выражение или список выражений сортировки; по умолчанию по возрастанию `,c.jsx(t.code,{children:`id`}),` целевой таблицы.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsdbexecutor`,children:`CmsDbExecutor`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`CmsDb | Parameters<Parameters<CmsDb['transaction']>[0]>[0]`}),` — принимает как корневой экземпляр Drizzle `,c.jsx(t.code,{children:`CmsDb`}),`, так и транзакционный исполнитель внутри `,c.jsx(t.code,{children:`database.transaction(...)`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`id: PgColumn`}),` — обязательная колонка первичного идентификатора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`systemStatus: PgColumn`}),` — обязательная колонка системного статуса записи.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`createdAt?: PgColumn`}),` — необязательная колонка даты создания.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updatedAt?: PgColumn`}),` — необязательная колонка даты последнего обновления.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`архитектура-обработки-ошибок`,children:`Архитектура обработки ошибок`}),`
`,c.jsxs(t.p,{children:[`Все операции с БД в `,c.jsx(t.code,{children:`CmsDbQuery`}),` проходят через `,c.jsx(t.code,{children:`CmsDbQuery.execute()`}),` (или `,c.jsx(t.code,{children:`ErrorCenterThrow.handle()`}),` в `,c.jsx(t.code,{children:`create()`}),`):`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Группа по умолчанию`}),`: `,c.jsx(t.code,{children:`CMS_DB_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-db'`}),`), с возможностью переопределения через параметр `,c.jsx(t.code,{children:`errorGroup`}),` для доменных сущностей (например, `,c.jsx(t.code,{children:`'cms-permission'`}),`, `,c.jsx(t.code,{children:`'cms-role'`}),`, `,c.jsx(t.code,{children:`'cms-user'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартные коды ошибок`}),`: `,c.jsx(t.code,{children:`'connection'`}),` (`,c.jsx(t.code,{children:`create`}),`), `,c.jsx(t.code,{children:`'query'`}),` (по умолчанию в `,c.jsx(t.code,{children:`execute`}),`), `,c.jsx(t.code,{children:`'read'`}),` (`,c.jsx(t.code,{children:`has`}),`, `,c.jsx(t.code,{children:`findOne`}),`, `,c.jsx(t.code,{children:`find`}),`, `,c.jsx(t.code,{children:`findByRelation`}),`), `,c.jsx(t.code,{children:`'count'`}),` (`,c.jsx(t.code,{children:`count`}),`), `,c.jsx(t.code,{children:`'create'`}),` (`,c.jsx(t.code,{children:`insert`}),`), `,c.jsx(t.code,{children:`'update'`}),` (`,c.jsx(t.code,{children:`update`}),`), `,c.jsx(t.code,{children:`'delete'`}),` (`,c.jsx(t.code,{children:`delete`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение первопричины`}),`: сырые ошибки драйвера БД прикрепляются через стандартное поле `,c.jsx(t.code,{children:`Error.cause`}),`, а существующие экземпляры `,c.jsx(t.code,{children:`ErrorCenterError`}),` пробрасываются без повторной регистрации.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};