import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/cms-api/Classes/CmsUserItem - User Entity`}),`
`,c.jsx(n.h1,{id:`cmsuseritem-class`,children:`CmsUserItem Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsUserItem`}),` class represents a single `,c.jsx(n.strong,{children:`CMS User`}),` entity bound to the `,c.jsx(n.code,{children:`users`}),` Drizzle schema in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),`. It extends `,c.jsx(n.code,{children:`CmsDbUserPermissionAbstract<typeof users, CmsUserPublic, ...>`}),`, routes operational errors through the `,c.jsx(n.code,{children:`'cms-user'`}),` `,c.jsx(n.code,{children:`ErrorCenter`}),` group (`,c.jsx(n.code,{children:`CMS_USER_ERROR_GROUP`}),`), exposes type-narrowed profile and security getters, and strips `,c.jsx(n.code,{children:`passwordHash`}),` from all public snapshots (`,c.jsx(n.code,{children:`getData()`}),`, `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Draft & Persisted Record Support`}),` — supports empty drafts (`,c.jsx(n.code,{children:`new CmsUserItem()`}),`), partial drafts with optional `,c.jsx(n.code,{children:`passwordHash`}),`, and full database snapshots.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Password Hash Protection`}),` — removes `,c.jsx(n.code,{children:`passwordHash`}),` in `,c.jsx(n.code,{children:`getData()`}),`, `,c.jsx(n.code,{children:`toJSON()`}),`, and `,c.jsx(n.code,{children:`toJSONString()`}),` while preserving draft `,c.jsx(n.code,{children:`passwordHash`}),` for persistence via `,c.jsx(n.code,{children:`processCreateValues()`}),` and exposing `,c.jsx(n.code,{children:`protected getPasswordHash()`}),` for subclasses.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Avatar File Storage (`,c.jsx(n.code,{children:`CmsFile`}),`)`]}),` — provides `,c.jsx(n.code,{children:`setAvatar(file, group?)`}),` to upload, replace, or remove the user's avatar file through `,c.jsx(n.code,{children:`CmsFile`}),` (default group `,c.jsx(n.code,{children:`'user:avatar'`}),`) and persist the resulting identifier via `,c.jsx(n.code,{children:`save()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Validated CRUD & Lookups`}),` — adds `,c.jsx(n.code,{children:`loadByEmail(email)`}),` and `,c.jsx(n.code,{children:`loadByUsername(username)`}),` alongside column normalizers and validators (`,c.jsx(n.code,{children:`CmsVerification.normalizeEmail`}),`, `,c.jsx(n.code,{children:`normalizeName`}),`, `,c.jsx(n.code,{children:`normalizePhone`}),`, `,c.jsx(n.code,{children:`normalizeMetadata`}),`, `,c.jsx(n.code,{children:`normalizeOptionalText`}),`) for create and update payloads.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Role & Aggregated Permission Checks`}),` — inherits `,c.jsx(n.code,{children:`hasRole()`}),`, `,c.jsx(n.code,{children:`getRoleItems()`}),`, `,c.jsx(n.code,{children:`getRoleData()`}),`, `,c.jsx(n.code,{children:`hasPermission()`}),`, `,c.jsx(n.code,{children:`hasAnyPermission()`}),`, `,c.jsx(n.code,{children:`hasAllPermissions()`}),`, `,c.jsx(n.code,{children:`getPermissionItems()`}),`, `,c.jsx(n.code,{children:`getPermissionData()`}),`, and async `,c.jsx(n.code,{children:`toJSON()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Type-Narrowed Accessors`}),` — narrows all public profile, contact, verification, status, metadata, origin, system status, and timestamp getters inside `,c.jsx(n.code,{children:`if (item.hasId())`}),` checks.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.h3,{id:`new-cmsuseritem`,children:c.jsx(n.code,{children:`new CmsUserItem`})}),`
`,c.jsxs(n.p,{children:[`Initializes a user entity wrapper bound to the `,c.jsx(n.code,{children:`users`}),` table.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<CmsUser>`}),` — Optional trusted partial or full user record snapshot (may include `,c.jsx(n.code,{children:`passwordHash`}),` for internal creation or subclass verification).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`databaseInstance?: CmsDbInstance`}),` — Optional CMS database instance manager (defaults to `,c.jsx(n.code,{children:`useCmsDb().cmsDbInstance`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsUserItem`}),` — Entity wrapper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsUserItem } from '@dxtmisha/cms-api'

const user = new CmsUserItem()
await user.loadByEmail('admin@example.com')

if (user.hasId()) {
  const isActive = user.isActive()
  const canEditUsers = await user.hasPermission('users:update')
  const json = await user.toJSON()
}
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`profile--status-getters`,children:`Profile & Status Getters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isActive(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when `,c.jsx(n.code,{children:`getStatus() === CmsUserStatus.active`}),` and `,c.jsx(n.code,{children:`getSystemStatus() === CmsSystemStatus.active`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hasPassword(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when a non-empty `,c.jsx(n.code,{children:`passwordHash`}),` is present in the local snapshot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAvatar(): string | null | undefined`}),` — Returns the avatar URL or file identifier from the local snapshot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBio(): string | null | undefined`}),` — Returns the user's biography or position description.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEmail(): string | undefined`}),` — Returns the user's email address.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getEmailVerifiedAt(): Date | null | undefined`}),` — Returns the email verification timestamp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getFirstName(): string | undefined`}),` — Returns the user's first name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastLoginAt(): Date | null | undefined`}),` — Returns the last login timestamp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLastName(): string | null | undefined`}),` — Returns the user's last name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMetadata(): CmsUserMetadata | undefined`}),` — Returns a shallow-cloned copy of the user's `,c.jsx(n.code,{children:`metadata`}),` object when present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMiddleName(): string | null | undefined`}),` — Returns the user's middle name or patronymic.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPhone(): string | null | undefined`}),` — Returns the normalized E.164 digits-only phone number without `,c.jsx(n.code,{children:`+`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPhoneVerifiedAt(): Date | null | undefined`}),` — Returns the phone verification timestamp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStatus(): CmsUserStatus | undefined`}),` — Returns the user's account status (`,c.jsx(n.code,{children:`active`}),`, `,c.jsx(n.code,{children:`invited`}),`, `,c.jsx(n.code,{children:`blocked`}),`, `,c.jsx(n.code,{children:`suspended`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTwoFactorEnabled(): boolean | undefined`}),` — Returns whether two-factor authentication is enabled.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getUsername(): string | null | undefined`}),` — Returns the user's unique username.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`public-snapshot--lookups`,children:`Public Snapshot & Lookups`}),`
`,c.jsx(n.h4,{id:`getdata`,children:c.jsx(n.code,{children:`getData`})}),`
`,c.jsxs(n.p,{children:[`Returns a shallow-cloned public snapshot (`,c.jsx(n.code,{children:`CmsUserPublic`}),`) without `,c.jsx(n.code,{children:`passwordHash`}),` and with a shallow-cloned `,c.jsx(n.code,{children:`metadata`}),` object, or `,c.jsx(n.code,{children:`undefined`}),` when the snapshot is empty.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`CmsUserPublic | undefined`}),` — Public user snapshot without `,c.jsx(n.code,{children:`passwordHash`}),`, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const publicUser = user.getData()
`})}),`
`,c.jsx(n.h4,{id:`setavatar`,children:c.jsx(n.code,{children:`setAvatar`})}),`
`,c.jsxs(n.p,{children:[`Uploads and stores a user avatar file via `,c.jsx(n.code,{children:`CmsFile.add(file, group)`}),` (default group `,c.jsx(n.code,{children:`'user:avatar'`}),`) and stores the resulting URL or identifier in the local snapshot and unsaved changes. Automatically removes the previous stored avatar via `,c.jsx(n.code,{children:`CmsFile.remove()`}),` when replaced with a different identifier or cleared with `,c.jsx(n.code,{children:`null`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file?: CmsFileValue | null`}),` — Avatar file payload (`,c.jsx(n.code,{children:`File`}),`, `,c.jsx(n.code,{children:`Blob`}),`, binary buffer, path/base64, or object), `,c.jsx(n.code,{children:`null`}),` to remove the avatar, or `,c.jsx(n.code,{children:`undefined`}),` to skip.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group: string | null = 'user:avatar'`}),` — Optional logical file group passed to `,c.jsx(n.code,{children:`CmsFile`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Current `,c.jsx(n.code,{children:`CmsUserItem`}),` instance for method chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await user.setAvatar(avatarBlob)
await user.save()

// Clear avatar
await user.setAvatar(null)
await user.save()
`})}),`
`,c.jsx(n.h4,{id:`setdata`,children:c.jsx(n.code,{children:`setData`})}),`
`,c.jsxs(n.p,{children:[`Updates the local snapshot and tracks dirty changes by merging allowed partial `,c.jsx(n.code,{children:`CmsUser`}),` fields (including optional `,c.jsx(n.code,{children:`passwordHash`}),` for DB persistence) while filtering forbidden columns and prototype pollution keys.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: Partial<CmsUser>`}),` — Partial or full user fields to merge.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current `,c.jsx(n.code,{children:`CmsUserItem`}),` instance for method chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await user
  .setData({ email: 'new@example.com', firstName: 'Alex' })
  .save()
`})}),`
`,c.jsx(n.h4,{id:`loadbyemail`,children:c.jsx(n.code,{children:`loadByEmail`})}),`
`,c.jsxs(n.p,{children:[`Normalizes and validates `,c.jsx(n.code,{children:`email`}),` (without throwing on invalid email formats) and loads the matching user record from PostgreSQL into the local snapshot. Resets the snapshot without hitting the database if `,c.jsx(n.code,{children:`email`}),` is invalid or empty.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`email: string`}),` — User email address to look up.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Current `,c.jsx(n.code,{children:`CmsUserItem`}),` instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await user.loadByEmail('  ALICE@Example.com  ')
`})}),`
`,c.jsx(n.h4,{id:`loadbyusername`,children:c.jsx(n.code,{children:`loadByUsername`})}),`
`,c.jsxs(n.p,{children:[`Normalizes `,c.jsx(n.code,{children:`username`}),` via `,c.jsx(n.code,{children:`CmsVerification.normalizeOptionalText`}),` and loads the matching user record from PostgreSQL into the local snapshot. Resets the snapshot without hitting the database when empty or whitespace-only.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`username: string`}),` — Unique username to look up.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Current `,c.jsx(n.code,{children:`CmsUserItem`}),` instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await user.loadByUsername('alice')
`})}),`
`,c.jsx(n.h4,{id:`setpassword`,children:c.jsx(n.code,{children:`setPassword`})}),`
`,c.jsxs(n.p,{children:[`Hashes a plain-text password via `,c.jsx(n.code,{children:`CmsPassword.hash(password)`}),` and stores the resulting `,c.jsx(n.code,{children:`passwordHash`}),` in the local snapshot and unsaved changes for database persistence.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password: string`}),` — Non-empty plain-text password to hash.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<this>`}),` — Current `,c.jsx(n.code,{children:`CmsUserItem`}),` instance for method chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await user.setPassword('SecretPass123!')
await user.save()
`})}),`
`,c.jsx(n.h4,{id:`verifypassword`,children:c.jsx(n.code,{children:`verifyPassword`})}),`
`,c.jsxs(n.p,{children:[`Verifies a plain-text password candidate against the stored `,c.jsx(n.code,{children:`passwordHash`}),` in the local snapshot using `,c.jsx(n.code,{children:`CmsPassword.verify()`}),`. Safely returns `,c.jsx(n.code,{children:`false`}),` when no password hash is stored or the input is invalid.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`password?: unknown`}),` — Plain-text password candidate.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if the password matches the stored hash, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const isValid = await user.verifyPassword('SecretPass123!')
`})}),`
`,c.jsx(n.h3,{id:`lookup-by-phone`,children:`Lookup by Phone`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`loadByPhone(phone: string): Promise<this>`}),` — Loads a user by normalized international phone number (E.164 digits without `,c.jsx(n.code,{children:`+`}),`) into the local snapshot.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`inherited-api`,children:`Inherited API`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Identity & Status`}),`: `,c.jsx(n.code,{children:`hasId()`}),`, `,c.jsx(n.code,{children:`getId()`}),`, `,c.jsx(n.code,{children:`getCreatedOrigin()`}),`, `,c.jsx(n.code,{children:`getCreatedOriginItem()`}),`, `,c.jsx(n.code,{children:`getCreatedOriginData()`}),`, `,c.jsx(n.code,{children:`getSystemStatus()`}),`, `,c.jsx(n.code,{children:`getCreatedAt()`}),`, `,c.jsx(n.code,{children:`getUpdatedAt()`}),`, `,c.jsx(n.code,{children:`activate()`}),`, `,c.jsx(n.code,{children:`block()`}),`, `,c.jsx(n.code,{children:`softDelete()`}),`, `,c.jsx(n.code,{children:`reset()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Database Lifecycle`}),`: `,c.jsx(n.code,{children:`load(id)`}),`, `,c.jsx(n.code,{children:`reload()`}),`, `,c.jsx(n.code,{children:`existsInDatabase()`}),`, `,c.jsx(n.code,{children:`create()`}),`, `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`save()`}),`, `,c.jsx(n.code,{children:`delete()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Payload Builders`}),`: `,c.jsx(n.code,{children:`buildCreateValues(input?)`}),`, `,c.jsx(n.code,{children:`buildUpdateValues(input?)`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Roles & Permissions`}),`: `,c.jsx(n.code,{children:`hasRole(roleCode)`}),`, `,c.jsx(n.code,{children:`getRoleItems()`}),`, `,c.jsx(n.code,{children:`getRoleData()`}),`, `,c.jsx(n.code,{children:`hasPermission(code)`}),`, `,c.jsx(n.code,{children:`hasAnyPermission(codes)`}),`, `,c.jsx(n.code,{children:`hasAllPermissions(codes)`}),`, `,c.jsx(n.code,{children:`getPermissionItems()`}),`, `,c.jsx(n.code,{children:`getPermissionData()`}),`, `,c.jsx(n.code,{children:`toJSON()`}),`, `,c.jsx(n.code,{children:`toJSONString()`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};