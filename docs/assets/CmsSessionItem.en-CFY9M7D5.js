import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsSessionItem - Session Entity`}),`
`,c.jsx(n.h1,{id:`cmssessionitem-class`,children:`CmsSessionItem Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsSessionItem`}),` class represents a single `,c.jsx(n.strong,{children:`CMS Authentication Session`}),` entity bound to the `,c.jsx(n.code,{children:`sessions`}),` Drizzle schema in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. It extends `,c.jsx(n.code,{children:`CmsDbSystemStatusAbstract<typeof sessions, CmsSessionPublic, ...>`}),`, routes operational errors through the `,c.jsx(n.code,{children:`'cms-auth'`}),` `,c.jsx(n.code,{children:`ErrorCenter`}),` group (`,c.jsx(n.code,{children:`CMS_AUTH_ERROR_GROUP`}),`), exposes type-narrowed session metadata getters, and strips `,c.jsx(n.code,{children:`tokenHash`}),` from all public snapshots (`,c.jsx(n.code,{children:`getData()`}),`, `,c.jsx(n.code,{children:`toJSON()`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Token Hash Protection`}),` — removes `,c.jsx(n.code,{children:`tokenHash`}),` in `,c.jsx(n.code,{children:`getData()`}),` while preserving draft `,c.jsx(n.code,{children:`tokenHash`}),` during creation (`,c.jsx(n.code,{children:`buildCreateValues()`}),`) and preventing modification of `,c.jsx(n.code,{children:`userId`}),` and `,c.jsx(n.code,{children:`tokenHash`}),` on updates (`,c.jsx(n.code,{children:`getForbiddenUpdateColumns()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Opaque Token Lookup`}),` — hashes raw opaque session tokens via `,c.jsx(n.code,{children:`CmsAuthToken.hash()`}),` in `,c.jsx(n.code,{children:`loadByToken()`}),` or queries directly by SHA-256 hex digest via `,c.jsx(n.code,{children:`loadByTokenHash()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lifecycle & Sliding Expiration Helpers`}),` — provides `,c.jsx(n.code,{children:`isActive()`}),`, `,c.jsx(n.code,{children:`isExpired()`}),`, `,c.jsx(n.code,{children:`isRevoked()`}),`, `,c.jsx(n.code,{children:`shouldExtend()`}),`, `,c.jsx(n.code,{children:`touch()`}),`, and `,c.jsx(n.code,{children:`revoke()`}),` with fail-closed validation on invalid `,c.jsx(n.code,{children:`Date`}),` values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Input Validation & Metadata Sanitization`}),` — validates `,c.jsx(n.code,{children:`userId`}),`, `,c.jsx(n.code,{children:`tokenHash`}),`, `,c.jsx(n.code,{children:`expiresAt`}),`, `,c.jsx(n.code,{children:`lastUsedAt`}),`, `,c.jsx(n.code,{children:`revokedAt`}),`, `,c.jsx(n.code,{children:`ipAddress`}),`, `,c.jsx(n.code,{children:`userAgent`}),`, and `,c.jsx(n.code,{children:`metadata`}),` via `,c.jsx(n.code,{children:`CmsVerification`}),` on create and update payloads.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h3,{id:`new-cmssessionitem`,children:c.jsx(n.code,{children:`new CmsSessionItem`})}),`
`,c.jsxs(n.p,{children:[`Initializes a session entity wrapper bound to the `,c.jsx(n.code,{children:`sessions`}),` table.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<CmsSession>`}),` — Optional trusted partial or full session record snapshot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsSessionItem`}),` — Entity wrapper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsSessionItem } from '@dxtmisha/cms-api'

const session = new CmsSessionItem()
await session.loadByToken(rawTokenFromCookie)

