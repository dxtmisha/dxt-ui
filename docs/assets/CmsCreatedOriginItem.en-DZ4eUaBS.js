import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsCreatedOriginItem - Created Origin Entity`}),`
`,c.jsx(t.h1,{id:`cmscreatedoriginitem-class`,children:`CmsCreatedOriginItem Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` class represents a single `,c.jsx(t.strong,{children:`CMS Created Origin`}),` entity bound to the `,c.jsx(t.code,{children:`createdOrigins`}),` Drizzle schema in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. It extends `,c.jsx(t.code,{children:`CmsDbBasicInfoAbstract<typeof createdOrigins, CmsCreatedOrigin>`}),` and routes operational errors through the `,c.jsx(t.code,{children:`'cms-created-origin'`}),` `,c.jsx(t.code,{children:`ErrorCenter`}),` group (`,c.jsx(t.code,{children:`CMS_CREATED_ORIGIN_ERROR_GROUP`}),`).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Draft & Persisted Record Support`}),` — can be initialized empty (`,c.jsx(t.code,{children:`new CmsCreatedOriginItem()`}),`), with partial fields, or with a full database record snapshot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Full Inherited CRUD & Lookup Lifecycle`}),` — inherits `,c.jsx(t.code,{children:`load(id)`}),`, `,c.jsx(t.code,{children:`loadByCode(code)`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`existsInDatabase()`}),`, `,c.jsx(t.code,{children:`setData()`}),`, `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`delete()`}),`, and `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Validated Fields & Status Transitions`}),` — automatically normalizes and validates `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`name`}),`, `,c.jsx(t.code,{children:`description`}),`, `,c.jsx(t.code,{children:`systemStatus`}),`, and `,c.jsx(t.code,{children:`createdAt`}),` / `,c.jsx(t.code,{children:`updatedAt`}),`, and supports synchronous chainable `,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),`, and `,c.jsx(t.code,{children:`softDelete()`}),` setters.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type-Narrowed Accessors & System Guard`}),` — narrows `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getCode()`}),`, `,c.jsx(t.code,{children:`getName()`}),`, `,c.jsx(t.code,{children:`getDescription()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedAt()`}),`, and `,c.jsx(t.code,{children:`getUpdatedAt()`}),` inside `,c.jsx(t.code,{children:`if (item.hasId())`}),` checks, and overrides `,c.jsx(t.code,{children:`isSystem()`}),` to identify persisted system origins (`,c.jsx(t.code,{children:`hasId() && code === 'system'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.h3,{id:`new-cmscreatedoriginitem`,children:c.jsx(t.code,{children:`new CmsCreatedOriginItem`})}),`
`,c.jsxs(t.p,{children:[`Initializes a created origin entity wrapper bound to the `,c.jsx(t.code,{children:`createdOrigins`}),` table.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<CmsCreatedOrigin>`}),` — Optional trusted partial or full created origin record snapshot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsCreatedOriginItem`}),` — Entity wrapper instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsCreatedOriginItem } from '@dxtmisha/cms-api'

// Create a new created origin
const origin = new CmsCreatedOriginItem()
await origin
  .setData({
    code: 'web-portal',
    name: 'Web Portal',
    description: 'Records created from web portal'
  })
  .save()

// Load by unique code and block
const existing = new CmsCreatedOriginItem()
await existing.loadByCode('web-portal')
if (existing.hasId()) {
  await existing.block().save()
}
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(t.h4,{id:`issystem`,children:c.jsx(t.code,{children:`isSystem`})}),`
`,c.jsxs(t.p,{children:[`Overrides `,c.jsx(t.code,{children:`CmsDbCreatedOriginAbstract.isSystem()`}),` to check whether this persisted created origin represents the system origin (`,c.jsx(t.code,{children:`this.hasId() && (super.isSystem() || CmsVerification.normalizeCode(this.getCode(), false) === 'system')`}),`). Returns `,c.jsx(t.code,{children:`false`}),` for unsaved drafts (`,c.jsx(t.code,{children:`!hasId()`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),` if persisted and `,c.jsx(t.code,{children:`code === 'system'`}),`, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.h2,{id:`inherited-api`,children:`Inherited API`}),`
`,c.jsx(t.p,{children:`All other public getters, setters, and lifecycle methods are inherited from the CMS entity abstract hierarchy:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Getters`}),`: `,c.jsx(t.code,{children:`hasId()`}),`, `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getData()`}),`, `,c.jsx(t.code,{children:`getCode()`}),`, `,c.jsx(t.code,{children:`getName()`}),`, `,c.jsx(t.code,{children:`getDescription()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedAt()`}),`, `,c.jsx(t.code,{children:`getUpdatedAt()`}),`, `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Local Mutations`}),`: `,c.jsx(t.code,{children:`setData(data?)`}),`, `,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),`, `,c.jsx(t.code,{children:`softDelete()`}),`, `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Database Operations`}),`: `,c.jsx(t.code,{children:`load(id)`}),`, `,c.jsx(t.code,{children:`loadByCode(code)`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`existsInDatabase()`}),`, `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Payload Builders`}),`: `,c.jsx(t.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(t.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};