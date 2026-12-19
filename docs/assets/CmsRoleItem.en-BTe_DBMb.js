import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsRoleItem - Role Entity`}),`
`,c.jsx(n.h1,{id:`cmsroleitem-class`,children:`CmsRoleItem Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsRoleItem`}),` class represents a single `,c.jsx(n.strong,{children:`CMS Role`}),` entity bound to the `,c.jsx(n.code,{children:`roles`}),` Drizzle schema in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. It extends `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract<typeof roles, CmsRole>`}),`, routes operational errors through the `,c.jsx(n.code,{children:`'cms-role'`}),` `,c.jsx(n.code,{children:`ErrorCenter`}),` group (`,c.jsx(n.code,{children:`CMS_ROLE_ERROR_GROUP`}),`), and adds lazy, cached permission loading (`,c.jsx(n.code,{children:`getPermissionItems`}),`, `,c.jsx(n.code,{children:`getPermissionData`}),`, `,c.jsx(n.code,{children:`hasPermission`}),`) via the `,c.jsx(n.code,{children:`rolePermissions`}),` junction table.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Draft & Persisted Record Support`}),` — can be initialized empty (`,c.jsx(n.code,{children:`new CmsRoleItem()`}),`), with partial fields, or with a full database record snapshot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Full Inherited CRUD & Origin Resolution`}),` — inherits `,c.jsx(n.code,{children:`load(id)`}),`, `,c.jsx(n.code,{children:`loadByCode(code)`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`existsInDatabase()`}),`, `,c.jsx(n.code,{children:`setData()`}),`, `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`delete()`}),`, `,c.jsx(n.code,{children:`reset()`}),`, synchronous status setters (`,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),`, `,c.jsx(n.code,{children:`softDelete()`}),`), and cached `,c.jsx(n.code,{children:`getCreatedOriginItem()`}),` / `,c.jsx(n.code,{children:`getCreatedOriginData()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy Cached Permission Relations`}),` — queries assigned permissions through `,c.jsx(n.code,{children:`rolePermissions`}),` via `,c.jsx(n.code,{children:`CmsDbRelation`}),`, wraps them into `,c.jsx(n.code,{children:`CmsPermissionItem`}),` instances sharing `,c.jsx(n.code,{children:`this.databaseInstance`}),`, and automatically invalidates the cache on `,c.jsx(n.code,{children:`load()`}),`, `,c.jsx(n.code,{children:`loadByCode()`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`reset()`}),`, and `,c.jsx(n.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Enriched Async JSON Serialization`}),` — overrides `,c.jsx(n.code,{children:`toJSON()`}),` to return `,c.jsx(n.code,{children:`CmsRoleJson`}),` containing the role snapshot, optional `,c.jsx(n.code,{children:`createdOriginData`}),`, and cloned `,c.jsx(n.code,{children:`permissions`}),` array.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type-Narrowed Accessors`}),` — narrows `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getCode()`}),`, `,c.jsx(n.code,{children:`getName()`}),`, `,c.jsx(n.code,{children:`getDescription()`}),`, `,c.jsx(n.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedAt()`}),`, and `,c.jsx(n.code,{children:`getUpdatedAt()`}),` inside `,c.jsx(n.code,{children:`if (item.hasId())`}),` checks.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h3,{id:`new-cmsroleitem`,children:c.jsx(n.code,{children:`new CmsRoleItem`})}),`
`,c.jsxs(n.p,{children:[`Initializes a role entity wrapper bound to the `,c.jsx(n.code,{children:`roles`}),` table.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<CmsRole>`}),` — Optional trusted partial or full role record snapshot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsRoleItem`}),` — Entity wrapper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsRoleItem } from '@dxtmisha/cms-api'

// Load a role by code and check an assigned permission
const role = new CmsRoleItem()
await role.loadByCode('admin')

if (role.hasId()) {
  const canManageUsers = await role.hasPermission('users:manage')
  const json = await role.toJSON()
}
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`assigned-permissions--serialization`,children:`Assigned Permissions & Serialization`}),`
`,c.jsx(n.h4,{id:`haspermission`,children:c.jsx(n.code,{children:`hasPermission`})}),`
`,c.jsxs(n.p,{children:[`Checks whether the role includes an assigned permission matching the normalized `,c.jsx(n.code,{children:`permissionCode`}),`. Returns `,c.jsx(n.code,{children:`false`}),` without querying the database when `,c.jsx(n.code,{children:`permissionCode`}),` is empty, whitespace-only, or invalid, or when the role has no valid `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`permissionCode: string`}),` — Permission code to check (trimmed automatically).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if the permission is assigned to the role, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const canEdit = await role.hasPermission('  posts:edit  ')
`})}),`
`,c.jsx(n.h4,{id:`getpermissiondata`,children:c.jsx(n.code,{children:`getPermissionData`})}),`
`,c.jsxs(n.p,{children:[`Loads (or reads from cache) and returns shallow-cloned `,c.jsx(n.code,{children:`CmsPermission`}),` record snapshots for all permissions assigned to this role.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsPermission[]>`}),` — List of cloned assigned permission record snapshots.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const permissionsData = await role.getPermissionData()
`})}),`
`,c.jsx(n.h4,{id:`getpermissionitems`,children:c.jsx(n.code,{children:`getPermissionItems`})}),`
`,c.jsxs(n.p,{children:[`Loads (or returns from cache) the list of `,c.jsx(n.code,{children:`CmsPermissionItem`}),` instances assigned to this role through the `,c.jsx(n.code,{children:`rolePermissions`}),` junction table via `,c.jsx(n.code,{children:`this.getRelation().getItems(...)`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsPermissionItem[]>`}),` — Shallow-copied list of wrapped `,c.jsx(n.code,{children:`CmsPermissionItem`}),` instances.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const permissionItems = await role.getPermissionItems()
`})}),`
`,c.jsx(n.h4,{id:`tojson`,children:c.jsx(n.code,{children:`toJSON`})}),`
`,c.jsxs(n.p,{children:[`Returns a plain object representation (`,c.jsx(n.code,{children:`CmsRoleJson`}),`) of the role record including optional `,c.jsx(n.code,{children:`createdOriginData`}),` and assigned `,c.jsx(n.code,{children:`permissions`}),`, or `,c.jsx(n.code,{children:`undefined`}),` when the local snapshot is empty.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsRoleJson | undefined>`}),` — Role JSON snapshot or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const json = await role.toJSON()
// { ...roleRecord, createdOriginData?: CmsCreatedOrigin, permissions: CmsPermission[] }
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`cmsrolejson`,children:`CmsRoleJson`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Extends `,c.jsx(n.code,{children:`CmsDbCreatedOriginJson<CmsRole>`}),` (`,c.jsx(n.code,{children:`CmsRole`}),` + optional `,c.jsx(n.code,{children:`createdOriginData?: CmsCreatedOrigin`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`permissions: CmsPermission[]`}),` — Assigned CMS permission record snapshots.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`inherited-api`,children:`Inherited API`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Getters`}),`: `,c.jsx(n.code,{children:`hasId()`}),`, `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getData()`}),`, `,c.jsx(n.code,{children:`getCode()`}),`, `,c.jsx(n.code,{children:`getName()`}),`, `,c.jsx(n.code,{children:`getDescription()`}),`, `,c.jsx(n.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(n.code,{children:`getCreatedOriginItem()`}),`, `,c.jsx(n.code,{children:`getCreatedOriginData()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedAt()`}),`, `,c.jsx(n.code,{children:`getUpdatedAt()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Local Mutations`}),`: `,c.jsx(n.code,{children:`setData(data?)`}),`, `,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),`, `,c.jsx(n.code,{children:`softDelete()`}),`, `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Database Operations`}),`: `,c.jsx(n.code,{children:`load(id)`}),`, `,c.jsx(n.code,{children:`loadByCode(code)`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`existsInDatabase()`}),`, `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Payload Builders`}),`: `,c.jsx(n.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(n.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};