if (session.hasId() && session.isActive()) {
  if (session.shouldExtend(24 * 60 * 60 * 1000)) {
    await session.touch(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
  }
}
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`status--lifecycle-checks`,children:`Status & Lifecycle Checks`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isActive(now?: Date): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when persisted (`,c.jsx(n.code,{children:`hasId()`}),`), `,c.jsx(n.code,{children:`systemStatus === CmsSystemStatus.active`}),`, not revoked, and not expired at `,c.jsx(n.code,{children:`now`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isExpired(now?: Date): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when `,c.jsx(n.code,{children:`expiresAt`}),` is missing, invalid, or `,c.jsx(n.code,{children:`<= now`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isRevoked(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when `,c.jsx(n.code,{children:`revokedAt`}),` is set or `,c.jsx(n.code,{children:`systemStatus !== CmsSystemStatus.active`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`shouldExtend(thresholdMs: number, now?: Date): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when active and elapsed time since `,c.jsx(n.code,{children:`lastUsedAt`}),` (or `,c.jsx(n.code,{children:`createdAt`}),`) is `,c.jsx(n.code,{children:`>= thresholdMs`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`session-field-getters`,children:`Session Field Getters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getExpiresAt(): Date | undefined`}),` — Returns the session expiration timestamp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getIpAddress(): string | null | undefined`}),` — Returns the client IP address recorded at session creation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastUsedAt(): Date | null | undefined`}),` — Returns the last activity timestamp used for sliding expiration.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMetadata(): CmsSessionMetadata | undefined`}),` — Returns a shallow copy of the session metadata object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getRevokedAt(): Date | null | undefined`}),` — Returns the explicit revocation timestamp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUserAgent(): string | null | undefined`}),` — Returns the client User-Agent header recorded for the session.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUserId(): number | undefined`}),` — Returns the owning user identifier.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`snapshot-lookups--mutations`,children:`Snapshot, Lookups & Mutations`}),`
`,c.jsx(n.h4,{id:`getdata`,children:c.jsx(n.code,{children:`getData`})}),`
`,c.jsxs(n.p,{children:[`Returns a shallow-cloned public snapshot (`,c.jsx(n.code,{children:`CmsSessionPublic`}),`) excluding `,c.jsx(n.code,{children:`tokenHash`}),` and with a shallow-cloned `,c.jsx(n.code,{children:`metadata`}),` object, or `,c.jsx(n.code,{children:`undefined`}),` when empty.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsSessionPublic | undefined`}),` — Public session snapshot without `,c.jsx(n.code,{children:`tokenHash`}),`, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const publicSession = session.getData()
`})}),`
`,c.jsx(n.h4,{id:`setdata`,children:c.jsx(n.code,{children:`setData`})}),`
`,c.jsxs(n.p,{children:[`Merges allowed partial `,c.jsx(n.code,{children:`CmsSession`}),` fields (including draft `,c.jsx(n.code,{children:`tokenHash`}),` prior to persistence) into the local snapshot and dirty change map.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<CmsSession>`}),` — Partial or full session fields to merge.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current `,c.jsx(n.code,{children:`CmsSessionItem`}),` instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`session.setData({ userId: 10, tokenHash, expiresAt })
`})}),`
`,c.jsx(n.h4,{id:`loadbytoken`,children:c.jsx(n.code,{children:`loadByToken`})}),`
`,c.jsxs(n.p,{children:[`Hashes a raw opaque session token via `,c.jsx(n.code,{children:`CmsAuthToken.hash()`}),` and loads the matching session record from PostgreSQL. Resets the snapshot without querying if empty, blank, or not a string.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`rawToken?: unknown`}),` — Raw opaque session token string.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Current `,c.jsx(n.code,{children:`CmsSessionItem`}),` instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await session.loadByToken(rawTokenFromCookie)
`})}),`
`,c.jsx(n.h4,{id:`loadbytokenhash`,children:c.jsx(n.code,{children:`loadByTokenHash`})}),`
`,c.jsxs(n.p,{children:[`Loads a session record by its lowercase SHA-256 hexadecimal `,c.jsx(n.code,{children:`tokenHash`}),` from PostgreSQL. Resets the snapshot if empty, blank, or not a string.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tokenHash?: unknown`}),` — SHA-256 hexadecimal token digest.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Current `,c.jsx(n.code,{children:`CmsSessionItem`}),` instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await session.loadByTokenHash(sha256Digest)
`})}),`
`,c.jsx(n.h4,{id:`touch`,children:c.jsx(n.code,{children:`touch`})}),`
`,c.jsxs(n.p,{children:[`Updates `,c.jsx(n.code,{children:`lastUsedAt`}),` (and optionally `,c.jsx(n.code,{children:`expiresAt`}),`) in the database for persisted sessions.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`nextExpiresAt?: Date`}),` — Optional extended expiration timestamp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: Date = new Date()`}),` — Activity timestamp.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Current `,c.jsx(n.code,{children:`CmsSessionItem`}),` instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await session.touch(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
`})}),`
`,c.jsx(n.h4,{id:`revoke`,children:c.jsx(n.code,{children:`revoke`})}),`
`,c.jsxs(n.p,{children:[`Marks the persisted session as revoked (`,c.jsx(n.code,{children:`revokedAt = now`}),`, `,c.jsx(n.code,{children:`systemStatus = CmsSystemStatus.deleted`}),`) and saves the change to PostgreSQL.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: Date = new Date()`}),` — Revocation timestamp.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Current `,c.jsx(n.code,{children:`CmsSessionItem`}),` instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await session.revoke()
`})}),`
`,c.jsx(n.h2,{id:`inherited-api`,children:`Inherited API`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Identity & Status`}),`: `,c.jsx(n.code,{children:`hasId()`}),`, `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedAt()`}),`, `,c.jsx(n.code,{children:`getUpdatedAt()`}),`, `,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),`, `,c.jsx(n.code,{children:`softDelete()`}),`, `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Database Lifecycle`}),`: `,c.jsx(n.code,{children:`load(id)`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`existsInDatabase()`}),`, `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Payload Builders`}),`: `,c.jsx(n.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(n.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};