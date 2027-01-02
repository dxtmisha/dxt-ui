import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsUserItem - User Entity`}),`
`,c.jsx(t.h1,{id:`cmsuseritem-class`,children:`CmsUserItem Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`CmsUserItem`}),` class represents a single `,c.jsx(t.strong,{children:`CMS User`}),` entity bound to the `,c.jsx(t.code,{children:`users`}),` Drizzle schema in `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),`. It extends `,c.jsx(t.code,{children:`CmsDbUserPermissionAbstract<typeof users, CmsUserPublic, ...>`}),`, routes operational errors through the `,c.jsx(t.code,{children:`'cms-user'`}),` `,c.jsx(t.code,{children:`ErrorCenter`}),` group (`,c.jsx(t.code,{children:`CMS_USER_ERROR_GROUP`}),`), exposes type-narrowed profile and security getters, and strips `,c.jsx(t.code,{children:`passwordHash`}),` from all public snapshots (`,c.jsx(t.code,{children:`getData()`}),`, `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Draft & Persisted Record Support`}),` — supports empty drafts (`,c.jsx(t.code,{children:`new CmsUserItem()`}),`), partial drafts with optional `,c.jsx(t.code,{children:`passwordHash`}),`, and full database snapshots.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Password Hash Protection`}),` — removes `,c.jsx(t.code,{children:`passwordHash`}),` in `,c.jsx(t.code,{children:`getData()`}),`, `,c.jsx(t.code,{children:`toJSON()`}),`, and `,c.jsx(t.code,{children:`toJSONString()`}),` while preserving draft `,c.jsx(t.code,{children:`passwordHash`}),` for persistence via `,c.jsx(t.code,{children:`processCreateValues()`}),` and exposing `,c.jsx(t.code,{children:`protected getPasswordHash()`}),` for subclasses.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Avatar File Storage (`,c.jsx(t.code,{children:`CmsFile`}),`)`]}),` — provides `,c.jsx(t.code,{children:`setAvatar(file, group?)`}),` to upload, replace, or remove the user's avatar file through `,c.jsx(t.code,{children:`CmsFile`}),` (default group `,c.jsx(t.code,{children:`'user:avatar'`}),`) and persist the resulting identifier via `,c.jsx(t.code,{children:`save()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Validated CRUD & Lookups`}),` — adds `,c.jsx(t.code,{children:`loadByEmail(email)`}),` and `,c.jsx(t.code,{children:`loadByUsername(username)`}),` alongside column normalizers and validators (`,c.jsx(t.code,{children:`CmsVerification.normalizeEmail`}),`, `,c.jsx(t.code,{children:`normalizeName`}),`, `,c.jsx(t.code,{children:`normalizePhone`}),`, `,c.jsx(t.code,{children:`normalizeMetadata`}),`, `,c.jsx(t.code,{children:`normalizeOptionalText`}),`) for create and update payloads.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Role & Aggregated Permission Checks`}),` — inherits `,c.jsx(t.code,{children:`hasRole()`}),`, `,c.jsx(t.code,{children:`getRoleItems()`}),`, `,c.jsx(t.code,{children:`getRoleData()`}),`, `,c.jsx(t.code,{children:`hasPermission()`}),`, `,c.jsx(t.code,{children:`hasAnyPermission()`}),`, `,c.jsx(t.code,{children:`hasAllPermissions()`}),`, `,c.jsx(t.code,{children:`getPermissionItems()`}),`, `,c.jsx(t.code,{children:`getPermissionData()`}),`, and async `,c.jsx(t.code,{children:`toJSON()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Type-Narrowed Accessors`}),` — narrows all public profile, contact, verification, status, metadata, origin, system status, and timestamp getters inside `,c.jsx(t.code,{children:`if (item.hasId())`}),` checks.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.h3,{id:`new-cmsuseritem`,children:c.jsx(t.code,{children:`new CmsUserItem`})}),`
`,c.jsxs(t.p,{children:[`Initializes a user entity wrapper bound to the `,c.jsx(t.code,{children:`users`}),` table.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<CmsUser>`}),` — Optional trusted partial or full user record snapshot (may include `,c.jsx(t.code,{children:`passwordHash`}),` for internal creation or subclass verification).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to `,c.jsx(t.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsUserItem`}),` — Entity wrapper instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsUserItem } from '@dxtmisha/cms-api'

const user = new CmsUserItem()
await user.loadByEmail('admin@example.com')

if (user.hasId()) {
  const isActive = user.isActive()
  const canEditUsers = await user.hasPermission('users:update')
  const json = await user.toJSON()
}
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`profile--status-getters`,children:`Profile & Status Getters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isActive(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when `,c.jsx(t.code,{children:`getStatus() === CmsUserStatus.active`}),` and `,c.jsx(t.code,{children:`getSystemStatus() === CmsSystemStatus.active`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hasPassword(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when a non-empty `,c.jsx(t.code,{children:`passwordHash`}),` is present in the local snapshot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAvatar(): string | null | undefined`}),` — Returns the avatar URL or file identifier from the local snapshot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBio(): string | null | undefined`}),` — Returns the user's biography or position description.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEmail(): string | undefined`}),` — Returns the user's email address.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getEmailVerifiedAt(): Date | null | undefined`}),` — Returns the email verification timestamp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getFirstName(): string | undefined`}),` — Returns the user's first name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastLoginAt(): Date | null | undefined`}),` — Returns the last login timestamp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLastName(): string | null | undefined`}),` — Returns the user's last name.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMetadata(): CmsUserMetadata | undefined`}),` — Returns a shallow-cloned copy of the user's `,c.jsx(t.code,{children:`metadata`}),` object when present.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMiddleName(): string | null | undefined`}),` — Returns the user's middle name or patronymic.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPhone(): string | null | undefined`}),` — Returns the normalized E.164 digits-only phone number without `,c.jsx(t.code,{children:`+`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPhoneVerifiedAt(): Date | null | undefined`}),` — Returns the phone verification timestamp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStatus(): CmsUserStatus | undefined`}),` — Returns the user's account status (`,c.jsx(t.code,{children:`active`}),`, `,c.jsx(t.code,{children:`invited`}),`, `,c.jsx(t.code,{children:`blocked`}),`, `,c.jsx(t.code,{children:`suspended`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTwoFactorEnabled(): boolean | undefined`}),` — Returns whether two-factor authentication is enabled.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getUsername(): string | null | undefined`}),` — Returns the user's unique username.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`public-snapshot--lookups`,children:`Public Snapshot & Lookups`}),`
`,c.jsx(t.h4,{id:`getdata`,children:c.jsx(t.code,{children:`getData`})}),`
`,c.jsxs(t.p,{children:[`Returns a shallow-cloned public snapshot (`,c.jsx(t.code,{children:`CmsUserPublic`}),`) without `,c.jsx(t.code,{children:`passwordHash`}),` and with a shallow-cloned `,c.jsx(t.code,{children:`metadata`}),` object, or `,c.jsx(t.code,{children:`undefined`}),` when the snapshot is empty.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`CmsUserPublic | undefined`}),` — Public user snapshot without `,c.jsx(t.code,{children:`passwordHash`}),`, or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const publicUser = user.getData()
`})}),`
`,c.jsx(t.h4,{id:`setavatar`,children:c.jsx(t.code,{children:`setAvatar`})}),`
`,c.jsxs(t.p,{children:[`Uploads and stores a user avatar file via `,c.jsx(t.code,{children:`CmsFile.add(file, group)`}),` (default group `,c.jsx(t.code,{children:`'user:avatar'`}),`) and stores the resulting URL or identifier in the local snapshot and unsaved changes. Automatically removes the previous stored avatar via `,c.jsx(t.code,{children:`CmsFile.remove()`}),` when replaced with a different identifier or cleared with `,c.jsx(t.code,{children:`null`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file?: CmsFileValue | null`}),` — Avatar file payload (`,c.jsx(t.code,{children:`File`}),`, `,c.jsx(t.code,{children:`Blob`}),`, binary buffer, path/base64, or object), `,c.jsx(t.code,{children:`null`}),` to remove the avatar, or `,c.jsx(t.code,{children:`undefined`}),` to skip.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group: string | null = 'user:avatar'`}),` — Optional logical file group passed to `,c.jsx(t.code,{children:`CmsFile`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Current `,c.jsx(t.code,{children:`CmsUserItem`}),` instance for method chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await user.setAvatar(avatarBlob)
await user.save()

// Clear avatar
await user.setAvatar(null)
await user.save()
`})}),`
`,c.jsx(t.h4,{id:`setdata`,children:c.jsx(t.code,{children:`setData`})}),`
`,c.jsxs(t.p,{children:[`Updates the local snapshot and tracks dirty changes by merging allowed partial `,c.jsx(t.code,{children:`CmsUser`}),` fields (including optional `,c.jsx(t.code,{children:`passwordHash`}),` for DB persistence) while filtering forbidden columns and prototype pollution keys.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: Partial<CmsUser>`}),` — Partial or full user fields to merge.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current `,c.jsx(t.code,{children:`CmsUserItem`}),` instance for method chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await user
  .setData({ email: 'new@example.com', firstName: 'Alex' })
  .save()
`})}),`
`,c.jsx(t.h4,{id:`loadbyemail`,children:c.jsx(t.code,{children:`loadByEmail`})}),`
`,c.jsxs(t.p,{children:[`Normalizes and validates `,c.jsx(t.code,{children:`email`}),` (without throwing on invalid email formats) and loads the matching user record from PostgreSQL into the local snapshot. Resets the snapshot without hitting the database if `,c.jsx(t.code,{children:`email`}),` is invalid or empty.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`email: string`}),` — User email address to look up.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Current `,c.jsx(t.code,{children:`CmsUserItem`}),` instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await user.loadByEmail('  ALICE@Example.com  ')
`})}),`
`,c.jsx(t.h4,{id:`loadbyusername`,children:c.jsx(t.code,{children:`loadByUsername`})}),`
`,c.jsxs(t.p,{children:[`Normalizes `,c.jsx(t.code,{children:`username`}),` via `,c.jsx(t.code,{children:`CmsVerification.normalizeOptionalText`}),` and loads the matching user record from PostgreSQL into the local snapshot. Resets the snapshot without hitting the database when empty or whitespace-only.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`username: string`}),` — Unique username to look up.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Current `,c.jsx(t.code,{children:`CmsUserItem`}),` instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await user.loadByUsername('alice')
`})}),`
`,c.jsx(t.h4,{id:`setpassword`,children:c.jsx(t.code,{children:`setPassword`})}),`
`,c.jsxs(t.p,{children:[`Hashes a plain-text password via `,c.jsx(t.code,{children:`CmsPassword.hash(password)`}),` and stores the resulting `,c.jsx(t.code,{children:`passwordHash`}),` in the local snapshot and unsaved changes for database persistence.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`password: string`}),` — Non-empty plain-text password to hash.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<this>`}),` — Current `,c.jsx(t.code,{children:`CmsUserItem`}),` instance for method chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await user.setPassword('SecretPass123!')
await user.save()
`})}),`
`,c.jsx(t.h4,{id:`verifypassword`,children:c.jsx(t.code,{children:`verifyPassword`})}),`
`,c.jsxs(t.p,{children:[`Verifies a plain-text password candidate against the stored `,c.jsx(t.code,{children:`passwordHash`}),` in the local snapshot using `,c.jsx(t.code,{children:`CmsPassword.verify()`}),`. Safely returns `,c.jsx(t.code,{children:`false`}),` when no password hash is stored or the input is invalid.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`password?: unknown`}),` — Plain-text password candidate.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if the password matches the stored hash, otherwise `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const isValid = await user.verifyPassword('SecretPass123!')
`})}),`
`,c.jsx(t.h3,{id:`lookup-by-phone`,children:`Lookup by Phone`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`loadByPhone(phone: string): Promise<this>`}),` — Loads a user by normalized international phone number (E.164 digits without `,c.jsx(t.code,{children:`+`}),`) into the local snapshot.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`inherited-api`,children:`Inherited API`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Identity & Status`}),`: `,c.jsx(t.code,{children:`hasId()`}),`, `,c.jsx(t.code,{children:`getId()`}),`, `,c.jsx(t.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(t.code,{children:`getCreatedOriginItem()`}),`, `,c.jsx(t.code,{children:`getCreatedOriginData()`}),`, `,c.jsx(t.code,{children:`getSystemStatus()`}),`, `,c.jsx(t.code,{children:`getCreatedAt()`}),`, `,c.jsx(t.code,{children:`getUpdatedAt()`}),`, `,c.jsx(t.code,{children:`activate()`}),`, `,c.jsx(t.code,{children:`block()`}),`, `,c.jsx(t.code,{children:`softDelete()`}),`, `,c.jsx(t.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Database Lifecycle`}),`: `,c.jsx(t.code,{children:`load(id)`}),`, `,c.jsx(t.code,{children:`reload()`}),`, `,c.jsx(t.code,{children:`existsInDatabase()`}),`, `,c.jsx(t.code,{children:`create()`}),`, `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`save()`}),`, `,c.jsx(t.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Payload Builders`}),`: `,c.jsx(t.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(t.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Roles & Permissions`}),`: `,c.jsx(t.code,{children:`hasRole(roleCode)`}),`, `,c.jsx(t.code,{children:`getRoleItems()`}),`, `,c.jsx(t.code,{children:`getRoleData()`}),`, `,c.jsx(t.code,{children:`hasPermission(code)`}),`, `,c.jsx(t.code,{children:`hasAnyPermission(codes)`}),`, `,c.jsx(t.code,{children:`hasAllPermissions(codes)`}),`, `,c.jsx(t.code,{children:`getPermissionItems()`}),`, `,c.jsx(t.code,{children:`getPermissionData()`}),`, `,c.jsx(t.code,{children:`toJSON()`}),`, `,c.jsx(t.code,{children:`toJSONString()`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};