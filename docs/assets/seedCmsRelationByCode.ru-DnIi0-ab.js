import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Functions/seedCmsRelationByCode - Идемпотентное связывание записей по коду`}),`
`,c.jsx(t.h1,{id:`seedcmsrelationbycode`,children:c.jsx(t.code,{children:`seedCmsRelationByCode`})}),`
`,c.jsxs(t.p,{children:[`Идемпотентно связывает идентификаторы исходных записей (`,c.jsx(t.code,{children:`sourceId`}),`) с целевыми сущностями по их кодам (`,c.jsx(t.code,{children:`code`}),`) через связующую таблицу PostgreSQL (многие-ко-многим). Определяет ключи свойств колонок с помощью `,c.jsx(t.code,{children:`toColumnKey`}),`, за один пакетный запрос получает идентификаторы целевых записей, удаляет дубликаты пар и выполняет вставку с `,c.jsx(t.code,{children:`onConflictDoNothing({ target: [sourceColumn, targetColumn] })`}),`.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Извлекает и дедуплицирует все `,c.jsx(t.code,{children:`targetCodes`}),` из `,c.jsx(t.code,{children:`options.links`}),`; завершается без запросов к БД, если список кодов пуст.`]}),`
`,c.jsxs(t.li,{children:[`Определяет имена TypeScript-свойств для `,c.jsx(t.code,{children:`sourceColumn`}),` и `,c.jsx(t.code,{children:`targetColumn`}),` в таблице `,c.jsx(t.code,{children:`relationTable`}),` через `,c.jsx(t.code,{children:`toColumnKey`}),`; при несовпадении колонок выходит без запросов.`]}),`
`,c.jsxs(t.li,{children:[`Одним запросом к `,c.jsx(t.code,{children:`targetTable`}),` через `,c.jsx(t.code,{children:`inArray(targetTable.code, targetCodes)`}),` сопоставляет каждый `,c.jsx(t.code,{children:`code`}),` с его числовым `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Формирует дедуплицированный массив строк связей (пропуская ненайденные коды) и выполняет пакетную вставку `,c.jsx(t.code,{children:`.insert(relationTable).values(rows).onConflictDoNothing({ target: [sourceColumn, targetColumn] })`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`database: CmsDbExecutor`}),` — типизированный экземпляр базы данных Drizzle или активная транзакция.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsSeedRelationByCodeOptions<TRelationTable, TTargetTable>`}),` — параметры инициализации связей:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`relationTable: TRelationTable`}),` — схема связующей таблицы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sourceColumn: PgColumn`}),` — колонка идентификатора исходной сущности в `,c.jsx(t.code,{children:`relationTable`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetColumn: PgColumn`}),` — колонка идентификатора целевой сущности в `,c.jsx(t.code,{children:`relationTable`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetTable: TTargetTable`}),` — схема целевой таблицы с колонками `,c.jsx(t.code,{children:`id`}),` и `,c.jsx(t.code,{children:`code`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`links: readonly CmsSeedRelationByCodeLink[]`}),` — массив связей, содержащий `,c.jsx(t.code,{children:`sourceId: number`}),` и `,c.jsx(t.code,{children:`targetCodes: readonly string[]`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TRelationTable extends PgTable = PgTable`}),` — схема связующей таблицы, расширяющая Drizzle `,c.jsx(t.code,{children:`PgTable`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TTargetTable extends CmsDbCodeTable = CmsDbCodeTable`}),` — схема целевой таблицы с колонками `,c.jsx(t.code,{children:`id`}),` и уникальной `,c.jsx(t.code,{children:`code`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<void>`}),` — завершается после вставки новых связей и пропуска уже существующих конфликтов.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { seedCmsRelationByCode } from '@dxtmisha/cms-api'

await db.transaction(async (tx) => {
  await seedCmsRelationByCode(tx, {
    relationTable: rolePermissions,
    sourceColumn: rolePermissions.roleId,
    targetColumn: rolePermissions.permissionId,
    targetTable: permissions,
    links: [
      { sourceId: adminRole.id, targetCodes: ['users:read', 'users:write'] },
      { sourceId: viewerRole.id, targetCodes: ['users:read'] }
    ]
  })
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};