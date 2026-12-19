import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsRoleItem - Сущность роли`}),`
`,c.jsx(n.h1,{id:`класс-cmsroleitem`,children:`Класс CmsRoleItem`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsRoleItem`}),` представляет конкретную `,c.jsx(n.strong,{children:`роль CMS`}),`, привязанную к схеме Drizzle `,c.jsx(n.code,{children:`roles`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он наследует `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract<typeof roles, CmsRole>`}),`, маршрутизирует операционные ошибки в группу `,c.jsx(n.code,{children:`ErrorCenter`}),` `,c.jsx(n.code,{children:`'cms-role'`}),` (`,c.jsx(n.code,{children:`CMS_ROLE_ERROR_GROUP`}),`) и добавляет ленивую кэшируемую загрузку прав доступа (`,c.jsx(n.code,{children:`getPermissionItems`}),`, `,c.jsx(n.code,{children:`getPermissionData`}),`, `,c.jsx(n.code,{children:`hasPermission`}),`) через связующую таблицу `,c.jsx(n.code,{children:`rolePermissions`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка черновиков и сохранённых записей`}),` — может создаваться пустым (`,c.jsx(n.code,{children:`new CmsRoleItem()`}),`), с частичными полями или с полным снимком записи из БД.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Полный жизненный цикл CRUD и источник создания`}),` — наследует `,c.jsx(n.code,{children:`load(id)`}),`, `,c.jsx(n.code,{children:`loadByCode(code)`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`existsInDatabase()`}),`, `,c.jsx(n.code,{children:`setData()`}),`, `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`delete()`}),`, `,c.jsx(n.code,{children:`reset()`}),`, синхронные сеттеры статуса (`,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),`, `,c.jsx(n.code,{children:`softDelete()`}),`) и кэшируемые `,c.jsx(n.code,{children:`getCreatedOriginItem()`}),` / `,c.jsx(n.code,{children:`getCreatedOriginData()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивое кэширование связей прав доступа`}),` — загружает назначенные права через `,c.jsx(n.code,{children:`rolePermissions`}),` с помощью `,c.jsx(n.code,{children:`CmsDbRelation`}),`, оборачивает их в экземпляры `,c.jsx(n.code,{children:`CmsPermissionItem`}),` с общим `,c.jsx(n.code,{children:`this.databaseInstance`}),` и автоматически сбрасывает кэш при `,c.jsx(n.code,{children:`load()`}),`, `,c.jsx(n.code,{children:`loadByCode()`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`reset()`}),` и `,c.jsx(n.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обогащённая асинхронная JSON-сериализация`}),` — переопределяет `,c.jsx(n.code,{children:`toJSON()`}),` с возвратом `,c.jsx(n.code,{children:`CmsRoleJson`}),`, содержащего данные роли, необязательный `,c.jsx(n.code,{children:`createdOriginData`}),` и клонированный массив `,c.jsx(n.code,{children:`permissions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сужение типов геттеров`}),` — внутри `,c.jsx(n.code,{children:`if (item.hasId())`}),` сужает возвращаемые типы `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getCode()`}),`, `,c.jsx(n.code,{children:`getName()`}),`, `,c.jsx(n.code,{children:`getDescription()`}),`, `,c.jsx(n.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedAt()`}),` и `,c.jsx(n.code,{children:`getUpdatedAt()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.h3,{id:`new-cmsroleitem`,children:c.jsx(n.code,{children:`new CmsRoleItem`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует обёртку записи роли, привязанную к таблице `,c.jsx(n.code,{children:`roles`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<CmsRole>`}),` — необязательный доверенный частичный или полный снимок записи роли.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — необязательный менеджер экземпляра БД CMS (по умолчанию `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`CmsRoleItem`}),` — экземпляр обёртки записи.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsRoleItem } from '@dxtmisha/cms-api'

// Загрузка роли по коду и проверка назначенного права доступа
const role = new CmsRoleItem()
await role.loadByCode('admin')

if (role.hasId()) {
  const canManageUsers = await role.hasPermission('users:manage')
  const json = await role.toJSON()
}
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`назначенные-права-доступа-и-сериализация`,children:`Назначенные права доступа и сериализация`}),`
`,c.jsx(n.h4,{id:`haspermission`,children:c.jsx(n.code,{children:`hasPermission`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, назначено ли роли право доступа с нормализованным кодом `,c.jsx(n.code,{children:`permissionCode`}),`. Возвращает `,c.jsx(n.code,{children:`false`}),` без обращения к БД при пустом, пробельном или некорректном `,c.jsx(n.code,{children:`permissionCode`}),`, либо при отсутствии валидного `,c.jsx(n.code,{children:`id`}),` роли.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`permissionCode: string`}),` — проверяемый код права доступа (автоматически очищается от крайних пробелов).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если право назначено роли, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const canEdit = await role.hasPermission('  posts:edit  ')
`})}),`
`,c.jsx(n.h4,{id:`getpermissiondata`,children:c.jsx(n.code,{children:`getPermissionData`})}),`
`,c.jsxs(n.p,{children:[`Загружает (или берёт из кэша) и возвращает неглубокие копии записей `,c.jsx(n.code,{children:`CmsPermission`}),` для всех прав доступа, назначенных этой роли.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsPermission[]>`}),` — список копий записей назначенных прав доступа.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const permissionsData = await role.getPermissionData()
`})}),`
`,c.jsx(n.h4,{id:`getpermissionitems`,children:c.jsx(n.code,{children:`getPermissionItems`})}),`
`,c.jsxs(n.p,{children:[`Загружает (или возвращает из кэша) список экземпляров `,c.jsx(n.code,{children:`CmsPermissionItem`}),`, назначенных этой роли через связующую таблицу `,c.jsx(n.code,{children:`rolePermissions`}),` с помощью `,c.jsx(n.code,{children:`this.getRelation().getItems(...)`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsPermissionItem[]>`}),` — копия списка экземпляров `,c.jsx(n.code,{children:`CmsPermissionItem`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const permissionItems = await role.getPermissionItems()
`})}),`
`,c.jsx(n.h4,{id:`tojson`,children:c.jsx(n.code,{children:`toJSON`})}),`
`,c.jsxs(n.p,{children:[`Возвращает объектное представление (`,c.jsx(n.code,{children:`CmsRoleJson`}),`) записи роли, включая необязательное поле `,c.jsx(n.code,{children:`createdOriginData`}),` и назначенные права `,c.jsx(n.code,{children:`permissions`}),`, либо `,c.jsx(n.code,{children:`undefined`}),`, если локальный снимок пуст.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsRoleJson | undefined>`}),` — JSON-снимок роли или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const json = await role.toJSON()
// { ...roleRecord, createdOriginData?: CmsCreatedOrigin, permissions: CmsPermission[] }
`})}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`cmsrolejson`,children:`CmsRoleJson`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Расширяет `,c.jsx(n.code,{children:`CmsDbCreatedOriginJson<CmsRole>`}),` (`,c.jsx(n.code,{children:`CmsRole`}),` + необязательный `,c.jsx(n.code,{children:`createdOriginData?: CmsCreatedOrigin`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`permissions: CmsPermission[]`}),` — копии записей назначенных прав доступа CMS.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`унаследованный-api`,children:`Унаследованный API`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Геттеры`}),`: `,c.jsx(n.code,{children:`hasId()`}),`, `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getData()`}),`, `,c.jsx(n.code,{children:`getCode()`}),`, `,c.jsx(n.code,{children:`getName()`}),`, `,c.jsx(n.code,{children:`getDescription()`}),`, `,c.jsx(n.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(n.code,{children:`getCreatedOriginItem()`}),`, `,c.jsx(n.code,{children:`getCreatedOriginData()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedAt()`}),`, `,c.jsx(n.code,{children:`getUpdatedAt()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Локальные изменения`}),`: `,c.jsx(n.code,{children:`setData(data?)`}),`, `,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),`, `,c.jsx(n.code,{children:`softDelete()`}),`, `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Операции с БД`}),`: `,c.jsx(n.code,{children:`load(id)`}),`, `,c.jsx(n.code,{children:`loadByCode(code)`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`existsInDatabase()`}),`, `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Построители payload`}),`: `,c.jsx(n.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(n.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};