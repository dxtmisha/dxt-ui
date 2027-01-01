import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsPermissionItem - Сущность права доступа`}),`
`,c.jsx(t.h1,{id:`класс-cmspermissionitem`,children:`Класс CmsPermissionItem`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsPermissionItem`}),` представляет конкретное `,c.jsx(t.strong,{children:`право доступа CMS`}),`, привязанное к схеме Drizzle `,c.jsx(t.code,{children:`permissions`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он наследует `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract<typeof permissions, CmsPermission>`}),` и маршрутизирует операционные ошибки в группу `,c.jsx(t.code,{children:`ErrorCenter`}),` `,c.jsx(t.code,{children:`'cms-permission'`}),` (`,c.jsx(t.code,{children:`CMS_PERMISSION_ERROR_GROUP`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка черновиков и сохранённых записей`}),` — может создаваться пустым (`,c.jsx(t.code,{children:`new CmsPermissionItem()`}),`), с частичными полями или с полным снимком записи из БД.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Полный жизненный цикл CRUD и поиска`}),` — наследует `,c.jsx(t.code,{children:`load(id)`}),`, `,c.jsx(t.code,{children:`loadByCode(code)`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`existsInDatabase()`}),`, `,c.jsx(t.code,{children:`setData()`}),`, `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`delete()`}),` и `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Валидация полей и управление статусом`}),` — автоматически нормализует и проверяет `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`description`}),`, `,c.jsx(t.code,{children:`createdOrigin`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, а также временные метки `,c.jsx(t.code,{children:`createdAt`}),` / `,c.jsx(t.code,{children:`updatedAt`}),`; поддерживает синхронные цепочечные методы `,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),` и `,c.jsx(t.code,{children:`softDelete()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Связанный источник создания и асинхронный JSON`}),` — наследует кэшируемое получение `,c.jsx(t.code,{children:`getCreatedOriginItem()`}),` / `,c.jsx(t.code,{children:`getCreatedOriginData()`}),` и асинхронную сериализацию `,c.jsx(t.code,{children:`toJSON()`}),` / `,c.jsx(t.code,{children:`toJSONString()`}),` с необязательным полем `,c.jsx(t.code,{children:`createdOriginData`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сужение типов геттеров`}),` — внутри `,c.jsx(t.code,{children:`if (item.hasId())`}),` сужает возвращаемые типы `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getCode()`}),`, `,c.jsx(t.code,{children:`getName()`}),`, `,c.jsx(t.code,{children:`getDescription()`}),`, `,c.jsx(t.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedAt()`}),` и `,c.jsx(t.code,{children:`getUpdatedAt()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.h3,{id:`new-cmspermissionitem`,children:c.jsx(t.code,{children:`new CmsPermissionItem`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует обёртку записи права доступа, привязанную к таблице `,c.jsx(t.code,{children:`permissions`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<CmsPermission>`}),` — необязательный доверенный частичный или полный снимок записи права доступа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (по умолчанию `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsPermissionItem`}),` — экземпляр обёртки записи.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsPermissionItem } from '@dxtmisha/cms-api'

// Создание нового права доступа
const permission = new CmsPermissionItem()
await permission
  .setData({
    code: 'posts:publish',
    name: 'Publish Posts',
    description: 'Разрешает публикацию материалов CMS',
    createdOrigin: 'admin'
  })
  .save()

// Загрузка по уникальному коду, чтение источника и блокировка
const existing = new CmsPermissionItem()
await existing.loadByCode('posts:publish')
if (existing.hasId()) {
  const originData = await existing.getCreatedOriginData()
  await existing.block().save()
}
`})}),`
`,c.jsx(t.h2,{id:`унаследованный-api`,children:`Унаследованный API`}),`
`,c.jsxs(t.p,{children:[`Все публичные геттеры, сеттеры и операции БД наследуются из `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract`}),` и абстрактной иерархии сущностей CMS:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Геттеры`}),`: `,c.jsx(t.code,{children:`hasId()`}),`, `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getData()`}),`, `,c.jsx(t.code,{children:`getCode()`}),`, `,c.jsx(t.code,{children:`getName()`}),`, `,c.jsx(t.code,{children:`getDescription()`}),`, `,c.jsx(t.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(t.code,{children:`getCreatedOriginItem()`}),`, `,c.jsx(t.code,{children:`getCreatedOriginData()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedAt()`}),`, `,c.jsx(t.code,{children:`getUpdatedAt()`}),`, `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Локальные изменения`}),`: `,c.jsx(t.code,{children:`setData(data?)`}),`, `,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),`, `,c.jsx(t.code,{children:`softDelete()`}),`, `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Операции с БД`}),`: `,c.jsx(t.code,{children:`load(id)`}),`, `,c.jsx(t.code,{children:`loadByCode(code)`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`existsInDatabase()`}),`, `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Построители payload`}),`: `,c.jsx(t.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(t.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};