import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsRoleItem - Сущность роли`}),`
`,c.jsx(t.h1,{id:`класс-cmsroleitem`,children:`Класс CmsRoleItem`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsRoleItem`}),` представляет конкретную `,c.jsx(t.strong,{children:`роль CMS`}),`, привязанную к схеме Drizzle `,c.jsx(t.code,{children:`roles`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он наследует `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract<typeof roles, CmsRole>`}),`, маршрутизирует операционные ошибки в группу `,c.jsx(t.code,{children:`ErrorCenter`}),` `,c.jsx(t.code,{children:`'cms-role'`}),` (`,c.jsx(t.code,{children:`CMS_ROLE_ERROR_GROUP`}),`) и добавляет ленивую кэшируемую загрузку прав доступа (`,c.jsx(t.code,{children:`getPermissionItems`}),`, `,c.jsx(t.code,{children:`getPermissionData`}),`, `,c.jsx(t.code,{children:`hasPermission`}),`) через связующую таблицу `,c.jsx(t.code,{children:`rolePermissions`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка черновиков и сохранённых записей`}),` — может создаваться пустым (`,c.jsx(t.code,{children:`new CmsRoleItem()`}),`), с частичными полями или с полным снимком записи из БД.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Полный жизненный цикл CRUD и источник создания`}),` — наследует `,c.jsx(t.code,{children:`load(id)`}),`, `,c.jsx(t.code,{children:`loadByCode(code)`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`existsInDatabase()`}),`, `,c.jsx(t.code,{children:`setData()`}),`, `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`delete()`}),`, `,c.jsx(t.code,{children:`reset()`}),`, синхронные сеттеры статуса (`,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),`, `,c.jsx(t.code,{children:`softDelete()`}),`) и кэшируемые `,c.jsx(t.code,{children:`getCreatedOriginItem()`}),` / `,c.jsx(t.code,{children:`getCreatedOriginData()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивое кэширование связей прав доступа`}),` — загружает назначенные права через `,c.jsx(t.code,{children:`rolePermissions`}),` с помощью `,c.jsx(t.code,{children:`CmsDbRelation`}),`, оборачивает их в экземпляры `,c.jsx(t.code,{children:`CmsPermissionItem`}),` с общим `,c.jsx(t.code,{children:`this.databaseInstance`}),` и автоматически сбрасывает кэш при `,c.jsx(t.code,{children:`load()`}),`, `,c.jsx(t.code,{children:`loadByCode()`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`reset()`}),` и `,c.jsx(t.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обогащённая асинхронная JSON-сериализация`}),` — переопределяет `,c.jsx(t.code,{children:`toJSON()`}),` с возвратом `,c.jsx(t.code,{children:`CmsRoleJson`}),`, содержащего данные роли, необязательный `,c.jsx(t.code,{children:`createdOriginData`}),` и клонированный массив `,c.jsx(t.code,{children:`permissions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сужение типов геттеров`}),` — внутри `,c.jsx(t.code,{children:`if (item.hasId())`}),` сужает возвращаемые типы `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getCode()`}),`, `,c.jsx(t.code,{children:`getName()`}),`, `,c.jsx(t.code,{children:`getDescription()`}),`, `,c.jsx(t.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedAt()`}),` и `,c.jsx(t.code,{children:`getUpdatedAt()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.h3,{id:`new-cmsroleitem`,children:c.jsx(t.code,{children:`new CmsRoleItem`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует обёртку записи роли, привязанную к таблице `,c.jsx(t.code,{children:`roles`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<CmsRole>`}),` — необязательный доверенный частичный или полный снимок записи роли.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (по умолчанию `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`CmsRoleItem`}),` — экземпляр обёртки записи.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsRoleItem } from '@dxtmisha/cms-api'

// Загрузка роли по коду и проверка назначенного права доступа
const role = new CmsRoleItem()
await role.loadByCode('admin')

if (role.hasId()) {
  const canManageUsers = await role.hasPermission('users:manage')
  const json = await role.toJSON()
}
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`назначенные-права-доступа-и-сериализация`,children:`Назначенные права доступа и сериализация`}),`
`,c.jsx(t.h4,{id:`haspermission`,children:c.jsx(t.code,{children:`hasPermission`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, назначено ли роли право доступа с нормализованным кодом `,c.jsx(t.code,{children:`permissionCode`}),`. Возвращает `,c.jsx(t.code,{children:`false`}),` без обращения к БД при пустом, пробельном или некорректном `,c.jsx(t.code,{children:`permissionCode`}),`, либо при отсутствии валидного `,c.jsx(t.code,{children:`id`}),` роли.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`permissionCode: string`}),` — проверяемый код права доступа (автоматически очищается от крайних пробелов).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если право назначено роли, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const canEdit = await role.hasPermission('  posts:edit  ')
`})}),`
`,c.jsx(t.h4,{id:`getpermissiondata`,children:c.jsx(t.code,{children:`getPermissionData`})}),`
`,c.jsxs(t.p,{children:[`Загружает (или берёт из кэша) и возвращает неглубокие копии записей `,c.jsx(t.code,{children:`CmsPermission`}),` для всех прав доступа, назначенных этой роли.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsPermission[]>`}),` — список копий записей назначенных прав доступа.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const permissionsData = await role.getPermissionData()
`})}),`
`,c.jsx(t.h4,{id:`getpermissionitems`,children:c.jsx(t.code,{children:`getPermissionItems`})}),`
`,c.jsxs(t.p,{children:[`Загружает (или возвращает из кэша) список экземпляров `,c.jsx(t.code,{children:`CmsPermissionItem`}),`, назначенных этой роли через связующую таблицу `,c.jsx(t.code,{children:`rolePermissions`}),` с помощью `,c.jsx(t.code,{children:`this.getRelation().getItems(...)`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsPermissionItem[]>`}),` — копия списка экземпляров `,c.jsx(t.code,{children:`CmsPermissionItem`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const permissionItems = await role.getPermissionItems()
`})}),`
`,c.jsx(t.h4,{id:`tojson`,children:c.jsx(t.code,{children:`toJSON`})}),`
`,c.jsxs(t.p,{children:[`Возвращает объектное представление (`,c.jsx(t.code,{children:`CmsRoleJson`}),`) записи роли, включая необязательное поле `,c.jsx(t.code,{children:`createdOriginData`}),` и назначенные права `,c.jsx(t.code,{children:`permissions`}),`, либо `,c.jsx(t.code,{children:`undefined`}),`, если локальный снимок пуст.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsRoleJson | undefined>`}),` — JSON-снимок роли или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const json = await role.toJSON()
// { ...roleRecord, createdOriginData?: CmsCreatedOrigin, permissions: CmsPermission[] }
`})}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`cmsrolejson`,children:`CmsRoleJson`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Расширяет `,c.jsx(t.code,{children:`CmsDbCreatedOriginJson<CmsRole>`}),` (`,c.jsx(t.code,{children:`CmsRole`}),` + необязательный `,c.jsx(t.code,{children:`createdOriginData?: CmsCreatedOrigin`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`permissions: CmsPermission[]`}),` — копии записей назначенных прав доступа CMS.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`унаследованный-api`,children:`Унаследованный API`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Геттеры`}),`: `,c.jsx(t.code,{children:`hasId()`}),`, `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getData()`}),`, `,c.jsx(t.code,{children:`getCode()`}),`, `,c.jsx(t.code,{children:`getName()`}),`, `,c.jsx(t.code,{children:`getDescription()`}),`, `,c.jsx(t.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(t.code,{children:`getCreatedOriginItem()`}),`, `,c.jsx(t.code,{children:`getCreatedOriginData()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedAt()`}),`, `,c.jsx(t.code,{children:`getUpdatedAt()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Локальные изменения`}),`: `,c.jsx(t.code,{children:`setData(data?)`}),`, `,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),`, `,c.jsx(t.code,{children:`softDelete()`}),`, `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Операции с БД`}),`: `,c.jsx(t.code,{children:`load(id)`}),`, `,c.jsx(t.code,{children:`loadByCode(code)`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`existsInDatabase()`}),`, `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Построители payload`}),`: `,c.jsx(t.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(t.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};