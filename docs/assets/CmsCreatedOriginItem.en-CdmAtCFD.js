import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsCreatedOriginItem - Created Origin Entity`}),`
`,c.jsx(n.h1,{id:`cmscreatedoriginitem-class`,children:`CmsCreatedOriginItem Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` class represents a single `,c.jsx(n.strong,{children:`CMS Created Origin`}),` entity bound to the `,c.jsx(n.code,{children:`createdOrigins`}),` Drizzle schema in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. It extends `,c.jsx(n.code,{children:`CmsDbBasicInfoAbstract<typeof createdOrigins, CmsCreatedOrigin>`}),` and routes operational errors through the `,c.jsx(n.code,{children:`'cms-created-origin'`}),` `,c.jsx(n.code,{children:`ErrorCenter`}),` group (`,c.jsx(n.code,{children:`CMS_CREATED_ORIGIN_ERROR_GROUP`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Draft & Persisted Record Support`}),` — can be initialized empty (`,c.jsx(n.code,{children:`new CmsCreatedOriginItem()`}),`), with partial fields, or with a full database record snapshot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Full Inherited CRUD & Lookup Lifecycle`}),` — inherits `,c.jsx(n.code,{children:`load(id)`}),`, `,c.jsx(n.code,{children:`loadByCode(code)`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`existsInDatabase()`}),`, `,c.jsx(n.code,{children:`setData()`}),`, `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`delete()`}),`, and `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Validated Fields & Status Transitions`}),` — automatically normalizes and validates `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`name`}),`, `,c.jsx(n.code,{children:`description`}),`, `,c.jsx(n.code,{children:`systemStatus`}),`, and `,c.jsx(n.code,{children:`createdAt`}),` / `,c.jsx(n.code,{children:`updatedAt`}),`, and supports synchronous chainable `,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),`, and `,c.jsx(n.code,{children:`softDelete()`}),` setters.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type-Narrowed Accessors & System Guard`}),` — narrows `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getCode()`}),`, `,c.jsx(n.code,{children:`getName()`}),`, `,c.jsx(n.code,{children:`getDescription()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedAt()`}),`, and `,c.jsx(n.code,{children:`getUpdatedAt()`}),` inside `,c.jsx(n.code,{children:`if (item.hasId())`}),` checks, and overrides `,c.jsx(n.code,{children:`isSystem()`}),` to identify persisted system origins (`,c.jsx(n.code,{children:`hasId() && code === 'system'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h3,{id:`new-cmscreatedoriginitem`,children:c.jsx(n.code,{children:`new CmsCreatedOriginItem`})}),`
`,c.jsxs(n.p,{children:[`Initializes a created origin entity wrapper bound to the `,c.jsx(n.code,{children:`createdOrigins`}),` table.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<CmsCreatedOrigin>`}),` — Optional trusted partial or full created origin record snapshot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsCreatedOriginItem`}),` — Entity wrapper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsCreatedOriginItem } from '@dxtmisha/cms-api'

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
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`public-methods`,children:`Public Methods`}),`
`,c.jsx(n.h4,{id:`issystem`,children:c.jsx(n.code,{children:`isSystem`})}),`
`,c.jsxs(n.p,{children:[`Overrides `,c.jsx(n.code,{children:`CmsDbCreatedOriginAbstract.isSystem()`}),` to check whether this persisted created origin represents the system origin (`,c.jsx(n.code,{children:`this.hasId() && (super.isSystem() || CmsVerification.normalizeCode(this.getCode(), false) === 'system')`}),`). Returns `,c.jsx(n.code,{children:`false`}),` for unsaved drafts (`,c.jsx(n.code,{children:`!hasId()`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if persisted and `,c.jsx(n.code,{children:`code === 'system'`}),`, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.h2,{id:`inherited-api`,children:`Inherited API`}),`
`,c.jsx(n.p,{children:`All other public getters, setters, and lifecycle methods are inherited from the CMS entity abstract hierarchy:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Getters`}),`: `,c.jsx(n.code,{children:`hasId()`}),`, `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getData()`}),`, `,c.jsx(n.code,{children:`getCode()`}),`, `,c.jsx(n.code,{children:`getName()`}),`, `,c.jsx(n.code,{children:`getDescription()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedAt()`}),`, `,c.jsx(n.code,{children:`getUpdatedAt()`}),`, `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Local Mutations`}),`: `,c.jsx(n.code,{children:`setData(data?)`}),`, `,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),`, `,c.jsx(n.code,{children:`softDelete()`}),`, `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Database Operations`}),`: `,c.jsx(n.code,{children:`load(id)`}),`, `,c.jsx(n.code,{children:`loadByCode(code)`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`existsInDatabase()`}),`, `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Payload Builders`}),`: `,c.jsx(n.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(n.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};