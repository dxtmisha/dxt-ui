import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsPermissionItem - Permission Entity`}),`
`,c.jsx(n.h1,{id:`cmspermissionitem-class`,children:`CmsPermissionItem Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsPermissionItem`}),` class represents a single `,c.jsx(n.strong,{children:`CMS Permission`}),` entity bound to the `,c.jsx(n.code,{children:`permissions`}),` Drizzle schema in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. It extends `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract<typeof permissions, CmsPermission>`}),` and routes operational errors through the `,c.jsx(n.code,{children:`'cms-permission'`}),` `,c.jsx(n.code,{children:`ErrorCenter`}),` group (`,c.jsx(n.code,{children:`CMS_PERMISSION_ERROR_GROUP`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Draft & Persisted Record Support`}),` — can be initialized empty (`,c.jsx(n.code,{children:`new CmsPermissionItem()`}),`), with partial fields, or with a full database record snapshot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Full Inherited CRUD & Lookup Lifecycle`}),` — inherits `,c.jsx(n.code,{children:`load(id)`}),`, `,c.jsx(n.code,{children:`loadByCode(code)`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`existsInDatabase()`}),`, `,c.jsx(n.code,{children:`setData()`}),`, `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`delete()`}),`, and `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Validated Fields & Status Transitions`}),` — automatically normalizes and validates `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`description`}),`, `,c.jsx(n.code,{children:`createdOrigin`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, and `,c.jsx(n.code,{children:`createdAt`}),` / `,c.jsx(n.code,{children:`updatedAt`}),`, and supports synchronous chainable `,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),`, and `,c.jsx(n.code,{children:`softDelete()`}),` setters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Related Created Origin Resolution & Async JSON`}),` — inherits cached `,c.jsx(n.code,{children:`getCreatedOriginItem()`}),` / `,c.jsx(n.code,{children:`getCreatedOriginData()`}),` lookup and async `,c.jsx(n.code,{children:`toJSON()`}),` / `,c.jsx(n.code,{children:`toJSONString()`}),` serialization enriched with optional `,c.jsx(n.code,{children:`createdOriginData`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type-Narrowed Accessors`}),` — narrows `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getCode()`}),`, `,c.jsx(n.code,{children:`getName()`}),`, `,c.jsx(n.code,{children:`getDescription()`}),`, `,c.jsx(n.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedAt()`}),`, and `,c.jsx(n.code,{children:`getUpdatedAt()`}),` inside `,c.jsx(n.code,{children:`if (item.hasId())`}),` checks.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h3,{id:`new-cmspermissionitem`,children:c.jsx(n.code,{children:`new CmsPermissionItem`})}),`
`,c.jsxs(n.p,{children:[`Initializes a permission entity wrapper bound to the `,c.jsx(n.code,{children:`permissions`}),` table.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<CmsPermission>`}),` — Optional trusted partial or full permission record snapshot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsPermissionItem`}),` — Entity wrapper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsPermissionItem } from '@dxtmisha/cms-api'

// Create a new permission
const permission = new CmsPermissionItem()
await permission
  .setData({
    code: 'posts:publish',
    name: 'Publish Posts',
    description: 'Allows publishing CMS articles',
    createdOrigin: 'admin'
  })
  .save()

// Load by unique code, inspect origin, and block
const existing = new CmsPermissionItem()
await existing.loadByCode('posts:publish')
if (existing.hasId()) {
  const originData = await existing.getCreatedOriginData()
  await existing.block().save()
}
`})}),`
`,c.jsx(n.h2,{id:`inherited-api`,children:`Inherited API`}),`
`,c.jsxs(n.p,{children:[`All public getters, setters, and lifecycle methods are inherited from `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract`}),` and the CMS entity abstract hierarchy:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Getters`}),`: `,c.jsx(n.code,{children:`hasId()`}),`, `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getData()`}),`, `,c.jsx(n.code,{children:`getCode()`}),`, `,c.jsx(n.code,{children:`getName()`}),`, `,c.jsx(n.code,{children:`getDescription()`}),`, `,c.jsx(n.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(n.code,{children:`getCreatedOriginItem()`}),`, `,c.jsx(n.code,{children:`getCreatedOriginData()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedAt()`}),`, `,c.jsx(n.code,{children:`getUpdatedAt()`}),`, `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Local Mutations`}),`: `,c.jsx(n.code,{children:`setData(data?)`}),`, `,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),`, `,c.jsx(n.code,{children:`softDelete()`}),`, `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Database Operations`}),`: `,c.jsx(n.code,{children:`load(id)`}),`, `,c.jsx(n.code,{children:`loadByCode(code)`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`existsInDatabase()`}),`, `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Payload Builders`}),`: `,c.jsx(n.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(n.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};