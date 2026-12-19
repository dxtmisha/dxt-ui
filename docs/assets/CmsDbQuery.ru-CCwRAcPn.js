import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbQuery - Выполнение запросов к БД (Static)`}),`
`,c.jsx(n.h1,{id:`класс-cmsdbquery`,children:`Класс CmsDbQuery`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsDbQuery`}),` — это `,c.jsx(n.strong,{children:`основной статический вспомогательный класс`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` для создания экземпляров Drizzle PostgreSQL и выполнения типизированных CRUD- и агрегатных запросов с централизованной обработкой ошибок через `,c.jsx(n.code,{children:`ErrorCenterThrow`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единый статический интерфейс`}),` — выполняет операции `,c.jsx(n.code,{children:`create`}),`, `,c.jsx(n.code,{children:`execute`}),`, `,c.jsx(n.code,{children:`has`}),`, `,c.jsx(n.code,{children:`findOne`}),`, `,c.jsx(n.code,{children:`find`}),`, `,c.jsx(n.code,{children:`findByRelation`}),`, `,c.jsx(n.code,{children:`count`}),`, `,c.jsx(n.code,{children:`insert`}),`, `,c.jsx(n.code,{children:`update`}),` и `,c.jsx(n.code,{children:`delete`}),` без ручного создания экземпляров класса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка транзакций`}),` — все методы запросов принимают как корневой экземпляр `,c.jsx(n.code,{children:`CmsDb`}),`, так и исполнитель транзакции Drizzle (`,c.jsx(n.code,{children:`CmsDbExecutor`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованная маршрутизация ошибок`}),` — перенаправляет исключения БД и драйвера через `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` с доменными кодами (`,c.jsx(n.code,{children:`connection`}),`, `,c.jsx(n.code,{children:`query`}),`, `,c.jsx(n.code,{children:`read`}),`, `,c.jsx(n.code,{children:`count`}),`, `,c.jsx(n.code,{children:`create`}),`, `,c.jsx(n.code,{children:`update`}),`, `,c.jsx(n.code,{children:`delete`}),`) и настраиваемой группой ошибок `,c.jsx(n.code,{children:`errorGroup`}),` (по умолчанию `,c.jsx(n.code,{children:`CMS_DB_ERROR_GROUP`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Защита от пустого условия `,c.jsx(n.code,{children:`WHERE`})]}),` — `,c.jsx(n.code,{children:`has()`}),`, `,c.jsx(n.code,{children:`findOne()`}),`, `,c.jsx(n.code,{children:`update()`}),` и `,c.jsx(n.code,{children:`delete()`}),` безопасно завершаются без обращения к БД при `,c.jsx(n.code,{children:`whereCondition === undefined`}),`, предотвращая случайное изменение или сканирование всей таблицы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка payload обновления`}),` — `,c.jsx(n.code,{children:`update()`}),` пропускает запрос и возвращает `,c.jsx(n.code,{children:`undefined`}),`, если `,c.jsx(n.code,{children:`values`}),` не является обычным объектом или не содержит ни одного определённого собственного значения, при этом сохраняя корректные falsy-значения (`,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`null`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Детерминированная сортировка и пагинация`}),` — `,c.jsx(n.code,{children:`find()`}),` нормализует `,c.jsx(n.code,{children:`orderBy`}),` через `,c.jsx(n.code,{children:`toOrderBy(table, options.orderBy)`}),` (по умолчанию сортировка по возрастанию `,c.jsx(n.code,{children:`table.id`}),`) и поддерживает явные параметры `,c.jsx(n.code,{children:`limit`}),` и `,c.jsx(n.code,{children:`offset`}),`, включая `,c.jsx(n.code,{children:`0`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`подключение-и-выполнение`,children:`Подключение и выполнение`}),`
`,c.jsx(n.h4,{id:`cmsdbquerycreate`,children:c.jsx(n.code,{children:`CmsDbQuery.create`})}),`
`,c.jsxs(n.p,{children:[`Создаёт клиент `,c.jsx(n.code,{children:`postgres`}),` по переданной строке подключения PostgreSQL и оборачивает его в Drizzle ORM со схемой `,c.jsx(n.code,{children:`cmsSchema`}),`. Синхронные ошибки инициализации маршрутизируются через `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` с `,c.jsx(n.code,{children:`group: 'cms-db'`}),` и `,c.jsx(n.code,{children:`code: 'connection'`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`connectionString: string`}),` — строка подключения (URI) к PostgreSQL.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsDb`}),` — типизированный экземпляр базы данных Drizzle PostgreSQL со схемой CMS.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbQuery } from '@dxtmisha/cms-api'

const database = CmsDbQuery.create('postgres://user:password@localhost:5432/cms')
`})}),`
`,c.jsx(n.h4,{id:`cmsdbqueryexecute`,children:c.jsx(n.code,{children:`CmsDbQuery.execute`})}),`
`,c.jsxs(n.p,{children:[`Выполняет асинхронный колбэк запроса к БД (или `,c.jsx(n.code,{children:`PromiseLike`}),`-thenable) и передаёт любые выброшенные исключения в `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),`. Уже существующие экземпляры `,c.jsx(n.code,{children:`ErrorCenterError`}),` пробрасываются без повторной обёртки.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: () => PromiseLike<TResult>`}),` — асинхронный колбэк операции с БД.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string = 'query'`}),` — код ошибки ErrorCenter при сбое.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group: string = CMS_DB_ERROR_GROUP`}),` — группа ошибок ErrorCenter при сбое (по умолчанию `,c.jsx(n.code,{children:`'cms-db'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<TResult>`}),` — результат выполнения колбэка.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbQuery } from '@dxtmisha/cms-api'

const result = await CmsDbQuery.execute(
  () => database.select().from(permissions),
  'read',
  'cms-permission'
)
`})}),`
`,c.jsx(n.h3,{id:`запросы-чтения-и-подсчёта`,children:`Запросы чтения и подсчёта`}),`
`,c.jsx(n.h4,{id:`cmsdbqueryhas`,children:c.jsx(n.code,{children:`CmsDbQuery.has`})}),`
`,c.jsxs(n.p,{children:[`Проверяет существование хотя бы одной записи, удовлетворяющей SQL-предикату в указанной таблице. Выбирает только колонку `,c.jsx(n.code,{children:`{ id: table.id }`}),` через `,c.jsx(n.code,{children:`findOne()`}),` и возвращает `,c.jsx(n.code,{children:`false`}),` без запроса к БД, если `,c.jsx(n.code,{children:`whereCondition`}),` равен `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executor: CmsDbExecutor`}),` — исполнитель БД или транзакции.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: CmsIdTable`}),` — схема таблицы Drizzle PostgreSQL с обязательной колонкой `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`whereCondition: SQL | undefined`}),` — SQL-условие фильтрации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup?: string`}),` — необязательная группа ошибок ErrorCenter (по умолчанию `,c.jsx(n.code,{children:`'cms-db'`}),`, код ошибки `,c.jsx(n.code,{children:`'read'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если подходящая запись найдена, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery } from '@dxtmisha/cms-api'

const exists = await CmsDbQuery.has(
  database,
  permissions,
  eq(permissions.id, 10),
  'cms-permission'
)
`})}),`
`,c.jsx(n.h4,{id:`cmsdbqueryfindone`,children:c.jsx(n.code,{children:`CmsDbQuery.findOne`})}),`
`,c.jsxs(n.p,{children:[`Находит одну запись по SQL-предикату в указанной таблице с ограничением `,c.jsx(n.code,{children:`.limit(1)`}),`. Возвращает `,c.jsx(n.code,{children:`undefined`}),` без обращения к БД, если `,c.jsx(n.code,{children:`whereCondition`}),` равен `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executor: CmsDbExecutor`}),` — исполнитель БД или транзакции.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: CmsIdTable`}),` — схема таблицы Drizzle PostgreSQL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`whereCondition: SQL | undefined`}),` — SQL-условие фильтрации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`select?: SelectedFields`}),` — необязательная карта выбираемых колонок Drizzle.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup?: string`}),` — необязательная группа ошибок ErrorCenter (по умолчанию `,c.jsx(n.code,{children:`'cms-db'`}),`, код ошибки `,c.jsx(n.code,{children:`'read'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<TRecord | undefined>`}),` — найденная запись или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery, type CmsPermission } from '@dxtmisha/cms-api'

const record = await CmsDbQuery.findOne<CmsPermission>(
  database,
  permissions,
  eq(permissions.id, 10)
)
`})}),`
`,c.jsx(n.h4,{id:`cmsdbqueryfind`,children:c.jsx(n.code,{children:`CmsDbQuery.find`})}),`
`,c.jsxs(n.p,{children:[`Загружает список записей по необязательному SQL-предикату с поддержкой выбора колонок (`,c.jsx(n.code,{children:`select`}),`), сортировки (`,c.jsx(n.code,{children:`toOrderBy`}),`) и пагинации (`,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executor: CmsDbExecutor`}),` — исполнитель БД или транзакции.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: CmsIdTable`}),` — схема таблицы Drizzle PostgreSQL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`whereCondition?: SQL`}),` — необязательное SQL-условие фильтрации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsDbFindOptions = {}`}),` — опции проекции колонок (`,c.jsx(n.code,{children:`select`}),`), сортировки (`,c.jsx(n.code,{children:`orderBy`}),`) и пагинации (`,c.jsx(n.code,{children:`limit`}),`, `,c.jsx(n.code,{children:`offset`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup?: string`}),` — необязательная группа ошибок ErrorCenter (по умолчанию `,c.jsx(n.code,{children:`'cms-db'`}),`, код ошибки `,c.jsx(n.code,{children:`'read'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<TRecord[]>`}),` — список найденных записей.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { desc, eq } from 'drizzle-orm'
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
`,c.jsx(n.h4,{id:`cmsdbqueryfindbyrelation`,children:c.jsx(n.code,{children:`CmsDbQuery.findByRelation`})}),`
`,c.jsxs(n.p,{children:[`Загружает записи целевой таблицы, связанные с исходной сущностью через связующую таблицу (`,c.jsx(n.code,{children:`INNER JOIN`}),`), нормализуя сортировку через `,c.jsx(n.code,{children:`toOrderBy(options.targetTable, options.orderBy)`}),`. Возвращает пустой массив без обращения к БД, если `,c.jsx(n.code,{children:`options.sourceId`}),` не является положительным целым числом.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executor: CmsDbExecutor`}),` — исполнитель БД или транзакции.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsDbRelationFindOptions<TTargetTable>`}),` — связующая таблица, колонки соединения, `,c.jsx(n.code,{children:`sourceId`}),`, `,c.jsx(n.code,{children:`targetTable`}),` и необязательный `,c.jsx(n.code,{children:`orderBy`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup?: string`}),` — необязательная группа ошибок ErrorCenter (по умолчанию `,c.jsx(n.code,{children:`'cms-db'`}),`, код ошибки `,c.jsx(n.code,{children:`'read'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<TRecord[]>`}),` — список связанных записей целевой таблицы (по умолчанию `,c.jsx(n.code,{children:`TTargetTable['$inferSelect']`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbQuery } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h4,{id:`cmsdbquerycount`,children:c.jsx(n.code,{children:`CmsDbQuery.count`})}),`
`,c.jsxs(n.p,{children:[`Подсчитывает количество записей в указанной таблице по необязательному SQL-предикату. Возвращает `,c.jsx(n.code,{children:`0`}),`, если выборка пуста.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executor: CmsDbExecutor`}),` — исполнитель БД или транзакции.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: CmsIdTable`}),` — схема таблицы Drizzle PostgreSQL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`whereCondition?: SQL`}),` — необязательное SQL-условие фильтрации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup?: string`}),` — необязательная группа ошибок ErrorCenter (по умолчанию `,c.jsx(n.code,{children:`'cms-db'`}),`, код ошибки `,c.jsx(n.code,{children:`'count'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<number>`}),` — количество найденных записей.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery, CmsSystemStatus } from '@dxtmisha/cms-api'

