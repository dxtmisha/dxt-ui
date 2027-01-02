import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsSessionItem - Session Entity`}),`
`,c.jsx(t.h1,{id:`cmssessionitem-class`,children:`CmsSessionItem Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsSessionItem`}),` class represents a single `,c.jsx(t.strong,{children:`CMS Authentication Session`}),` entity bound to the `,c.jsx(t.code,{children:`sessions`}),` Drizzle schema in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. It extends `,c.jsx(t.code,{children:`CmsDbSystemStatusAbstract<typeof sessions, CmsSessionPublic, ...>`}),`, routes operational errors through the `,c.jsx(t.code,{children:`'cms-auth'`}),` `,c.jsx(t.code,{children:`ErrorCenter`}),` group (`,c.jsx(t.code,{children:`CMS_AUTH_ERROR_GROUP`}),`), exposes type-narrowed session metadata getters, and strips `,c.jsx(t.code,{children:`tokenHash`}),` from all public snapshots (`,c.jsx(t.code,{children:`getData()`}),`, `,c.jsx(t.code,{children:`toJSON()`}),`).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Token Hash Protection`}),` — removes `,c.jsx(t.code,{children:`tokenHash`}),` in `,c.jsx(t.code,{children:`getData()`}),` while preserving draft `,c.jsx(t.code,{children:`tokenHash`}),` during creation (`,c.jsx(t.code,{children:`buildCreateValues()`}),`) and preventing modification of `,c.jsx(t.code,{children:`userId`}),` and `,c.jsx(t.code,{children:`tokenHash`}),` on updates (`,c.jsx(t.code,{children:`getForbiddenUpdateColumns()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Opaque Token Lookup`}),` — hashes raw opaque session tokens via `,c.jsx(t.code,{children:`CmsAuthToken.hash()`}),` in `,c.jsx(t.code,{children:`loadByToken()`}),` or queries directly by SHA-256 hex digest via `,c.jsx(t.code,{children:`loadByTokenHash()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lifecycle & Sliding Expiration Helpers`}),` — provides `,c.jsx(t.code,{children:`isActive()`}),`, `,c.jsx(t.code,{children:`isExpired()`}),`, `,c.jsx(t.code,{children:`isRevoked()`}),`, `,c.jsx(t.code,{children:`shouldExtend()`}),`, `,c.jsx(t.code,{children:`touch()`}),`, and `,c.jsx(t.code,{children:`revoke()`}),` with fail-closed validation on invalid `,c.jsx(t.code,{children:`Date`}),` values.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Input Validation & Metadata Sanitization`}),` — validates `,c.jsx(t.code,{children:`userId`}),`, `,c.jsx(t.code,{children:`tokenHash`}),`, `,c.jsx(t.code,{children:`expiresAt`}),`, `,c.jsx(t.code,{children:`lastUsedAt`}),`, `,c.jsx(t.code,{children:`revokedAt`}),`, `,c.jsx(t.code,{children:`ipAddress`}),`, `,c.jsx(t.code,{children:`userAgent`}),`, and `,c.jsx(t.code,{children:`metadata`}),` via `,c.jsx(t.code,{children:`CmsVerification`}),` on create and update payloads.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.h3,{id:`new-cmssessionitem`,children:c.jsx(t.code,{children:`new CmsSessionItem`})}),`
`,c.jsxs(t.p,{children:[`Initializes a session entity wrapper bound to the `,c.jsx(t.code,{children:`sessions`}),` table.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<CmsSession>`}),` — Optional trusted partial or full session record snapshot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsSessionItem`}),` — Entity wrapper instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsSessionItem } from '@dxtmisha/cms-api'

const session = new CmsSessionItem()
await session.loadByToken(rawTokenFromCookie)

if (session.hasId() && session.isActive()) {
  if (session.shouldExtend(24 * 60 * 60 * 1000)) {
    await session.touch(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
  }
}
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`status--lifecycle-checks`,children:`Status & Lifecycle Checks`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isActive(now?: Date): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when persisted (`,c.jsx(t.code,{children:`hasId()`}),`), `,c.jsx(t.code,{children:`systemStatus === CmsSystemStatus.active`}),`, not revoked, and not expired at `,c.jsx(t.code,{children:`now`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isExpired(now?: Date): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when `,c.jsx(t.code,{children:`expiresAt`}),` is missing, invalid, or `,c.jsx(t.code,{children:`<= now`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isRevoked(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when `,c.jsx(t.code,{children:`revokedAt`}),` is set or `,c.jsx(t.code,{children:`systemStatus !== CmsSystemStatus.active`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`shouldExtend(thresholdMs: number, now?: Date): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when active and elapsed time since `,c.jsx(t.code,{children:`lastUsedAt`}),` (or `,c.jsx(t.code,{children:`createdAt`}),`) is `,c.jsx(t.code,{children:`>= thresholdMs`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`session-field-getters`,children:`Session Field Getters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getExpiresAt(): Date | undefined`}),` — Returns the session expiration timestamp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getIpAddress(): string | null | undefined`}),` — Returns the client IP address recorded at session creation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastUsedAt(): Date | null | undefined`}),` — Returns the last activity timestamp used for sliding expiration.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMetadata(): CmsSessionMetadata | undefined`}),` — Returns a shallow copy of the session metadata object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getRevokedAt(): Date | null | undefined`}),` — Returns the explicit revocation timestamp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUserAgent(): string | null | undefined`}),` — Returns the client User-Agent header recorded for the session.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUserId(): number | undefined`}),` — Returns the owning user identifier.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`snapshot-lookups--mutations`,children:`Snapshot, Lookups & Mutations`}),`
`,c.jsx(t.h4,{id:`getdata`,children:c.jsx(t.code,{children:`getData`})}),`
`,c.jsxs(t.p,{children:[`Returns a shallow-cloned public snapshot (`,c.jsx(t.code,{children:`CmsSessionPublic`}),`) excluding `,c.jsx(t.code,{children:`tokenHash`}),` and with a shallow-cloned `,c.jsx(t.code,{children:`metadata`}),` object, or `,c.jsx(t.code,{children:`undefined`}),` when empty.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsSessionPublic | undefined`}),` — Public session snapshot without `,c.jsx(t.code,{children:`tokenHash`}),`, or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const publicSession = session.getData()
`})}),`
`,c.jsx(t.h4,{id:`setdata`,children:c.jsx(t.code,{children:`setData`})}),`
`,c.jsxs(t.p,{children:[`Merges allowed partial `,c.jsx(t.code,{children:`CmsSession`}),` fields (including draft `,c.jsx(t.code,{children:`tokenHash`}),` prior to persistence) into the local snapshot and dirty change map.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<CmsSession>`}),` — Partial or full session fields to merge.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current `,c.jsx(t.code,{children:`CmsSessionItem`}),` instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`session.setData({ userId: 10, tokenHash, expiresAt })
`})}),`
`,c.jsx(t.h4,{id:`loadbytoken`,children:c.jsx(t.code,{children:`loadByToken`})}),`
`,c.jsxs(t.p,{children:[`Hashes a raw opaque session token via `,c.jsx(t.code,{children:`CmsAuthToken.hash()`}),` and loads the matching session record from PostgreSQL. Resets the snapshot without querying if empty, blank, or not a string.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rawToken?: unknown`}),` — Raw opaque session token string.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Current `,c.jsx(t.code,{children:`CmsSessionItem`}),` instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await session.loadByToken(rawTokenFromCookie)
`})}),`
`,c.jsx(t.h4,{id:`loadbytokenhash`,children:c.jsx(t.code,{children:`loadByTokenHash`})}),`
`,c.jsxs(t.p,{children:[`Loads a session record by its lowercase SHA-256 hexadecimal `,c.jsx(t.code,{children:`tokenHash`}),` from PostgreSQL. Resets the snapshot if empty, blank, or not a string.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tokenHash?: unknown`}),` — SHA-256 hexadecimal token digest.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Current `,c.jsx(t.code,{children:`CmsSessionItem`}),` instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await session.loadByTokenHash(sha256Digest)
`})}),`
`,c.jsx(t.h4,{id:`touch`,children:c.jsx(t.code,{children:`touch`})}),`
`,c.jsxs(t.p,{children:[`Updates `,c.jsx(t.code,{children:`lastUsedAt`}),` (and optionally `,c.jsx(t.code,{children:`expiresAt`}),`) in the database for persisted sessions.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`nextExpiresAt?: Date`}),` — Optional extended expiration timestamp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: Date = new Date()`}),` — Activity timestamp.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Current `,c.jsx(t.code,{children:`CmsSessionItem`}),` instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await session.touch(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000))
`})}),`
`,c.jsx(t.h4,{id:`revoke`,children:c.jsx(t.code,{children:`revoke`})}),`
`,c.jsxs(t.p,{children:[`Marks the persisted session as revoked (`,c.jsx(t.code,{children:`revokedAt = now`}),`, `,c.jsx(t.code,{children:`systemStatus = CmsSystemStatus.deleted`}),`) and saves the change to PostgreSQL.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: Date = new Date()`}),` — Revocation timestamp.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Current `,c.jsx(t.code,{children:`CmsSessionItem`}),` instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await session.revoke()
`})}),`
`,c.jsx(t.h2,{id:`inherited-api`,children:`Inherited API`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Identity & Status`}),`: `,c.jsx(t.code,{children:`hasId()`}),`, `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedAt()`}),`, `,c.jsx(t.code,{children:`getUpdatedAt()`}),`, `,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),`, `,c.jsx(t.code,{children:`softDelete()`}),`, `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Database Lifecycle`}),`: `,c.jsx(t.code,{children:`load(id)`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`existsInDatabase()`}),`, `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Payload Builders`}),`: `,c.jsx(t.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(t.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};