import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsAuthSession - Server Session Lifecycle`}),`
`,c.jsx(t.h1,{id:`cmsauthsession-class`,children:`CmsAuthSession Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsAuthSession`}),` class is the `,c.jsx(t.strong,{children:`Server-Side Session Lifecycle Manager`}),` in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. It composes `,c.jsx(t.code,{children:`CmsAuthCookie`}),`, `,c.jsx(t.code,{children:`CmsAuthToken`}),`, `,c.jsx(t.code,{children:`CmsSessionItem`}),`, `,c.jsx(t.code,{children:`CmsSessionManager`}),`, and `,c.jsx(t.code,{children:`CmsUserItem`}),` to handle opaque session creation, cookie- or token-based session resolution, sliding expiration (`,c.jsx(t.code,{children:`touch`}),`), active device listing, single/multi-device logout, and IDOR-safe session revocation.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Password-Independent Session Issuance`}),` — `,c.jsx(t.code,{children:`create(userItem)`}),` issues opaque 256-bit sessions and writes `,c.jsx(t.code,{children:`HttpOnly`}),` cookies for any verified `,c.jsx(t.code,{children:`CmsUserItem`}),` (suitable for password login, OAuth/SSO, Passkeys, and 2FA flows).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Sliding Expiration & Threshold Control`}),` — extends `,c.jsx(t.code,{children:`expiresAt`}),` and refreshes the session cookie when elapsed activity reaches `,c.jsx(t.code,{children:`slidingRefreshThresholdMs`}),` (supporting `,c.jsx(t.code,{children:`0`}),` to touch on every request), or skips extension via `,c.jsx(t.code,{children:`slidingExpiration: false`}),` or `,c.jsx(t.code,{children:`skipTouch: true`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Active User Verification`}),` — `,c.jsx(t.code,{children:`resolve()`}),` and `,c.jsx(t.code,{children:`authenticate()`}),` verify both session validity and `,c.jsx(t.code,{children:`userItem.isActive()`}),`, immediately rejecting blocked or suspended accounts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`IDOR-Safe Session Management`}),` — `,c.jsx(t.code,{children:`revokeSession(userId, sessionId)`}),` enforces session ownership (`,c.jsx(t.code,{children:`notFound`}),` / `,c.jsx(t.code,{children:`forbidden`}),`), while `,c.jsx(t.code,{children:`logoutAll(userId, excludeSessionId?)`}),` supports sign-out from all devices with optional current-session preservation.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new CmsAuthSession(
  cookie?: CmsAuthCookie,
  config?: CmsAuthSessionConfig,
  databaseInstance?: CmsDbInstance
)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cookie: CmsAuthCookie = new CmsAuthCookie()`}),` — Cookie transport used to read, set, and clear session tokens.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: CmsAuthSessionConfig = {}`}),` — Session lifetime (`,c.jsx(t.code,{children:`sessionTtlMs`}),`, defaults to 7 days) and sliding expiration settings (`,c.jsx(t.code,{children:`slidingExpiration`}),`, `,c.jsx(t.code,{children:`slidingRefreshThresholdMs`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`session-creation--resolution`,children:`Session Creation & Resolution`}),`
`,c.jsx(t.h4,{id:`create`,children:c.jsx(t.code,{children:`create`})}),`
`,c.jsxs(t.p,{children:[`Generates a new opaque token via `,c.jsx(t.code,{children:`CmsAuthToken`}),`, persists its SHA-256 hash in `,c.jsx(t.code,{children:`CmsSessionItem`}),`, optionally updates `,c.jsx(t.code,{children:`userItem.lastLoginAt`}),`, writes the cookie via `,c.jsx(t.code,{children:`CmsAuthCookie`}),`, and returns the safe public authentication payload.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`userItem: CmsUserItem`}),` — Verified active user entity.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthSessionCreateOptions = {}`}),` — Optional `,c.jsx(t.code,{children:`ipAddress`}),`, `,c.jsx(t.code,{children:`userAgent`}),`, `,c.jsx(t.code,{children:`metadata`}),`, and `,c.jsx(t.code,{children:`updateLastLogin`}),` flag (defaults to `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`now: Date = new Date()`}),` — Reference current timestamp.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsAuthLoginResult>`}),` — Created `,c.jsx(t.code,{children:`user`}),`, `,c.jsx(t.code,{children:`session`}),`, and public JSON `,c.jsx(t.code,{children:`data`}),` (without `,c.jsx(t.code,{children:`tokenHash`}),` or `,c.jsx(t.code,{children:`passwordHash`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsAuthCookie, CmsAuthSession } from '@dxtmisha/cms-api'

const sessions = new CmsAuthSession(new CmsAuthCookie('cms_session'))
const result = await sessions.create(userItem, {
  ipAddress: '203.0.113.10',
  userAgent: 'Mozilla/5.0'
})
`})}),`
`,c.jsx(t.h4,{id:`resolve`,children:c.jsx(t.code,{children:`resolve`})}),`
`,c.jsxs(t.p,{children:[`Resolves an active authenticated session from `,c.jsx(t.code,{children:`CmsAuthCookie`}),` or `,c.jsx(t.code,{children:`options.token`}),`, returning `,c.jsx(t.code,{children:`undefined`}),` when missing, expired, revoked, or owned by an inactive user. Extends sliding sessions when eligible.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthResolveOptions = {}`}),` — Optional explicit `,c.jsx(t.code,{children:`token`}),` override and `,c.jsx(t.code,{children:`skipTouch`}),` flag.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsAuthAuthenticateResult | undefined>`}),` — Authenticated payload or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.h4,{id:`authenticate`,children:c.jsx(t.code,{children:`authenticate`})}),`
`,c.jsxs(t.p,{children:[`Same as `,c.jsx(t.code,{children:`resolve()`}),`, except it throws `,c.jsx(t.code,{children:`cms-auth:unauthorized`}),` via `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` when no valid active session is found.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: CmsAuthResolveOptions = {}`}),` — Optional explicit `,c.jsx(t.code,{children:`token`}),` override and `,c.jsx(t.code,{children:`skipTouch`}),` flag.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<CmsAuthAuthenticateResult>`}),` — Authenticated `,c.jsx(t.code,{children:`user`}),`, `,c.jsx(t.code,{children:`session`}),`, and public JSON `,c.jsx(t.code,{children:`data`}),`.`]}),`
`,c.jsx(t.h3,{id:`revocation--inspection`,children:`Revocation & Inspection`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCookie(): CmsAuthCookie`}),` — Returns the configured `,c.jsx(t.code,{children:`CmsAuthCookie`}),` transport instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getActiveSessions(userId: number, currentSessionId?: number): Promise<CmsSessionPublicItem[]>`}),` — Lists active sessions for `,c.jsx(t.code,{children:`userId`}),` with `,c.jsx(t.code,{children:`isCurrent`}),` flags.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`logout(options?: CmsAuthResolveOptions): Promise<CmsAuthLogoutResult>`}),` — Revokes the current session (if active) and clears the session cookie.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`logoutAll(userId: number, excludeSessionId?: unknown): Promise<CmsAuthLogoutAllResult>`}),` — Revokes all active sessions for `,c.jsx(t.code,{children:`userId`}),`, clearing the cookie unless a valid `,c.jsx(t.code,{children:`excludeSessionId`}),` is kept.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`revokeSession(userId: number, sessionId: number): Promise<boolean>`}),` — Revokes a specific session owned by `,c.jsx(t.code,{children:`userId`}),`, throwing `,c.jsx(t.code,{children:`cms-auth:notFound`}),` or `,c.jsx(t.code,{children:`cms-auth:forbidden`}),` on ownership mismatch.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};