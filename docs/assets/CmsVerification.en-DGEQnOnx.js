import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/cms-api/Classes/CmsVerification - Domain Validation (Static)`}),`
`,c.jsx(n.h1,{id:`cmsverification-class`,children:`CmsVerification Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`CmsVerification`}),` class is a `,c.jsx(n.strong,{children:`Static Utility Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` for validating and normalizing CMS domain inputs (identifiers, entity codes, email addresses, group/key names, metadata objects, display names, optional text fields, page numbers, phone numbers, TTL durations, and custom predicates) with centralized error reporting via `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` under `,c.jsx(n.code,{children:`CMS_VERIFICATION_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-verification'`}),`).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Unified Throw-or-Check Mode (`,c.jsx(n.code,{children:`isError`}),`)`]}),` — every method supports throwing an `,c.jsx(n.code,{children:`ErrorCenterError`}),` when `,c.jsx(n.code,{children:`isError = true`}),` (default) or returning a safe fallback (`,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`[]`}),`, or `,c.jsx(n.code,{children:`null`}),`) without side effects when `,c.jsx(n.code,{children:`isError = false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`TypeScript Type Guard (`,c.jsx(n.code,{children:`isPositiveInteger`}),`)`]}),` — narrows `,c.jsx(n.code,{children:`unknown`}),` values to positive safe integers (`,c.jsx(n.code,{children:`number`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Centralized Domain Error Codes`}),` — reports standardized verification codes (`,c.jsx(n.code,{children:`invalidId`}),`, `,c.jsx(n.code,{children:`invalidCode`}),`, `,c.jsx(n.code,{children:`invalidEmail`}),`, `,c.jsx(n.code,{children:`invalidName`}),`, `,c.jsx(n.code,{children:`invalidPhone`}),`, `,c.jsx(n.code,{children:`invalid`}),`) with structured `,c.jsx(n.code,{children:`details`}),` payloads through `,c.jsx(n.code,{children:`ErrorCenterThrow.on()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Whitespace & Nullish Normalization`}),` — consistently trims strings, blocks whitespace inside entity codes, and normalizes optional text values via `,c.jsx(n.code,{children:`toOptionalText()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`validation--normalization`,children:`Validation & Normalization`}),`
`,c.jsx(n.h4,{id:`cmsverificationispositiveinteger`,children:c.jsx(n.code,{children:`CmsVerification.isPositiveInteger`})}),`
`,c.jsxs(n.p,{children:[`Checks whether a value is a positive safe integer (`,c.jsx(n.code,{children:`> 0`}),` and `,c.jsx(n.code,{children:`<= Number.MAX_SAFE_INTEGER`}),`) and optionally reports a `,c.jsx(n.code,{children:`cms-verification:invalidId`}),` error on failure.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Value to validate.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — Whether to throw `,c.jsx(n.code,{children:`ErrorCenterError`}),` when validation fails.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`value is number`}),` — `,c.jsx(n.code,{children:`true`}),` if the value is a positive safe integer, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.isPositiveInteger(42) // true
CmsVerification.isPositiveInteger(0, false) // false (no error thrown)
CmsVerification.isPositiveInteger(-1) // throws ErrorCenterError (cms-verification:invalidId)
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizecode`,children:c.jsx(n.code,{children:`CmsVerification.normalizeCode`})}),`
`,c.jsxs(n.p,{children:[`Trims and validates a non-empty unique entity code containing no whitespace characters. Reports `,c.jsx(n.code,{children:`cms-verification:invalidCode`}),` on failure when `,c.jsx(n.code,{children:`isError`}),` is `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: unknown`}),` — Raw entity code value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — Whether to throw `,c.jsx(n.code,{children:`ErrorCenterError`}),` when validation fails.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — Trimmed valid code, or `,c.jsx(n.code,{children:`''`}),` when invalid and `,c.jsx(n.code,{children:`isError`}),` is `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeCode('  users:read  ') // 'users:read'
CmsVerification.normalizeCode('bad code', false) // ''
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizecodes`,children:c.jsx(n.code,{children:`CmsVerification.normalizeCodes`})}),`
`,c.jsxs(n.p,{children:[`Normalizes and validates a list of non-empty unique entity codes without whitespace. When `,c.jsx(n.code,{children:`codes`}),` is not an array or any element is invalid, reports `,c.jsx(n.code,{children:`cms-verification:invalidCode`}),` if `,c.jsx(n.code,{children:`isError`}),` is `,c.jsx(n.code,{children:`true`}),`, or returns `,c.jsx(n.code,{children:`[]`}),` / `,c.jsx(n.code,{children:`''`}),` slots when `,c.jsx(n.code,{children:`isError`}),` is `,c.jsx(n.code,{children:`false`}),`. Passing `,c.jsx(n.code,{children:`filterEmpty = true`}),` removes invalid empty slots from the resulting array.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`codes?: unknown`}),` — Raw list of entity codes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — Whether to throw `,c.jsx(n.code,{children:`ErrorCenterError`}),` when the list or any code is invalid.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filterEmpty: boolean = false`}),` — Whether to filter out empty invalid codes when `,c.jsx(n.code,{children:`isError`}),` is `,c.jsx(n.code,{children:`false`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string[]`}),` — Array of normalized entity codes.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeCodes(['  users:read  ', 'roles:write']) // ['users:read', 'roles:write']
CmsVerification.normalizeCodes(['users:read', 'bad code'], false) // ['users:read', '']
CmsVerification.normalizeCodes(['users:read', 'bad code'], false, true) // ['users:read']
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizeemail`,children:c.jsx(n.code,{children:`CmsVerification.normalizeEmail`})}),`
`,c.jsxs(n.p,{children:[`Trims surrounding whitespace, converts to lowercase, and validates a basic email address structure (exactly one `,c.jsx(n.code,{children:`@`}),` with non-empty local and domain parts and no whitespace). Reports `,c.jsx(n.code,{children:`cms-verification:invalidEmail`}),` on failure when `,c.jsx(n.code,{children:`isError`}),` is `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`email?: unknown`}),` — Raw email address.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — Whether to throw `,c.jsx(n.code,{children:`ErrorCenterError`}),` when validation fails.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — Normalized lowercase email, or `,c.jsx(n.code,{children:`''`}),` when invalid and `,c.jsx(n.code,{children:`isError`}),` is `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeEmail('  USER@Example.COM  ') // 'user@example.com'
CmsVerification.normalizeEmail('not-an-email', false) // ''
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizegroup`,children:c.jsx(n.code,{children:`CmsVerification.normalizeGroup`})}),`
`,c.jsxs(n.p,{children:[`Normalizes an optional logical group name by delegating to `,c.jsx(n.code,{children:`normalizeOptionalText()`}),`: trims surrounding whitespace and converts blank or non-string values to `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: unknown`}),` — Raw optional group identifier.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Normalized non-empty group name, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeGroup('  auth:rate-limit  ') // 'auth:rate-limit'
CmsVerification.normalizeGroup('   ') // undefined
CmsVerification.normalizeGroup(null) // undefined
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizekey`,children:c.jsx(n.code,{children:`CmsVerification.normalizeKey`})}),`
`,c.jsxs(n.p,{children:[`Normalizes a storage or lookup key by delegating to `,c.jsx(n.code,{children:`normalizeOptionalText()`}),`: trims surrounding whitespace and returns `,c.jsx(n.code,{children:`undefined`}),` for empty or non-string inputs.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: unknown`}),` — Raw storage or lookup key value.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Trimmed non-empty key, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeKey('  login:admin  ') // 'login:admin'
CmsVerification.normalizeKey('   ') // undefined
CmsVerification.normalizeKey(123) // undefined
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizemetadata`,children:c.jsx(n.code,{children:`CmsVerification.normalizeMetadata`})}),`
`,c.jsxs(n.p,{children:[`Sanitizes a metadata record object by copying defined properties into a fresh plain object while filtering out prototype pollution keys (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) and `,c.jsx(n.code,{children:`undefined`}),` values.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Raw metadata value.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`TMetadata`}),` — Safe sanitized plain metadata object (`,c.jsx(n.code,{children:`Record<string, unknown>`}),` by default).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeMetadata({ locale: 'en', skipped: undefined }) // { locale: 'en' }
CmsVerification.normalizeMetadata(null) // {}
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizename`,children:c.jsx(n.code,{children:`CmsVerification.normalizeName`})}),`
`,c.jsxs(n.p,{children:[`Trims and validates an entity display name. When `,c.jsx(n.code,{children:`isRequired`}),` is `,c.jsx(n.code,{children:`true`}),`, rejects empty or non-string values and reports `,c.jsx(n.code,{children:`cms-verification:invalidName`}),` if `,c.jsx(n.code,{children:`isError`}),` is enabled.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: unknown`}),` — Raw entity display name.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isRequired: boolean = true`}),` — Whether a non-empty name is required.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — Whether to throw `,c.jsx(n.code,{children:`ErrorCenterError`}),` when validation fails.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string`}),` — Trimmed name, or `,c.jsx(n.code,{children:`''`}),` when empty and allowed or when `,c.jsx(n.code,{children:`isError`}),` is `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeName('  Admin Role  ') // 'Admin Role'
CmsVerification.normalizeName('   ', false) // ''
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizeoptionaltext`,children:c.jsx(n.code,{children:`CmsVerification.normalizeOptionalText`})}),`
`,c.jsxs(n.p,{children:[`Normalizes an optional CMS text field via `,c.jsx(n.code,{children:`toOptionalText()`}),`: preserves `,c.jsx(n.code,{children:`undefined`}),`, trims non-empty strings, and converts blank or non-string values to `,c.jsx(n.code,{children:`null`}),`. When `,c.jsx(n.code,{children:`isRequired`}),` is `,c.jsx(n.code,{children:`true`}),`, verifies that the normalized result is a non-empty string (reporting `,c.jsx(n.code,{children:`cms-verification:invalid`}),` if `,c.jsx(n.code,{children:`isError`}),` is `,c.jsx(n.code,{children:`true`}),`, or returning `,c.jsx(n.code,{children:`null`}),` if `,c.jsx(n.code,{children:`isError`}),` is `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Raw optional text value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isRequired: boolean = false`}),` — Whether a non-empty string is required.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — Whether to throw `,c.jsx(n.code,{children:`ErrorCenterError`}),` when validation fails.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | null | undefined`}),` — Trimmed string, `,c.jsx(n.code,{children:`null`}),`, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeOptionalText(undefined) // undefined
CmsVerification.normalizeOptionalText('   ') // null
CmsVerification.normalizeOptionalText('  Description  ') // 'Description'
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizepage`,children:c.jsx(n.code,{children:`CmsVerification.normalizePage`})}),`
`,c.jsxs(n.p,{children:[`Normalizes a 1-based page number or page step into a positive integer (`,c.jsx(n.code,{children:`>= 1`}),`), truncating finite numbers above `,c.jsx(n.code,{children:`1`}),` and falling back to `,c.jsx(n.code,{children:`1`}),` for zero, negative, non-finite, or non-numeric inputs.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown = 1`}),` — Raw page number or step.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`number`}),` — Normalized positive integer (`,c.jsx(n.code,{children:`>= 1`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizePage(3.9) // 3
CmsVerification.normalizePage(0) // 1
CmsVerification.normalizePage('abc') // 1
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizephone`,children:c.jsx(n.code,{children:`CmsVerification.normalizePhone`})}),`
`,c.jsxs(n.p,{children:[`Normalizes and validates an optional international phone number by stripping all non-digit characters via `,c.jsx(n.code,{children:`GeoPhone.cleanPhone()`}),` and returning a digits-only string (preserving leading zeros; positive safe integers are also converted to string). Preserves `,c.jsx(n.code,{children:`undefined`}),` and `,c.jsx(n.code,{children:`null`}),`, and reports `,c.jsx(n.code,{children:`cms-verification:invalidPhone`}),` when a non-nullish value yields no digits and `,c.jsx(n.code,{children:`isError`}),` is `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`phone?: unknown`}),` — Raw phone number (string or number), `,c.jsx(n.code,{children:`null`}),`, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — Whether to throw `,c.jsx(n.code,{children:`ErrorCenterError`}),` when validation fails.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | null | undefined`}),` — Validated digits-only phone string, `,c.jsx(n.code,{children:`null`}),`, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizePhone('+84 (90) 123-45-67') // '84901234567'
CmsVerification.normalizePhone('090-123-45-67') // '0901234567'
CmsVerification.normalizePhone(84901234567) // '84901234567'
CmsVerification.normalizePhone(null) // null
CmsVerification.normalizePhone('abc', false) // null
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizettlms`,children:c.jsx(n.code,{children:`CmsVerification.normalizeTtlMs`})}),`
`,c.jsxs(n.p,{children:[`Normalizes an optional TTL duration in milliseconds to a positive integer (`,c.jsx(n.code,{children:`>= 1`}),`) by truncating finite positive numbers and clamping sub-millisecond values (`,c.jsx(n.code,{children:`< 1`}),`) to `,c.jsx(n.code,{children:`1`}),`, returning `,c.jsx(n.code,{children:`undefined`}),` for zero, negative, non-finite, or non-numeric inputs.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ttlMs?: unknown`}),` — Raw TTL duration in milliseconds.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`number | undefined`}),` — Normalized positive integer TTL in milliseconds (`,c.jsx(n.code,{children:`>= 1`}),`), or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeTtlMs(5000) // 5000
CmsVerification.normalizeTtlMs(0.5) // 1
CmsVerification.normalizeTtlMs(0) // undefined
CmsVerification.normalizeTtlMs(-100) // undefined
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationverify`,children:c.jsx(n.code,{children:`CmsVerification.verify`})}),`
`,c.jsxs(n.p,{children:[`Evaluates a boolean value or predicate callback via `,c.jsx(n.code,{children:`executeFunction()`}),` and reports a `,c.jsx(n.code,{children:`CMS_VERIFICATION_ERROR_GROUP`}),` error via `,c.jsx(n.code,{children:`ErrorCenterThrow.on()`}),` when the result is `,c.jsx(n.code,{children:`false`}),` and `,c.jsx(n.code,{children:`isError`}),` is `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — Whether to throw `,c.jsx(n.code,{children:`ErrorCenterError`}),` on failure.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: boolean | (() => boolean) = false`}),` — Boolean expression or predicate callback to evaluate.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ErrorOptions`}),` — Standard `,c.jsx(n.code,{children:`Error`}),` options (such as `,c.jsx(n.code,{children:`{ cause }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string = 'invalid'`}),` — Error code within `,c.jsx(n.code,{children:`CMS_VERIFICATION_ERROR_GROUP`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`details?: D`}),` — Optional structured details payload attached to the error cause.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),` if verification succeeds, otherwise `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.verify(
  true,
  () => record.code.length <= 64,
  undefined,
  'invalidCode',
  { code: record.code }
)
`})}),`
`,c.jsx(n.h2,{id:`error-codes`,children:`Error Codes`}),`
`,c.jsxs(n.p,{children:[`All errors reported by `,c.jsx(n.code,{children:`CmsVerification`}),` belong to `,c.jsx(n.code,{children:`CMS_VERIFICATION_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-verification'`}),`):`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'invalidId'`}),` — Value is not a positive safe integer (`,c.jsx(n.code,{children:`details: { id }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'invalidCode'`}),` — Entity code is empty or contains whitespace (`,c.jsx(n.code,{children:`details: { code }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'invalidEmail'`}),` — Email address is invalid or contains whitespace (`,c.jsx(n.code,{children:`details: { email }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'invalidName'`}),` — Required entity display name is empty (`,c.jsx(n.code,{children:`details: { name }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'invalidPhone'`}),` — Phone number contains no digits or is not a valid positive safe integer (`,c.jsx(n.code,{children:`details: { phone }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'invalid'`}),` — Generic verification failure (`,c.jsx(n.code,{children:`details: { value }`}),` or custom `,c.jsx(n.code,{children:`details`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};