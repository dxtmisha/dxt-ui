import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbUserPermissionAbstract - Управление правами пользователя (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmsdbuserpermissionabstract`,children:`Класс CmsDbUserPermissionAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsDbUserPermissionAbstract`}),` — это `,c.jsx(t.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(t.code,{children:`CmsDbUserRoleAbstract<TTable, TData, TFilled>`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он агрегирует, дедуплицирует и сортирует права доступа, выданные через назначенные пользователю роли, а также предоставляет нормализованные RBAC-проверки (`,c.jsx(t.code,{children:`hasPermission`}),`, `,c.jsx(t.code,{children:`hasAnyPermission`}),`, `,c.jsx(t.code,{children:`hasAllPermissions`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Агрегация прав через роли (`,c.jsx(t.code,{children:`getPermissionItems`}),`)`]}),` — получает `,c.jsx(t.code,{children:`getRoleItems()`}),`, параллельно запрашивает `,c.jsx(t.code,{children:`getPermissionItems()`}),` каждой роли (переиспользуя кэш `,c.jsx(t.code,{children:`CmsDbRelation`}),` каждой роли), удаляет дубликаты по `,c.jsx(t.code,{children:`id`}),` и сортирует по возрастанию `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Безопасные копии записей (`,c.jsx(t.code,{children:`getPermissionData`}),`)`]}),` — возвращает массив клонированных снимков `,c.jsx(t.code,{children:`CmsPermission[]`}),` в порядке возрастания `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Полный набор RBAC-проверок`}),` — реализует `,c.jsx(t.code,{children:`hasPermission`}),`, `,c.jsx(t.code,{children:`hasAnyPermission`}),` (`,c.jsx(t.code,{children:`ИЛИ`}),`) и `,c.jsx(t.code,{children:`hasAllPermissions`}),` (`,c.jsx(t.code,{children:`И`}),`) с нормализацией через `,c.jsx(t.code,{children:`CmsVerification.normalizeCode`}),` и `,c.jsx(t.code,{children:`CmsVerification.normalizeCodes`}),` без запросов к БД при пустых или некорректных кодах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ранние защитные проверки`}),` — `,c.jsx(t.code,{children:`hasAnyPermission([])`}),` возвращает `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`hasAllPermissions([])`}),` возвращает `,c.jsx(t.code,{children:`true`}),`, а наличие хотя бы одного невалидного кода в `,c.jsx(t.code,{children:`hasAllPermissions`}),` сразу даёт `,c.jsx(t.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(t.h4,{id:`hasallpermissions`,children:c.jsx(t.code,{children:`hasAllPermissions`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, есть ли у пользователя все перечисленные коды прав доступа через назначенные роли (`,c.jsx(t.code,{children:`И`}),`). Возвращает `,c.jsx(t.code,{children:`true`}),` для пустого списка и сразу `,c.jsx(t.code,{children:`false`}),`, если хотя бы один код не прошёл нормализацию.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`permissionCodes: readonly string[]`}),` — список кодов прав доступа.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если назначены все указанные права, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const canManage = await userItem.hasAllPermissions(['users:read', 'users:update'])
`})}),`
`,c.jsx(t.h4,{id:`hasanypermission`,children:c.jsx(t.code,{children:`hasAnyPermission`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, есть ли у пользователя хотя бы один из указанных кодов прав доступа через назначенные роли (`,c.jsx(t.code,{children:`ИЛИ`}),`). Некорректные и пустые элементы отфильтровываются через `,c.jsx(t.code,{children:`CmsVerification.normalizeCodes(..., false, true)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`permissionCodes: readonly string[]`}),` — список кодов прав доступа.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если назначено хотя бы одно валидное право, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const canEdit = await userItem.hasAnyPermission(['posts:update', 'posts:publish'])
`})}),`
`,c.jsx(t.h4,{id:`haspermission`,children:c.jsx(t.code,{children:`hasPermission`})}),`
`,c.jsx(t.p,{children:`Проверяет, есть ли у пользователя конкретное право доступа с указанным кодом через любую из назначенных ролей.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`permissionCode: string`}),` — код права доступа.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если право доступа назначено, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const canRead = await userItem.hasPermission('users:read')
`})}),`
`,c.jsx(t.h4,{id:`getpermissiondata`,children:c.jsx(t.code,{children:`getPermissionData`})}),`
`,c.jsxs(t.p,{children:[`Загружает (или читает через кэш связей ролей) и возвращает массив клонированных записей `,c.jsx(t.code,{children:`CmsPermission`}),`, отсортированный по ID.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsPermission[]>`}),` — уникальный список копий прав доступа по возрастанию ID.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const permissions = await userItem.getPermissionData()
`})}),`
`,c.jsx(t.h4,{id:`getpermissionitems`,children:c.jsx(t.code,{children:`getPermissionItems`})}),`
`,c.jsxs(t.p,{children:[`Загружает (или читает через кэш связей ролей) уникальный список экземпляров `,c.jsx(t.code,{children:`CmsPermissionItem`}),`, выданных через назначенные роли, отсортированный по возрастанию ID.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsPermissionItem[]>`}),` — дедуплицированный и отсортированный список `,c.jsx(t.code,{children:`CmsPermissionItem`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const permissionItems = await userItem.getPermissionItems()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};