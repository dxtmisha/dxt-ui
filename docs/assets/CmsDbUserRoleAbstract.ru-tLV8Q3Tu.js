import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbUserRoleAbstract - Управление ролями пользователя (Abstract)`}),`
`,c.jsx(n.h1,{id:`класс-cmsdbuserroleabstract`,children:`Класс CmsDbUserRoleAbstract`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsDbUserRoleAbstract`}),` — это `,c.jsx(n.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. Он обеспечивает загрузку и кэширование ролей пользователя через связующую таблицу `,c.jsx(n.code,{children:`userRoles`}),`, проверку наличия роли (`,c.jsx(n.code,{children:`hasRole`}),`), получение копий записей ролей (`,c.jsx(n.code,{children:`getRoleData`}),`) и сериализацию в JSON с полем `,c.jsx(n.code,{children:`roles`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Кэшируемая загрузка ролей (`,c.jsx(n.code,{children:`getRoleItems`}),`)`]}),` — запрашивает роли через `,c.jsx(n.code,{children:`userRoles`}),` с помощью `,c.jsx(n.code,{children:`this.getRelation().getItems()`}),` по ключу `,c.jsx(n.code,{children:`'roles'`}),`, возвращая `,c.jsx(n.code,{children:`CmsRoleItem[]`}),` с кэшем в рамках экземпляра и его ID.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Безопасные копии записей (`,c.jsx(n.code,{children:`getRoleData`}),`)`]}),` — преобразует кэшированный список `,c.jsx(n.code,{children:`CmsRoleItem`}),` в массив клонированных снимков `,c.jsx(n.code,{children:`CmsRole[]`}),` без повторных SQL-запросов.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Нормализованная проверка роли (`,c.jsx(n.code,{children:`hasRole`}),`)`]}),` — очищает и валидирует код роли через `,c.jsx(n.code,{children:`CmsVerification.normalizeCode(roleCode, false)`}),` и сразу возвращает `,c.jsx(n.code,{children:`false`}),` без обращения к БД при некорректном коде.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Обогащённая JSON-сериализация (`,c.jsx(n.code,{children:`toJSON`}),`)`]}),` — дополняет результат `,c.jsx(n.code,{children:`super.toJSON()`}),` массивом `,c.jsx(n.code,{children:`roles: CmsRoleJson[]`}),` (через `,c.jsx(n.code,{children:`roleItem.toJSON()`}),` с правами доступа и необязательным `,c.jsx(n.code,{children:`createdOriginData`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(n.h4,{id:`hasrole`,children:c.jsx(n.code,{children:`hasRole`})}),`
`,c.jsx(n.p,{children:`Проверяет, назначена ли текущему пользователю роль с указанным кодом.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`roleCode: string`}),` — уникальный код роли.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),`, если роль назначена, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const isAdmin = await userItem.hasRole('  admin  ')
`})}),`
`,c.jsx(n.h4,{id:`getroledata`,children:c.jsx(n.code,{children:`getRoleData`})}),`
`,c.jsxs(n.p,{children:[`Загружает (или берёт из кэша) и возвращает массив клонированных снимков `,c.jsx(n.code,{children:`CmsRole`}),`, назначенных пользователю.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsRole[]>`}),` — список копий записей назначенных ролей.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const roles = await userItem.getRoleData()
`})}),`
`,c.jsx(n.h4,{id:`getroleitems`,children:c.jsx(n.code,{children:`getRoleItems`})}),`
`,c.jsxs(n.p,{children:[`Загружает (или возвращает из кэша) список экземпляров `,c.jsx(n.code,{children:`CmsRoleItem`}),`, связанных с пользователем через таблицу `,c.jsx(n.code,{children:`userRoles`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<CmsRoleItem[]>`}),` — кэшированный или загруженный список `,c.jsx(n.code,{children:`CmsRoleItem`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const roleItems = await userItem.getRoleItems()
`})}),`
`,c.jsx(n.h4,{id:`tojson`,children:c.jsx(n.code,{children:`toJSON`})}),`
`,c.jsxs(n.p,{children:[`Возвращает плоский объект записи (с необязательным `,c.jsx(n.code,{children:`createdOriginData`}),`), дополненный массивом `,c.jsx(n.code,{children:`roles: CmsRoleJson[]`}),`, или `,c.jsx(n.code,{children:`undefined`}),`, если снимок записи не загружен.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<(CmsDbCreatedOriginJson<TData> & { roles: CmsRoleJson[] }) | undefined>`}),` — обогащённый JSON-снимок или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const json = await userItem.toJSON()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};