const total = await CmsDbQuery.count(
  database,
  permissions,
  eq(permissions.systemStatus, CmsSystemStatus.active)
)
`})}),`
`,c.jsx(n.h3,{id:`запросы-записи-и-удаления`,children:`Запросы записи и удаления`}),`
`,c.jsx(n.h4,{id:`cmsdbqueryinsert`,children:c.jsx(n.code,{children:`CmsDbQuery.insert`})}),`
`,c.jsxs(n.p,{children:[`Вставляет новую запись в указанную таблицу и возвращает первую вставленную строку через `,c.jsx(n.code,{children:`.returning()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executor: CmsDbExecutor`}),` — исполнитель БД или транзакции.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: TTable`}),` — схема таблицы Drizzle PostgreSQL (`,c.jsx(n.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — значения колонок для вставки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup?: string`}),` — необязательная группа ошибок ErrorCenter (по умолчанию `,c.jsx(n.code,{children:`'cms-db'`}),`, код ошибки `,c.jsx(n.code,{children:`'create'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<TRecord | undefined>`}),` — вставленная запись или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbQuery, type CmsPermission } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h4,{id:`cmsdbqueryupdate`,children:c.jsx(n.code,{children:`CmsDbQuery.update`})}),`
`,c.jsxs(n.p,{children:[`Обновляет записи по SQL-предикату и возвращает первую обновлённую строку через `,c.jsx(n.code,{children:`.returning()`}),`. Возвращает `,c.jsx(n.code,{children:`undefined`}),` без выполнения SQL-запроса, если `,c.jsx(n.code,{children:`whereCondition`}),` равен `,c.jsx(n.code,{children:`undefined`}),`, `,c.jsx(n.code,{children:`values`}),` не является обычным объектом или не содержит ни одного определённого значения свойства.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executor: CmsDbExecutor`}),` — исполнитель БД или транзакции.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: TTable`}),` — схема таблицы Drizzle PostgreSQL (`,c.jsx(n.code,{children:`TTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`whereCondition: SQL | undefined`}),` — SQL-условие фильтрации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`values: Partial<TTable['$inferInsert']>`}),` — частичные значения колонок для обновления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup?: string`}),` — необязательная группа ошибок ErrorCenter (по умолчанию `,c.jsx(n.code,{children:`'cms-db'`}),`, код ошибки `,c.jsx(n.code,{children:`'update'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<TRecord | undefined>`}),` — обновлённая запись или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery, type CmsPermission } from '@dxtmisha/cms-api'

