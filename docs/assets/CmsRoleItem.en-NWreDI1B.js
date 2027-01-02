import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsRoleItem - Role Entity`}),`
`,c.jsx(t.h1,{id:`cmsroleitem-class`,children:`CmsRoleItem Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsRoleItem`}),` class represents a single `,c.jsx(t.strong,{children:`CMS Role`}),` entity bound to the `,c.jsx(t.code,{children:`roles`}),` Drizzle schema in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. It extends `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract<typeof roles, CmsRole>`}),`, routes operational errors through the `,c.jsx(t.code,{children:`'cms-role'`}),` `,c.jsx(t.code,{children:`ErrorCenter`}),` group (`,c.jsx(t.code,{children:`CMS_ROLE_ERROR_GROUP`}),`), and adds lazy, cached permission loading (`,c.jsx(t.code,{children:`getPermissionItems`}),`, `,c.jsx(t.code,{children:`getPermissionData`}),`, `,c.jsx(t.code,{children:`hasPermission`}),`) via the `,c.jsx(t.code,{children:`rolePermissions`}),` junction table.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Draft & Persisted Record Support`}),` — can be initialized empty (`,c.jsx(t.code,{children:`new CmsRoleItem()`}),`), with partial fields, or with a full database record snapshot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Full Inherited CRUD & Origin Resolution`}),` — inherits `,c.jsx(t.code,{children:`load(id)`}),`, `,c.jsx(t.code,{children:`loadByCode(code)`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`existsInDatabase()`}),`, `,c.jsx(t.code,{children:`setData()`}),`, `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`delete()`}),`, `,c.jsx(t.code,{children:`reset()`}),`, synchronous status setters (`,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),`, `,c.jsx(t.code,{children:`softDelete()`}),`), and cached `,c.jsx(t.code,{children:`getCreatedOriginItem()`}),` / `,c.jsx(t.code,{children:`getCreatedOriginData()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Cached Permission Relations`}),` — queries assigned permissions through `,c.jsx(t.code,{children:`rolePermissions`}),` via `,c.jsx(t.code,{children:`CmsDbRelation`}),`, wraps them into `,c.jsx(t.code,{children:`CmsPermissionItem`}),` instances sharing `,c.jsx(t.code,{children:`this.databaseInstance`}),`, and automatically invalidates the cache on `,c.jsx(t.code,{children:`load()`}),`, `,c.jsx(t.code,{children:`loadByCode()`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`reset()`}),`, and `,c.jsx(t.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Enriched Async JSON Serialization`}),` — overrides `,c.jsx(t.code,{children:`toJSON()`}),` to return `,c.jsx(t.code,{children:`CmsRoleJson`}),` containing the role snapshot, optional `,c.jsx(t.code,{children:`createdOriginData`}),`, and cloned `,c.jsx(t.code,{children:`permissions`}),` array.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type-Narrowed Accessors`}),` — narrows `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getCode()`}),`, `,c.jsx(t.code,{children:`getName()`}),`, `,c.jsx(t.code,{children:`getDescription()`}),`, `,c.jsx(t.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedAt()`}),`, and `,c.jsx(t.code,{children:`getUpdatedAt()`}),` inside `,c.jsx(t.code,{children:`if (item.hasId())`}),` checks.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.h3,{id:`new-cmsroleitem`,children:c.jsx(t.code,{children:`new CmsRoleItem`})}),`
`,c.jsxs(t.p,{children:[`Initializes a role entity wrapper bound to the `,c.jsx(t.code,{children:`roles`}),` table.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<CmsRole>`}),` — Optional trusted partial or full role record snapshot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsRoleItem`}),` — Entity wrapper instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsRoleItem } from '@dxtmisha/cms-api'

// Load a role by code and check an assigned permission
const role = new CmsRoleItem()
await role.loadByCode('admin')

if (role.hasId()) {
  const canManageUsers = await role.hasPermission('users:manage')
  const json = await role.toJSON()
}
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`assigned-permissions--serialization`,children:`Assigned Permissions & Serialization`}),`
`,c.jsx(t.h4,{id:`haspermission`,children:c.jsx(t.code,{children:`hasPermission`})}),`
`,c.jsxs(t.p,{children:[`Checks whether the role includes an assigned permission matching the normalized `,c.jsx(t.code,{children:`permissionCode`}),`. Returns `,c.jsx(t.code,{children:`false`}),` without querying the database when `,c.jsx(t.code,{children:`permissionCode`}),` is empty, whitespace-only, or invalid, or when the role has no valid `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`permissionCode: string`}),` — Permission code to check (trimmed automatically).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if the permission is assigned to the role, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const canEdit = await role.hasPermission('  posts:edit  ')
`})}),`
`,c.jsx(t.h4,{id:`getpermissiondata`,children:c.jsx(t.code,{children:`getPermissionData`})}),`
`,c.jsxs(t.p,{children:[`Loads (or reads from cache) and returns shallow-cloned `,c.jsx(t.code,{children:`CmsPermission`}),` record snapshots for all permissions assigned to this role.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsPermission[]>`}),` — List of cloned assigned permission record snapshots.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const permissionsData = await role.getPermissionData()
`})}),`
`,c.jsx(t.h4,{id:`getpermissionitems`,children:c.jsx(t.code,{children:`getPermissionItems`})}),`
`,c.jsxs(t.p,{children:[`Loads (or returns from cache) the list of `,c.jsx(t.code,{children:`CmsPermissionItem`}),` instances assigned to this role through the `,c.jsx(t.code,{children:`rolePermissions`}),` junction table via `,c.jsx(t.code,{children:`this.getRelation().getItems(...)`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsPermissionItem[]>`}),` — Shallow-copied list of wrapped `,c.jsx(t.code,{children:`CmsPermissionItem`}),` instances.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const permissionItems = await role.getPermissionItems()
`})}),`
`,c.jsx(t.h4,{id:`tojson`,children:c.jsx(t.code,{children:`toJSON`})}),`
`,c.jsxs(t.p,{children:[`Returns a plain object representation (`,c.jsx(t.code,{children:`CmsRoleJson`}),`) of the role record including optional `,c.jsx(t.code,{children:`createdOriginData`}),` and assigned `,c.jsx(t.code,{children:`permissions`}),`, or `,c.jsx(t.code,{children:`undefined`}),` when the local snapshot is empty.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsRoleJson | undefined>`}),` — Role JSON snapshot or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const json = await role.toJSON()
// { ...roleRecord, createdOriginData?: CmsCreatedOrigin, permissions: CmsPermission[] }
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`cmsrolejson`,children:`CmsRoleJson`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Extends `,c.jsx(t.code,{children:`CmsDbCreatedOriginJson<CmsRole>`}),` (`,c.jsx(t.code,{children:`CmsRole`}),` + optional `,c.jsx(t.code,{children:`createdOriginData?: CmsCreatedOrigin`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`permissions: CmsPermission[]`}),` — Assigned CMS permission record snapshots.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`inherited-api`,children:`Inherited API`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Getters`}),`: `,c.jsx(t.code,{children:`hasId()`}),`, `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getData()`}),`, `,c.jsx(t.code,{children:`getCode()`}),`, `,c.jsx(t.code,{children:`getName()`}),`, `,c.jsx(t.code,{children:`getDescription()`}),`, `,c.jsx(t.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(t.code,{children:`getCreatedOriginItem()`}),`, `,c.jsx(t.code,{children:`getCreatedOriginData()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedAt()`}),`, `,c.jsx(t.code,{children:`getUpdatedAt()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Local Mutations`}),`: `,c.jsx(t.code,{children:`setData(data?)`}),`, `,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),`, `,c.jsx(t.code,{children:`softDelete()`}),`, `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Database Operations`}),`: `,c.jsx(t.code,{children:`load(id)`}),`, `,c.jsx(t.code,{children:`loadByCode(code)`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`existsInDatabase()`}),`, `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Payload Builders`}),`: `,c.jsx(t.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(t.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};