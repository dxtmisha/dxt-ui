import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Functions/seedCmsRelationByCode - Идемпотентное связывание записей по коду`}),`
`,c.jsx(n.h1,{id:`seedcmsrelationbycode`,children:c.jsx(n.code,{children:`seedCmsRelationByCode`})}),`
`,c.jsxs(n.p,{children:[`Идемпотентно связывает идентификаторы исходных записей (`,c.jsx(n.code,{children:`sourceId`}),`) с целевыми сущностями по их кодам (`,c.jsx(n.code,{children:`code`}),`) через связующую таблицу PostgreSQL (многие-ко-многим). Определяет ключи свойств колонок с помощью `,c.jsx(n.code,{children:`toColumnKey`}),`, за один пакетный запрос получает идентификаторы целевых записей, удаляет дубликаты пар и выполняет вставку с `,c.jsx(n.code,{children:`onConflictDoNothing({ target: [sourceColumn, targetColumn] })`}),`.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Извлекает и дедуплицирует все `,c.jsx(n.code,{children:`targetCodes`}),` из `,c.jsx(n.code,{children:`options.links`}),`; завершается без запросов к БД, если список кодов пуст.`]}),`
`,c.jsxs(n.li,{children:[`Определяет имена TypeScript-свойств для `,c.jsx(n.code,{children:`sourceColumn`}),` и `,c.jsx(n.code,{children:`targetColumn`}),` в таблице `,c.jsx(n.code,{children:`relationTable`}),` через `,c.jsx(n.code,{children:`toColumnKey`}),`; при несовпадении колонок выходит без запросов.`]}),`
`,c.jsxs(n.li,{children:[`Одним запросом к `,c.jsx(n.code,{children:`targetTable`}),` через `,c.jsx(n.code,{children:`inArray(targetTable.code, targetCodes)`}),` сопоставляет каждый `,c.jsx(n.code,{children:`code`}),` с его числовым `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Формирует дедуплицированный массив строк связей (пропуская ненайденные коды) и выполняет пакетную вставку `,c.jsx(n.code,{children:`.insert(relationTable).values(rows).onConflictDoNothing({ target: [sourceColumn, targetColumn] })`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`database: CmsDbExecutor`}),` — типизированный экземпляр базы данных Drizzle или активная транзакция.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsSeedRelationByCodeOptions<TRelationTable, TTargetTable>`}),` — параметры инициализации связей:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`relationTable: TRelationTable`}),` — схема связующей таблицы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sourceColumn: PgColumn`}),` — колонка идентификатора исходной сущности в `,c.jsx(n.code,{children:`relationTable`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetColumn: PgColumn`}),` — колонка идентификатора целевой сущности в `,c.jsx(n.code,{children:`relationTable`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetTable: TTargetTable`}),` — схема целевой таблицы с колонками `,c.jsx(n.code,{children:`id`}),` и `,c.jsx(n.code,{children:`code`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`links: readonly CmsSeedRelationByCodeLink[]`}),` — массив связей, содержащий `,c.jsx(n.code,{children:`sourceId: number`}),` и `,c.jsx(n.code,{children:`targetCodes: readonly string[]`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`ограничения-дженериков-generic-constraints`,children:`Ограничения дженериков (Generic Constraints)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TRelationTable extends PgTable = PgTable`}),` — схема связующей таблицы, расширяющая Drizzle `,c.jsx(n.code,{children:`PgTable`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TTargetTable extends CmsDbCodeTable = CmsDbCodeTable`}),` — схема целевой таблицы с колонками `,c.jsx(n.code,{children:`id`}),` и уникальной `,c.jsx(n.code,{children:`code`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),` — завершается после вставки новых связей и пропуска уже существующих конфликтов.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { seedCmsRelationByCode } from '@dxtmisha/cms-api'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};