const updated = await CmsDbQuery.update<CmsPermission, typeof permissions>(
  database,
  permissions,
  eq(permissions.id, 10),
  { name: 'Updated Permission Name' },
  'cms-permission'
)
`})}),`
`,c.jsx(n.h4,{id:`cmsdbquerydelete`,children:c.jsx(n.code,{children:`CmsDbQuery.delete`})}),`
`,c.jsxs(n.p,{children:[`Удаляет записи по SQL-предикату в указанной таблице и возвращает признак того, была ли удалена хотя бы одна строка. Возвращает `,c.jsx(n.code,{children:`false`}),` без обращения к БД при `,c.jsx(n.code,{children:`whereCondition === undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`executor: CmsDbExecutor`}),` — исполнитель БД или транзакции.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`table: CmsIdTable`}),` — схема таблицы Drizzle PostgreSQL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`whereCondition: SQL | undefined`}),` — SQL-условие фильтрации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup?: string`}),` — необязательная группа ошибок ErrorCenter (по умолчанию `,c.jsx(n.code,{children:`'cms-db'`}),`, код ошибки `,c.jsx(n.code,{children:`'delete'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если удалена хотя бы одна запись, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { eq } from 'drizzle-orm'
import { CmsDbQuery } from '@dxtmisha/cms-api'

const deleted = await CmsDbQuery.delete(
  database,
  permissions,
  eq(permissions.id, 10),
  'cms-permission'
)
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsdbfindoptions`,children:`CmsDbFindOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`select?: SelectedFields`}),` — необязательная карта выбираемых колонок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`orderBy?: SQL | readonly SQL[]`}),` — SQL-выражение или список выражений сортировки; при отсутствии или пустом массиве используется сортировка по возрастанию `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit?: number`}),` — максимальное количество возвращаемых записей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`offset?: number`}),` — количество пропускаемых записей.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbrelationfindoptions`,children:`CmsDbRelationFindOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`relationTable: PgTable`}),` — схема связующей таблицы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sourceColumn: PgColumn`}),` — колонка идентификатора исходной сущности в связующей таблице.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sourceId: number`}),` — значение идентификатора исходной сущности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetColumn: PgColumn`}),` — колонка идентификатора целевой сущности в связующей таблице.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetTable: TTargetTable`}),` — схема целевой таблицы (`,c.jsx(n.code,{children:`TTargetTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`orderBy?: SQL | readonly SQL[]`}),` — необязательное SQL-выражение или список выражений сортировки; по умолчанию по возрастанию `,c.jsx(n.code,{children:`id`}),` целевой таблицы.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbexecutor`,children:`CmsDbExecutor`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`CmsDb | Parameters<Parameters<CmsDb['transaction']>[0]>[0]`}),` — принимает как корневой экземпляр Drizzle `,c.jsx(n.code,{children:`CmsDb`}),`, так и транзакционный исполнитель внутри `,c.jsx(n.code,{children:`database.transaction(...)`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsidtable`,children:`CmsIdTable`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: PgColumn`}),` — обязательная колонка первичного идентификатора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`systemStatus: PgColumn`}),` — обязательная колонка системного статуса записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`createdAt?: PgColumn`}),` — необязательная колонка даты создания.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updatedAt?: PgColumn`}),` — необязательная колонка даты последнего обновления.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`архитектура-обработки-ошибок`,children:`Архитектура обработки ошибок`}),`
`,c.jsxs(n.p,{children:[`Все операции с БД в `,c.jsx(n.code,{children:`CmsDbQuery`}),` проходят через `,c.jsx(n.code,{children:`CmsDbQuery.execute()`}),` (или `,c.jsx(n.code,{children:`ErrorCenterThrow.handle()`}),` в `,c.jsx(n.code,{children:`create()`}),`):`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Группа по умолчанию`}),`: `,c.jsx(n.code,{children:`CMS_DB_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-db'`}),`), с возможностью переопределения через параметр `,c.jsx(n.code,{children:`errorGroup`}),` для доменных сущностей (например, `,c.jsx(n.code,{children:`'cms-permission'`}),`, `,c.jsx(n.code,{children:`'cms-role'`}),`, `,c.jsx(n.code,{children:`'cms-user'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартные коды ошибок`}),`: `,c.jsx(n.code,{children:`'connection'`}),` (`,c.jsx(n.code,{children:`create`}),`), `,c.jsx(n.code,{children:`'query'`}),` (по умолчанию в `,c.jsx(n.code,{children:`execute`}),`), `,c.jsx(n.code,{children:`'read'`}),` (`,c.jsx(n.code,{children:`has`}),`, `,c.jsx(n.code,{children:`findOne`}),`, `,c.jsx(n.code,{children:`find`}),`, `,c.jsx(n.code,{children:`findByRelation`}),`), `,c.jsx(n.code,{children:`'count'`}),` (`,c.jsx(n.code,{children:`count`}),`), `,c.jsx(n.code,{children:`'create'`}),` (`,c.jsx(n.code,{children:`insert`}),`), `,c.jsx(n.code,{children:`'update'`}),` (`,c.jsx(n.code,{children:`update`}),`), `,c.jsx(n.code,{children:`'delete'`}),` (`,c.jsx(n.code,{children:`delete`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение первопричины`}),`: сырые ошибки драйвера БД прикрепляются через стандартное поле `,c.jsx(n.code,{children:`Error.cause`}),`, а существующие экземпляры `,c.jsx(n.code,{children:`ErrorCenterError`}),` пробрасываются без повторной регистрации.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};