import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbRelation - Загрузка и кэширование связей (Junction)`}),`
`,c.jsx(n.h1,{id:`класс-cmsdbrelation`,children:`Класс CmsDbRelation`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsDbRelation`}),` управляет `,c.jsx(n.strong,{children:`ленивой загрузкой, оборачиванием записей и кэшированием на уровне сущности`}),` для списков связанных сущностей CMS, выбираемых через связующие таблицы PostgreSQL с помощью `,c.jsx(n.code,{children:`CmsDbQuery.findByRelation()`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инвалидация кэша по ID источника`}),` — хранит идентификатор исходной сущности для каждого ключа связи и автоматически перезагружает данные при изменении `,c.jsx(n.code,{children:`getSourceId()`}),`, либо удаляет ключ при невалидном ID.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от асинхронных гонок`}),` — не сохраняет устаревший результат выполнявшегося запроса в кэш, если `,c.jsx(n.code,{children:`getSourceId()`}),` изменился до завершения запроса к БД.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоляция возвращаемых массивов`}),` — возвращает неглубокую копию (`,c.jsx(n.code,{children:`[...items]`}),`) при каждом вызове `,c.jsx(n.code,{children:`getItems()`}),`, защищая внутренний кэш от внешних мутаций массива.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Точечный и полный сброс кэша`}),` — поддерживает очистку одного ключа через `,c.jsx(n.code,{children:`reset(key)`}),` (включая пустую строку `,c.jsx(n.code,{children:`''`}),`) или полную очистку всех связей через `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-безопасный экземпляр БД по умолчанию`}),` — при отсутствии `,c.jsx(n.code,{children:`databaseInstance`}),` использует `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),` (с изоляцией по запросу через `,c.jsx(n.code,{children:`ServerStorage`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.h3,{id:`new-cmsdbrelation`,children:c.jsx(n.code,{children:`new CmsDbRelation`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует помощник загрузки и кэширования связей с колбэком получения текущего ID исходной сущности, менеджером БД и необязательной группой ошибок `,c.jsx(n.code,{children:`ErrorCenter`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getSourceId: () => number | undefined`}),` — функция, возвращающая текущий идентификатор исходной сущности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance: CmsDbInstance = useCmsDb().cmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`errorGroup?: string`}),` — необязательная группа ошибок `,c.jsx(n.code,{children:`ErrorCenter`}),`, передаваемая в `,c.jsx(n.code,{children:`CmsDbQuery.findByRelation()`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsDbRelation`}),` — экземпляр помощника загрузки и кэширования связей.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsDbRelation } from '@dxtmisha/cms-api'

const relation = new CmsDbRelation(
  () => role.getId(),
  databaseInstance,
  'cms-role'
)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`проверка-кэша-и-загрузка`,children:`Проверка кэша и загрузка`}),`
`,c.jsx(n.h4,{id:`has`,children:c.jsx(n.code,{children:`has`})}),`
`,c.jsx(n.p,{children:`Проверяет, существует ли кэшированная запись для указанного ключа связи.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — ключ кэша связи.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если ключ связи присутствует в кэше, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (relation.has('permissions')) {
  // Список связей уже в кэше
}
`})}),`
`,c.jsx(n.h4,{id:`getitems`,children:c.jsx(n.code,{children:`getItems`})}),`
`,c.jsxs(n.p,{children:[`Загружает (или возвращает из кэша) связанные экземпляры сущностей через связующую таблицу для текущей исходной сущности. Возвращает пустой массив без обращения к БД и очищает `,c.jsx(n.code,{children:`options.key`}),`, если `,c.jsx(n.code,{children:`getSourceId()`}),` не является положительным целым числом.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsDbRelationItemsOptions<TTargetTable, TItem>`}),` — ключ связи, связующая таблица, колонки соединения, целевая таблица, конструктор `,c.jsx(n.code,{children:`ItemClass`}),` и необязательный `,c.jsx(n.code,{children:`orderBy`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<TItem[]>`}),` — копия списка обёрнутых экземпляров связанных сущностей.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPermissionItem } from '@dxtmisha/cms-api'

const permissionItems = await relation.getItems({
  key: 'permissions',
  relationTable: rolePermissions,
  sourceColumn: rolePermissions.roleId,
  targetColumn: rolePermissions.permissionId,
  targetTable: permissions,
  ItemClass: CmsPermissionItem
})
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Очищает кэшированные элементы для конкретного ключа связи при `,c.jsx(n.code,{children:`key !== undefined`}),`, либо полностью очищает весь кэш связей при отсутствии аргумента.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: string`}),` — необязательный ключ кэша связи для очистки.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — текущий экземпляр помощника связей для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`relation.reset('permissions')
relation.reset()
`})}),`
`,c.jsx(n.h3,{id:`защищённые-хуки`,children:`Защищённые хуки`}),`
`,c.jsx(n.h4,{id:`getrecords`,children:c.jsx(n.code,{children:`getRecords`})}),`
`,c.jsxs(n.p,{children:[`Загружает сырые записи целевой таблицы из PostgreSQL для указанного `,c.jsx(n.code,{children:`sourceId`}),` через `,c.jsx(n.code,{children:`CmsDbQuery.findByRelation()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sourceId: number`}),` — проверенный положительный целочисленный идентификатор исходной сущности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsDbRelationItemsOptions<TTargetTable, TItem>`}),` — параметры запроса через связующую таблицу.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<TTargetTable['$inferSelect'][]>`}),` — сырые записи целевой таблицы.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const records = await this.getRecords(2, options)
`})}),`
`,c.jsx(n.h4,{id:`wrapitems`,children:c.jsx(n.code,{children:`wrapItems`})}),`
`,c.jsxs(n.p,{children:[`Оборачивает сырые записи целевой таблицы в экземпляры сущностей с помощью `,c.jsx(n.code,{children:`options.ItemClass`}),` и текущего `,c.jsx(n.code,{children:`databaseInstance`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`records: readonly TTargetTable['$inferSelect'][]`}),` — список записей целевой таблицы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsDbRelationItemsOptions<TTargetTable, TItem>`}),` — параметры связи с конструктором `,c.jsx(n.code,{children:`ItemClass`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`TItem[]`}),` — список обёрнутых экземпляров сущностей.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const items = this.wrapItems(records, options)
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsdbrelationitemsoptions`,children:`CmsDbRelationItemsOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — ключ кэша, идентифицирующий связь в помощнике.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`relationTable: PgTable`}),` — схема связующей таблицы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sourceColumn: PgColumn`}),` — колонка идентификатора исходной сущности в связующей таблице.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetColumn: PgColumn`}),` — колонка идентификатора целевой сущности в связующей таблице.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetTable: TTargetTable`}),` — схема целевой таблицы (`,c.jsx(n.code,{children:`TTargetTable extends CmsIdTable`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ItemClass: CmsDbItemConstructor<TTargetTable['$inferSelect'] & CmsDbIdData, TItem>`}),` — конструктор обёртки сущности для каждой целевой записи.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`orderBy?: SQL | readonly SQL[]`}),` — необязательное SQL-выражение или список выражений сортировки; по умолчанию по возрастанию `,c.jsx(n.code,{children:`id`}),` целевой таблицы.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`cmsdbrelationcacheentry`,children:`CmsDbRelationCacheEntry`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`id: number`}),` — идентификатор исходной сущности, для которой была загружена связь.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: TItem[]`}),` — кэшированный список связанных экземпляров.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};