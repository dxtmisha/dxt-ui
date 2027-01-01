import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsDbUserRoleAbstract - Управление ролями пользователя (Abstract)`}),`
`,c.jsx(t.h1,{id:`класс-cmsdbuserroleabstract`,children:`Класс CmsDbUserRoleAbstract`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsDbUserRoleAbstract`}),` — это `,c.jsx(t.strong,{children:`абстрактный базовый класс`}),`, расширяющий `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract<TTable, TData, TFilled>`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. Он обеспечивает загрузку и кэширование ролей пользователя через связующую таблицу `,c.jsx(t.code,{children:`userRoles`}),`, проверку наличия роли (`,c.jsx(t.code,{children:`hasRole`}),`), получение копий записей ролей (`,c.jsx(t.code,{children:`getRoleData`}),`) и сериализацию в JSON с полем `,c.jsx(t.code,{children:`roles`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Кэшируемая загрузка ролей (`,c.jsx(t.code,{children:`getRoleItems`}),`)`]}),` — запрашивает роли через `,c.jsx(t.code,{children:`userRoles`}),` с помощью `,c.jsx(t.code,{children:`this.getRelation().getItems()`}),` по ключу `,c.jsx(t.code,{children:`'roles'`}),`, возвращая `,c.jsx(t.code,{children:`CmsRoleItem[]`}),` с кэшем в рамках экземпляра и его ID.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Безопасные копии записей (`,c.jsx(t.code,{children:`getRoleData`}),`)`]}),` — преобразует кэшированный список `,c.jsx(t.code,{children:`CmsRoleItem`}),` в массив клонированных снимков `,c.jsx(t.code,{children:`CmsRole[]`}),` без повторных SQL-запросов.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Нормализованная проверка роли (`,c.jsx(t.code,{children:`hasRole`}),`)`]}),` — очищает и валидирует код роли через `,c.jsx(t.code,{children:`CmsVerification.normalizeCode(roleCode, false)`}),` и сразу возвращает `,c.jsx(t.code,{children:`false`}),` без обращения к БД при некорректном коде.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Обогащённая JSON-сериализация (`,c.jsx(t.code,{children:`toJSON`}),`)`]}),` — дополняет результат `,c.jsx(t.code,{children:`super.toJSON()`}),` массивом `,c.jsx(t.code,{children:`roles: CmsRoleJson[]`}),` (через `,c.jsx(t.code,{children:`roleItem.toJSON()`}),` с правами доступа и необязательным `,c.jsx(t.code,{children:`createdOriginData`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`публичные-методы`,children:`Публичные методы`}),`
`,c.jsx(t.h4,{id:`hasrole`,children:c.jsx(t.code,{children:`hasRole`})}),`
`,c.jsx(t.p,{children:`Проверяет, назначена ли текущему пользователю роль с указанным кодом.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`roleCode: string`}),` — уникальный код роли.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),`, если роль назначена, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const isAdmin = await userItem.hasRole('  admin  ')
`})}),`
`,c.jsx(t.h4,{id:`getroledata`,children:c.jsx(t.code,{children:`getRoleData`})}),`
`,c.jsxs(t.p,{children:[`Загружает (или берёт из кэша) и возвращает массив клонированных снимков `,c.jsx(t.code,{children:`CmsRole`}),`, назначенных пользователю.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsRole[]>`}),` — список копий записей назначенных ролей.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const roles = await userItem.getRoleData()
`})}),`
`,c.jsx(t.h4,{id:`getroleitems`,children:c.jsx(t.code,{children:`getRoleItems`})}),`
`,c.jsxs(t.p,{children:[`Загружает (или возвращает из кэша) список экземпляров `,c.jsx(t.code,{children:`CmsRoleItem`}),`, связанных с пользователем через таблицу `,c.jsx(t.code,{children:`userRoles`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<CmsRoleItem[]>`}),` — кэшированный или загруженный список `,c.jsx(t.code,{children:`CmsRoleItem`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const roleItems = await userItem.getRoleItems()
`})}),`
`,c.jsx(t.h4,{id:`tojson`,children:c.jsx(t.code,{children:`toJSON`})}),`
`,c.jsxs(t.p,{children:[`Возвращает плоский объект записи (с необязательным `,c.jsx(t.code,{children:`createdOriginData`}),`), дополненный массивом `,c.jsx(t.code,{children:`roles: CmsRoleJson[]`}),`, или `,c.jsx(t.code,{children:`undefined`}),`, если снимок записи не загружен.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),` нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<(CmsDbCreatedOriginJson<TData> & { roles: CmsRoleJson[] }) | undefined>`}),` — обогащённый JSON-снимок или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const json = await userItem.toJSON()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};