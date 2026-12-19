import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsPermissionItem - Сущность права доступа`}),`
`,c.jsx(n.h1,{id:`класс-cmspermissionitem`,children:`Класс CmsPermissionItem`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsPermissionItem`}),` представляет конкретное `,c.jsx(n.strong,{children:`право доступа CMS`}),`, привязанное к схеме Drizzle `,c.jsx(n.code,{children:`permissions`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он наследует `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract<typeof permissions, CmsPermission>`}),` и маршрутизирует операционные ошибки в группу `,c.jsx(n.code,{children:`ErrorCenter`}),` `,c.jsx(n.code,{children:`'cms-permission'`}),` (`,c.jsx(n.code,{children:`CMS_PERMISSION_ERROR_GROUP`}),`).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка черновиков и сохранённых записей`}),` — может создаваться пустым (`,c.jsx(n.code,{children:`new CmsPermissionItem()`}),`), с частичными полями или с полным снимком записи из БД.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Полный жизненный цикл CRUD и поиска`}),` — наследует `,c.jsx(n.code,{children:`load(id)`}),`, `,c.jsx(n.code,{children:`loadByCode(code)`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`existsInDatabase()`}),`, `,c.jsx(n.code,{children:`setData()`}),`, `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`delete()`}),` и `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Валидация полей и управление статусом`}),` — автоматически нормализует и проверяет `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`description`}),`, `,c.jsx(n.code,{children:`createdOrigin`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, а также временные метки `,c.jsx(n.code,{children:`createdAt`}),` / `,c.jsx(n.code,{children:`updatedAt`}),`; поддерживает синхронные цепочечные методы `,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),` и `,c.jsx(n.code,{children:`softDelete()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Связанный источник создания и асинхронный JSON`}),` — наследует кэшируемое получение `,c.jsx(n.code,{children:`getCreatedOriginItem()`}),` / `,c.jsx(n.code,{children:`getCreatedOriginData()`}),` и асинхронную сериализацию `,c.jsx(n.code,{children:`toJSON()`}),` / `,c.jsx(n.code,{children:`toJSONString()`}),` с необязательным полем `,c.jsx(n.code,{children:`createdOriginData`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сужение типов геттеров`}),` — внутри `,c.jsx(n.code,{children:`if (item.hasId())`}),` сужает возвращаемые типы `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getCode()`}),`, `,c.jsx(n.code,{children:`getName()`}),`, `,c.jsx(n.code,{children:`getDescription()`}),`, `,c.jsx(n.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedAt()`}),` и `,c.jsx(n.code,{children:`getUpdatedAt()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.h3,{id:`new-cmspermissionitem`,children:c.jsx(n.code,{children:`new CmsPermissionItem`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует обёртку записи права доступа, привязанную к таблице `,c.jsx(n.code,{children:`permissions`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<CmsPermission>`}),` — необязательный доверенный частичный или полный снимок записи права доступа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (по умолчанию `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsPermissionItem`}),` — экземпляр обёртки записи.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPermissionItem } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h2,{id:`унаследованный-api`,children:`Унаследованный API`}),`
`,c.jsxs(n.p,{children:[`Все публичные геттеры, сеттеры и операции БД наследуются из `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract`}),` и абстрактной иерархии сущностей CMS:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Геттеры`}),`: `,c.jsx(n.code,{children:`hasId()`}),`, `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getData()`}),`, `,c.jsx(n.code,{children:`getCode()`}),`, `,c.jsx(n.code,{children:`getName()`}),`, `,c.jsx(n.code,{children:`getDescription()`}),`, `,c.jsx(n.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(n.code,{children:`getCreatedOriginItem()`}),`, `,c.jsx(n.code,{children:`getCreatedOriginData()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedAt()`}),`, `,c.jsx(n.code,{children:`getUpdatedAt()`}),`, `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Локальные изменения`}),`: `,c.jsx(n.code,{children:`setData(data?)`}),`, `,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),`, `,c.jsx(n.code,{children:`softDelete()`}),`, `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Операции с БД`}),`: `,c.jsx(n.code,{children:`load(id)`}),`, `,c.jsx(n.code,{children:`loadByCode(code)`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`existsInDatabase()`}),`, `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Построители payload`}),`: `,c.jsx(n.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(n.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};