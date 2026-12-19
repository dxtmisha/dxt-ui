import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsAuthSession - Server Session Lifecycle`}),`
`,c.jsx(n.h1,{id:`cmsauthsession-class`,children:`CmsAuthSession Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsAuthSession`}),` class is the `,c.jsx(n.strong,{children:`Server-Side Session Lifecycle Manager`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. It composes `,c.jsx(n.code,{children:`CmsAuthCookie`}),`, `,c.jsx(n.code,{children:`CmsAuthToken`}),`, `,c.jsx(n.code,{children:`CmsSessionItem`}),`, `,c.jsx(n.code,{children:`CmsSessionManager`}),`, and `,c.jsx(n.code,{children:`CmsUserItem`}),` to handle opaque session creation, cookie- or token-based session resolution, sliding expiration (`,c.jsx(n.code,{children:`touch`}),`), active device listing, single/multi-device logout, and IDOR-safe session revocation.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Password-Independent Session Issuance`}),` — `,c.jsx(n.code,{children:`create(userItem)`}),` issues opaque 256-bit sessions and writes `,c.jsx(n.code,{children:`HttpOnly`}),` cookies for any verified `,c.jsx(n.code,{children:`CmsUserItem`}),` (suitable for password login, OAuth/SSO, Passkeys, and 2FA flows).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Sliding Expiration & Threshold Control`}),` — extends `,c.jsx(n.code,{children:`expiresAt`}),` and refreshes the session cookie when elapsed activity reaches `,c.jsx(n.code,{children:`slidingRefreshThresholdMs`}),` (supporting `,c.jsx(n.code,{children:`0`}),` to touch on every request), or skips extension via `,c.jsx(n.code,{children:`slidingExpiration: false`}),` or `,c.jsx(n.code,{children:`skipTouch: true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Active User Verification`}),` — `,c.jsx(n.code,{children:`resolve()`}),` and `,c.jsx(n.code,{children:`authenticate()`}),` verify both session validity and `,c.jsx(n.code,{children:`userItem.isActive()`}),`, immediately rejecting blocked or suspended accounts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`IDOR-Safe Session Management`}),` — `,c.jsx(n.code,{children:`revokeSession(userId, sessionId)`}),` enforces session ownership (`,c.jsx(n.code,{children:`notFound`}),` / `,c.jsx(n.code,{children:`forbidden`}),`), while `,c.jsx(n.code,{children:`logoutAll(userId, excludeSessionId?)`}),` supports sign-out from all devices with optional current-session preservation.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new CmsAuthSession(
  cookie?: CmsAuthCookie,
  config?: CmsAuthSessionConfig,
  databaseInstance?: CmsDbInstance
)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cookie: CmsAuthCookie = new CmsAuthCookie()`}),` — Cookie transport used to read, set, and clear session tokens.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: CmsAuthSessionConfig = {}`}),` — Session lifetime (`,c.jsx(n.code,{children:`sessionTtlMs`}),`, defaults to 7 days) and sliding expiration settings (`,c.jsx(n.code,{children:`slidingExpiration`}),`, `,c.jsx(n.code,{children:`slidingRefreshThresholdMs`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`session-creation--resolution`,children:`Session Creation & Resolution`}),`
`,c.jsx(n.h4,{id:`create`,children:c.jsx(n.code,{children:`create`})}),`
`,c.jsxs(n.p,{children:[`Generates a new opaque token via `,c.jsx(n.code,{children:`CmsAuthToken`}),`, persists its SHA-256 hash in `,c.jsx(n.code,{children:`CmsSessionItem`}),`, optionally updates `,c.jsx(n.code,{children:`userItem.lastLoginAt`}),`, writes the cookie via `,c.jsx(n.code,{children:`CmsAuthCookie`}),`, and returns the safe public authentication payload.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`userItem: CmsUserItem`}),` — Verified active user entity.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthSessionCreateOptions = {}`}),` — Optional `,c.jsx(n.code,{children:`ipAddress`}),`, `,c.jsx(n.code,{children:`userAgent`}),`, `,c.jsx(n.code,{children:`metadata`}),`, and `,c.jsx(n.code,{children:`updateLastLogin`}),` flag (defaults to `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`now: Date = new Date()`}),` — Reference current timestamp.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthLoginResult>`}),` — Created `,c.jsx(n.code,{children:`user`}),`, `,c.jsx(n.code,{children:`session`}),`, and public JSON `,c.jsx(n.code,{children:`data`}),` (without `,c.jsx(n.code,{children:`tokenHash`}),` or `,c.jsx(n.code,{children:`passwordHash`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsAuthCookie, CmsAuthSession } from '@dxtmisha/cms-api'

const sessions = new CmsAuthSession(new CmsAuthCookie('cms_session'))
const result = await sessions.create(userItem, {
  ipAddress: '203.0.113.10',
  userAgent: 'Mozilla/5.0'
})
`})}),`
`,c.jsx(n.h4,{id:`resolve`,children:c.jsx(n.code,{children:`resolve`})}),`
`,c.jsxs(n.p,{children:[`Resolves an active authenticated session from `,c.jsx(n.code,{children:`CmsAuthCookie`}),` or `,c.jsx(n.code,{children:`options.token`}),`, returning `,c.jsx(n.code,{children:`undefined`}),` when missing, expired, revoked, or owned by an inactive user. Extends sliding sessions when eligible.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthResolveOptions = {}`}),` — Optional explicit `,c.jsx(n.code,{children:`token`}),` override and `,c.jsx(n.code,{children:`skipTouch`}),` flag.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthAuthenticateResult | undefined>`}),` — Authenticated payload or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.h4,{id:`authenticate`,children:c.jsx(n.code,{children:`authenticate`})}),`
`,c.jsxs(n.p,{children:[`Same as `,c.jsx(n.code,{children:`resolve()`}),`, except it throws `,c.jsx(n.code,{children:`cms-auth:unauthorized`}),` via `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` when no valid active session is found.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: CmsAuthResolveOptions = {}`}),` — Optional explicit `,c.jsx(n.code,{children:`token`}),` override and `,c.jsx(n.code,{children:`skipTouch`}),` flag.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<CmsAuthAuthenticateResult>`}),` — Authenticated `,c.jsx(n.code,{children:`user`}),`, `,c.jsx(n.code,{children:`session`}),`, and public JSON `,c.jsx(n.code,{children:`data`}),`.`]}),`
`,c.jsx(n.h3,{id:`revocation--inspection`,children:`Revocation & Inspection`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCookie(): CmsAuthCookie`}),` — Returns the configured `,c.jsx(n.code,{children:`CmsAuthCookie`}),` transport instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getActiveSessions(userId: number, currentSessionId?: number): Promise<CmsSessionPublicItem[]>`}),` — Lists active sessions for `,c.jsx(n.code,{children:`userId`}),` with `,c.jsx(n.code,{children:`isCurrent`}),` flags.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`logout(options?: CmsAuthResolveOptions): Promise<CmsAuthLogoutResult>`}),` — Revokes the current session (if active) and clears the session cookie.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`logoutAll(userId: number, excludeSessionId?: unknown): Promise<CmsAuthLogoutAllResult>`}),` — Revokes all active sessions for `,c.jsx(n.code,{children:`userId`}),`, clearing the cookie unless a valid `,c.jsx(n.code,{children:`excludeSessionId`}),` is kept.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`revokeSession(userId: number, sessionId: number): Promise<boolean>`}),` — Revokes a specific session owned by `,c.jsx(n.code,{children:`userId`}),`, throwing `,c.jsx(n.code,{children:`cms-auth:notFound`}),` or `,c.jsx(n.code,{children:`cms-auth:forbidden`}),` on ownership mismatch.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};