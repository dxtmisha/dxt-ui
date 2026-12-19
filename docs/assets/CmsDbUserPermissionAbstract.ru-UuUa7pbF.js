import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbUserPermissionAbstract - Управление правами пользователя (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmsdbuserpermissionabstract`,children:`Класс CmsDbUserPermissionAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsDbUserPermissionAbstract`}),` — это `,c.jsx(n.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(n.code,{children:`CmsDbUserRoleAbstract<TTable, TData, TFilled>`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он агрегирует, дедуплицирует и сортирует права доступа, выданные через назначенные пользователю роли, а также предоставляет нормализованные RBAC-проверки (`,c.jsx(n.code,{children:`hasPermission`}),`, `,c.jsx(n.code,{children:`hasAnyPermission`}),`, `,c.jsx(n.code,{children:`hasAllPermissions`}),`).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Агрегация прав через роли (`,c.jsx(n.code,{children:`getPermissionItems`}),`)`]}),` — получает `,c.jsx(n.code,{children:`getRoleItems()`}),`, параллельно запрашивает `,c.jsx(n.code,{children:`getPermissionItems()`}),` каждой роли (переиспользуя кэш `,c.jsx(n.code,{children:`CmsDbRelation`}),` каждой роли), удаляет дубликаты по `,c.jsx(n.code,{children:`id`}),` и сортирует по возрастанию `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Безопасные копии записей (`,c.jsx(n.code,{children:`getPermissionData`}),`)`]}),` — возвращает массив клонированных снимков `,c.jsx(n.code,{children:`CmsPermission[]`}),` в порядке возрастания `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Полный набор RBAC-проверок`}),` — реализует `,c.jsx(n.code,{children:`hasPermission`}),`, `,c.jsx(n.code,{children:`hasAnyPermission`}),` (`,c.jsx(n.code,{children:`ИЛИ`}),`) и `,c.jsx(n.code,{children:`hasAllPermissions`}),` (`,c.jsx(n.code,{children:`И`}),`) с нормализацией через `,c.jsx(n.code,{children:`CmsVerification.normalizeCode`}),` и `,c.jsx(n.code,{children:`CmsVerification.normalizeCodes`}),` без запросов к БД при пустых или некорректных кодах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ранние защитные проверки`}),` — `,c.jsx(n.code,{children:`hasAnyPermission([])`}),` возвращает `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`hasAllPermissions([])`}),` возвращает `,c.jsx(n.code,{children:`true`}),`, а наличие хотя бы одного невалидного кода в `,c.jsx(n.code,{children:`hasAllPermissions`}),` сразу даёт `,c.jsx(n.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(n.h4,{id:`hasallpermissions`,children:c.jsx(n.code,{children:`hasAllPermissions`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, есть ли у пользователя все перечисленные коды прав доступа через назначенные роли (`,c.jsx(n.code,{children:`И`}),`). Возвращает `,c.jsx(n.code,{children:`true`}),` для пустого списка и сразу `,c.jsx(n.code,{children:`false`}),`, если хотя бы один код не прошёл нормализацию.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`permissionCodes: readonly string[]`}),` — список кодов прав доступа.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если назначены все указанные права, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const canManage = await userItem.hasAllPermissions(['users:read', 'users:update'])
`})}),`
`,c.jsx(n.h4,{id:`hasanypermission`,children:c.jsx(n.code,{children:`hasAnyPermission`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, есть ли у пользователя хотя бы один из указанных кодов прав доступа через назначенные роли (`,c.jsx(n.code,{children:`ИЛИ`}),`). Некорректные и пустые элементы отфильтровываются через `,c.jsx(n.code,{children:`CmsVerification.normalizeCodes(..., false, true)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`permissionCodes: readonly string[]`}),` — список кодов прав доступа.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если назначено хотя бы одно валидное право, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const canEdit = await userItem.hasAnyPermission(['posts:update', 'posts:publish'])
`})}),`
`,c.jsx(n.h4,{id:`haspermission`,children:c.jsx(n.code,{children:`hasPermission`})}),`
`,c.jsx(n.p,{children:`Проверяет, есть ли у пользователя конкретное право доступа с указанным кодом через любую из назначенных ролей.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`permissionCode: string`}),` — код права доступа.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если право доступа назначено, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const canRead = await userItem.hasPermission('users:read')
`})}),`
`,c.jsx(n.h4,{id:`getpermissiondata`,children:c.jsx(n.code,{children:`getPermissionData`})}),`
`,c.jsxs(n.p,{children:[`Загружает (или читает через кэш связей ролей) и возвращает массив клонированных записей `,c.jsx(n.code,{children:`CmsPermission`}),`, отсортированный по ID.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsPermission[]>`}),` — уникальный список копий прав доступа по возрастанию ID.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const permissions = await userItem.getPermissionData()
`})}),`
`,c.jsx(n.h4,{id:`getpermissionitems`,children:c.jsx(n.code,{children:`getPermissionItems`})}),`
`,c.jsxs(n.p,{children:[`Загружает (или читает через кэш связей ролей) уникальный список экземпляров `,c.jsx(n.code,{children:`CmsPermissionItem`}),`, выданных через назначенные роли, отсортированный по возрастанию ID.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsPermissionItem[]>`}),` — дедуплицированный и отсортированный список `,c.jsx(n.code,{children:`CmsPermissionItem`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const permissionItems = await userItem.getPermissionItems()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};