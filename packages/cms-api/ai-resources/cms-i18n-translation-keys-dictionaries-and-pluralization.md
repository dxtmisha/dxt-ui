---
name: cms-i18n-translation-keys-dictionaries-and-pluralization
description: Author, organize, and format cms-* translation keys, square-bracket placeholders ([key], [tag]...[/tag]), and pluralized strings (GeoIntl.plural) in @dxtmisha/cms-api dictionaries. Use when adding or updating localized CMS messages, error texts, permissions, or role labels across all 16 locales.
---

# CMS Translation Keys, Texts & Dictionaries (`Translate`, `GeoIntl.plural`)

Practical guide for naming `cms-*` translation keys, formatting `[key]` / `[tag]...[/tag]` placeholders, and keeping all 16 locale dictionaries synchronized in `@dxtmisha/cms-api`.

> Dictionaries are strictly flat `Record<string, string>` maps (`src/media/translate/translate-*.ts`). Never include locale prefixes (`en-`, `ru-`, `global-`) in dictionary keys.

---

## 1. File Organization & Loader (`src/media/translate/`)

```typescript
// src/media/translate/translate.ts
import { Translate, TRANSLATE_GLOBAL_PREFIX } from '@dxtmisha/functional-basic'

export const translateList = {
  // Every entry MUST be an async loader function (TranslateFile.add ignores plain objects)
  [TRANSLATE_GLOBAL_PREFIX]: async () => (await import('./translate-en')).default,
  ar: async () => (await import('./translate-ar')).default,
  de: async () => (await import('./translate-de')).default,
  es: async () => (await import('./translate-es')).default,
  // ... fr, he, it, ja, ko, pl, pt, ru, tr, uk (16 languages total including en via TRANSLATE_GLOBAL_PREFIX)
  vi: async () => (await import('./translate-vi')).default,
  zh: async () => (await import('./translate-zh')).default
}

Translate.addSyncByFile(translateList)
```

```typescript
// src/media/translate/translate-en.ts (reference dictionary — 1-to-1 key parity across all 16 files)
export default {
  'cms-permission-users_read': 'View users',
  'cms-permission-users_read_description': 'Allows viewing user profiles and user lists',
  'cms-role-super_admin': 'Super Administrator'
}
```

- Every value must be a non-empty trimmed string (`addSync` ignores empty strings).
- Never use `'__TRANSLATE_START__'` or `'__TRANSLATE_END__'` as keys.

---

## 2. Canonical Key Naming (`cms-<domain>-<entity>[_<qualifier>]`)

| Domain | Source Identifier | Translation Key(s) |
|---|---|---|
| **Permissions** | `code: 'admin:access'` | `cms-permission-admin_access`, `cms-permission-admin_access_description` |
| **Roles** | `code: 'super_admin'` | `cms-role-super_admin`, `cms-role-super_admin_description` |
| **User statuses** | `status: 'invited'` | `cms-user-status_invited` |
| **Errors** | `group: 'auth'`, `code: 'invalid_password'` | `cms-error-auth_invalid_password` |
| **Actions** | `action: 'publish'` | `cms-action-publish` |
| **Fields** | `entity: 'user'`, `field: 'first_name'` | `cms-field-user_first_name`, `cms-field-user_first_name_placeholder` |

- **Format rules**: Strictly lowercase ASCII (`a-z`, `0-9`, `-`, `_`). Always start with `cms-`, separate major levels with `-`, join compound words/qualifiers with `_`, and replace `:` in DB codes (`users:read`) with `_` (`cms-permission-users_read`).
- **Forbidden**: Dots (`cms.permission.read`), spaces, `camelCase`, locale prefixes (`en-cms-...`), or raw English sentences as keys.

---

## 3. Placeholders & Block Tags (`[key]`, `[tag]...[/tag]`)

Only **square-bracket syntax** is permitted (`{key}` and `%d`–`%v` are forbidden). Never translate the English placeholder name inside `[...]`:

```typescript
import { Translate } from '@dxtmisha/functional-basic'

// 1. Named placeholders [key]
// translate-en.ts: 'cms-user-roles_limit': 'User [name] cannot have more than [max] roles'
// translate-ru.ts: 'cms-user-roles_limit': 'Пользователь [name] не может иметь более [max] ролей'
const limitMessage = await Translate.get('cms-user-roles_limit', {
  name: 'Alex',
  max: 5
})

// 2. Block tags [tag]...[/tag] with [content]
// translate-en.ts: 'cms-auth-terms_notice': 'By continuing, you accept the [link]Terms of Service[/link]'
// translate-ru.ts: 'cms-auth-terms_notice': 'Продолжая, вы принимаете [link]Условия использования[/link]'
const termsMessage = await Translate.get('cms-auth-terms_notice', {
  link: '<a href="/terms">[content]</a>'
})
```

---

## 4. Pluralized Words (`GeoIntl.plural`)

Append `_plural` to the key and store pipe-separated word forms **without** numbers or `[count]` (`GeoIntl.plural` prepends the localized number automatically):

```typescript
import { GeoIntl, Translate } from '@dxtmisha/functional-basic'

// Dictionary values by language family:
// - 1 form (ja, ko, tr, vi, zh): 'người dùng'
// - 2 forms (en, de, es, fr, it, pt): 'user|users'
// - 3 forms (ru, uk, pl — one|few|many): 'пользователь|пользователя|пользователей'
// - 3 forms (he — one|two|other): 'משתמש|משתמשים|משתמשים'
// - 6 forms (ar — one|two|few|many|other|zero)
//
// translate-en.ts:
// 'cms-user-items_plural': 'user|users'
// 'cms-user-total_found': 'Found [items] in total'

const geoIntl = new GeoIntl()
const items = geoIntl.plural(5, await Translate.get('cms-user-items_plural')) // -> '5 users'
const message = await Translate.get('cms-user-total_found', { items }) // -> 'Found 5 users in total'
```

### Authoring Checklist
- Author new keys in `translate-en.ts` first (clear US English, no trailing period on labels/descriptions, no raw HTML tags).
- Keep RTL (`ar`, `he`) placeholders in ASCII and avoid hardcoded directional arrows (`->`, `<-`).
- Update all 16 `translate-*.ts` files in the same change to preserve 1-to-1 key parity.
