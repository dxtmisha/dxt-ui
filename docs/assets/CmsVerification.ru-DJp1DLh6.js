import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/cms-api/Classes/CmsVerification - Валидация доменных данных (Static)`}),`
`,c.jsx(t.h1,{id:`класс-cmsverification`,children:`Класс CmsVerification`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`CmsVerification`}),` — это `,c.jsx(t.strong,{children:`статический вспомогательный класс`}),` в `,c.jsx(t.code,{children:`@dxtmisha/cms-api`}),` для валидации и нормализации доменных входных данных CMS (идентификаторов, кодов сущностей, email-адресов, имён групп и ключей, объектов метаданных, названий, необязательных текстовых полей, номеров страниц, номеров телефонов, длительности TTL и пользовательских предикатов) с централизованной регистрацией ошибок через `,c.jsx(t.code,{children:`ErrorCenterThrow`}),` в группе `,c.jsx(t.code,{children:`CMS_VERIFICATION_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-verification'`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Единый режим «выбросить или проверить» (`,c.jsx(t.code,{children:`isError`}),`)`]}),` — каждый метод может либо выбрасывать `,c.jsx(t.code,{children:`ErrorCenterError`}),` при `,c.jsx(t.code,{children:`isError = true`}),` (по умолчанию), либо возвращать безопасное значение (`,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`''`}),`, `,c.jsx(t.code,{children:`[]`}),` или `,c.jsx(t.code,{children:`null`}),`) без побочных эффектов при `,c.jsx(t.code,{children:`isError = false`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`TypeScript Type Guard (`,c.jsx(t.code,{children:`isPositiveInteger`}),`)`]}),` — сужает тип `,c.jsx(t.code,{children:`unknown`}),` до положительного безопасного целого числа (`,c.jsx(t.code,{children:`number`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартизированные коды ошибок`}),` — регистрирует доменные коды (`,c.jsx(t.code,{children:`invalidId`}),`, `,c.jsx(t.code,{children:`invalidCode`}),`, `,c.jsx(t.code,{children:`invalidEmail`}),`, `,c.jsx(t.code,{children:`invalidName`}),`, `,c.jsx(t.code,{children:`invalidPhone`}),`, `,c.jsx(t.code,{children:`invalid`}),`) со структурированным полем `,c.jsx(t.code,{children:`details`}),` через `,c.jsx(t.code,{children:`ErrorCenterThrow.on()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация пробелов и nullish-значений`}),` — единообразно очищает строки, запрещает пробелы внутри кодов сущностей и нормализует необязательный текст через `,c.jsx(t.code,{children:`toOptionalText()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`валидация-и-нормализация`,children:`Валидация и нормализация`}),`
`,c.jsx(t.h4,{id:`cmsverificationispositiveinteger`,children:c.jsx(t.code,{children:`CmsVerification.isPositiveInteger`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, является ли значение положительным безопасным целым числом (`,c.jsx(t.code,{children:`> 0`}),` и `,c.jsx(t.code,{children:`<= Number.MAX_SAFE_INTEGER`}),`), и при неудаче регистрирует ошибку `,c.jsx(t.code,{children:`cms-verification:invalidId`}),` (если `,c.jsx(t.code,{children:`isError = true`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — проверяемое значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isError: boolean = true`}),` — нужно ли выбрасывать `,c.jsx(t.code,{children:`ErrorCenterError`}),` при неудачной проверке.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`value is number`}),` — `,c.jsx(t.code,{children:`true`}),`, если значение является положительным безопасным целым числом, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.isPositiveInteger(42) // true
CmsVerification.isPositiveInteger(0, false) // false (без выброса ошибки)
CmsVerification.isPositiveInteger(-1) // выбрасывает ErrorCenterError (cms-verification:invalidId)
`})}),`
`,c.jsx(t.h4,{id:`cmsverificationnormalizecode`,children:c.jsx(t.code,{children:`CmsVerification.normalizeCode`})}),`
`,c.jsxs(t.p,{children:[`Очищает по краям и проверяет непустой уникальный код сущности без пробельных символов. При ошибке и `,c.jsx(t.code,{children:`isError = true`}),` регистрирует `,c.jsx(t.code,{children:`cms-verification:invalidCode`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: unknown`}),` — исходный код сущности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isError: boolean = true`}),` — нужно ли выбрасывать `,c.jsx(t.code,{children:`ErrorCenterError`}),` при неудачной проверке.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — очищенный валидный код или `,c.jsx(t.code,{children:`''`}),` при ошибке и `,c.jsx(t.code,{children:`isError = false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeCode('  users:read  ') // 'users:read'
CmsVerification.normalizeCode('bad code', false) // ''
`})}),`
`,c.jsx(t.h4,{id:`cmsverificationnormalizecodes`,children:c.jsx(t.code,{children:`CmsVerification.normalizeCodes`})}),`
`,c.jsxs(t.p,{children:[`Нормализует и проверяет список непустых уникальных кодов сущностей без пробельных символов. Если `,c.jsx(t.code,{children:`codes`}),` не является массивом или содержит некорректный элемент, регистрирует `,c.jsx(t.code,{children:`cms-verification:invalidCode`}),` при `,c.jsx(t.code,{children:`isError = true`}),` либо возвращает `,c.jsx(t.code,{children:`[]`}),` / элементы `,c.jsx(t.code,{children:`''`}),` при `,c.jsx(t.code,{children:`isError = false`}),`. При передаче `,c.jsx(t.code,{children:`filterEmpty = true`}),` пустые некорректные элементы удаляются из итогового массива.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`codes?: unknown`}),` — исходный список кодов сущностей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isError: boolean = true`}),` — нужно ли выбрасывать `,c.jsx(t.code,{children:`ErrorCenterError`}),` при некорректном списке или коде.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filterEmpty: boolean = false`}),` — нужно ли отфильтровывать пустые некорректные коды при `,c.jsx(t.code,{children:`isError = false`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string[]`}),` — массив нормализованных кодов сущностей.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeCodes(['  users:read  ', 'roles:write']) // ['users:read', 'roles:write']
CmsVerification.normalizeCodes(['users:read', 'bad code'], false) // ['users:read', '']
CmsVerification.normalizeCodes(['users:read', 'bad code'], false, true) // ['users:read']
`})}),`
`,c.jsx(t.h4,{id:`cmsverificationnormalizeemail`,children:c.jsx(t.code,{children:`CmsVerification.normalizeEmail`})}),`
`,c.jsxs(t.p,{children:[`Очищает пробелы по краям, приводит к нижнему регистру и проверяет базовую структуру email-адреса (ровно один символ `,c.jsx(t.code,{children:`@`}),`, непустые локальная часть и домен, отсутствие пробельных символов). При ошибке и `,c.jsx(t.code,{children:`isError = true`}),` регистрирует `,c.jsx(t.code,{children:`cms-verification:invalidEmail`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`email?: unknown`}),` — исходный адрес электронной почты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isError: boolean = true`}),` — нужно ли выбрасывать `,c.jsx(t.code,{children:`ErrorCenterError`}),` при неудачной проверке.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — нормализованный email в нижнем регистре или `,c.jsx(t.code,{children:`''`}),` при ошибке и `,c.jsx(t.code,{children:`isError = false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeEmail('  USER@Example.COM  ') // 'user@example.com'
CmsVerification.normalizeEmail('not-an-email', false) // ''
`})}),`
`,c.jsx(t.h4,{id:`cmsverificationnormalizegroup`,children:c.jsx(t.code,{children:`CmsVerification.normalizeGroup`})}),`
`,c.jsxs(t.p,{children:[`Нормализует необязательное имя логической группы через `,c.jsx(t.code,{children:`normalizeOptionalText()`}),`: удаляет пробелы по краям и преобразует пустые или нестроковые значения в `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: unknown`}),` — исходный необязательный идентификатор группы.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — нормализованное непустое имя группы или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeGroup('  auth:rate-limit  ') // 'auth:rate-limit'
CmsVerification.normalizeGroup('   ') // undefined
CmsVerification.normalizeGroup(null) // undefined
`})}),`
`,c.jsx(t.h4,{id:`cmsverificationnormalizekey`,children:c.jsx(t.code,{children:`CmsVerification.normalizeKey`})}),`
`,c.jsxs(t.p,{children:[`Нормализует ключ хранилища или поиска через `,c.jsx(t.code,{children:`normalizeOptionalText()`}),`: удаляет пробелы по краям и возвращает `,c.jsx(t.code,{children:`undefined`}),` для пустых или нестроковых значений.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key?: unknown`}),` — исходное значение ключа.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — очищенный непустой ключ или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeKey('  login:admin  ') // 'login:admin'
CmsVerification.normalizeKey('   ') // undefined
CmsVerification.normalizeKey(123) // undefined
`})}),`
`,c.jsx(t.h4,{id:`cmsverificationnormalizemetadata`,children:c.jsx(t.code,{children:`CmsVerification.normalizeMetadata`})}),`
`,c.jsxs(t.p,{children:[`Очищает объект метаданных, копируя определённые свойства в новый простой объект и отфильтровывая ключи загрязнения прототипа (`,c.jsx(t.code,{children:`__proto__`}),`, `,c.jsx(t.code,{children:`constructor`}),`, `,c.jsx(t.code,{children:`prototype`}),`) и значения `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — исходное значение метаданных.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`TMetadata`}),` — безопасный объект метаданных (по умолчанию `,c.jsx(t.code,{children:`Record<string, unknown>`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeMetadata({ locale: 'ru', skipped: undefined }) // { locale: 'ru' }
CmsVerification.normalizeMetadata(null) // {}
`})}),`
`,c.jsx(t.h4,{id:`cmsverificationnormalizename`,children:c.jsx(t.code,{children:`CmsVerification.normalizeName`})}),`
`,c.jsxs(t.p,{children:[`Очищает по краям и проверяет отображаемое название сущности. При `,c.jsx(t.code,{children:`isRequired = true`}),` отклоняет пустые или нестроковые значения и регистрирует `,c.jsx(t.code,{children:`cms-verification:invalidName`}),`, если включён `,c.jsx(t.code,{children:`isError`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name?: unknown`}),` — исходное название сущности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isRequired: boolean = true`}),` — обязательно ли непустое название.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isError: boolean = true`}),` — нужно ли выбрасывать `,c.jsx(t.code,{children:`ErrorCenterError`}),` при неудачной проверке.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string`}),` — очищенное название или `,c.jsx(t.code,{children:`''`}),`, если поле необязательно либо `,c.jsx(t.code,{children:`isError = false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeName('  Admin Role  ') // 'Admin Role'
CmsVerification.normalizeName('   ', false) // ''
`})}),`
`,c.jsx(t.h4,{id:`cmsverificationnormalizeoptionaltext`,children:c.jsx(t.code,{children:`CmsVerification.normalizeOptionalText`})}),`
`,c.jsxs(t.p,{children:[`Нормализует необязательное текстовое поле CMS через `,c.jsx(t.code,{children:`toOptionalText()`}),`: сохраняет `,c.jsx(t.code,{children:`undefined`}),`, обрезает пробелы у непустых строк и преобразует пустые или нестроковые значения в `,c.jsx(t.code,{children:`null`}),`. При `,c.jsx(t.code,{children:`isRequired = true`}),` проверяет, что результат является непустой строкой (регистрирует `,c.jsx(t.code,{children:`cms-verification:invalid`}),` при `,c.jsx(t.code,{children:`isError = true`}),` либо возвращает `,c.jsx(t.code,{children:`null`}),` при `,c.jsx(t.code,{children:`isError = false`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — исходное необязательное текстовое значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isRequired: boolean = false`}),` — обязательна ли непустая строка.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isError: boolean = true`}),` — нужно ли выбрасывать `,c.jsx(t.code,{children:`ErrorCenterError`}),` при неудачной проверке.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string | null | undefined`}),` — очищенная строка, `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeOptionalText(undefined) // undefined
CmsVerification.normalizeOptionalText('   ') // null
CmsVerification.normalizeOptionalText('  Description  ') // 'Description'
`})}),`
`,c.jsx(t.h4,{id:`cmsverificationnormalizepage`,children:c.jsx(t.code,{children:`CmsVerification.normalizePage`})}),`
`,c.jsxs(t.p,{children:[`Нормализует номер страницы (начиная с `,c.jsx(t.code,{children:`1`}),`) или шаг переключения страниц к положительному целому числу (`,c.jsx(t.code,{children:`>= 1`}),`), отбрасывая дробную часть и возвращая `,c.jsx(t.code,{children:`1`}),` для нуля, отрицательных, бесконечных или нечисловых значений.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: unknown = 1`}),` — исходный номер страницы или шаг.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`number`}),` — нормализованное положительное целое число (`,c.jsx(t.code,{children:`>= 1`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizePage(3.9) // 3
CmsVerification.normalizePage(0) // 1
CmsVerification.normalizePage('abc') // 1
`})}),`
`,c.jsx(t.h4,{id:`cmsverificationnormalizephone`,children:c.jsx(t.code,{children:`CmsVerification.normalizePhone`})}),`
`,c.jsxs(t.p,{children:[`Нормализует и проверяет необязательный международный номер телефона: очищает строки от всех нецифровых символов через `,c.jsx(t.code,{children:`GeoPhone.cleanPhone()`}),` и возвращает строку только из цифр (с сохранением ведущих нулей; положительные безопасные целые числа также приводятся к строке). Сохраняет `,c.jsx(t.code,{children:`undefined`}),` и `,c.jsx(t.code,{children:`null`}),` и регистрирует `,c.jsx(t.code,{children:`cms-verification:invalidPhone`}),`, если после очистки не осталось цифр и `,c.jsx(t.code,{children:`isError = true`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`phone?: unknown`}),` — исходный номер телефона (строка или число), `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isError: boolean = true`}),` — нужно ли выбрасывать `,c.jsx(t.code,{children:`ErrorCenterError`}),` при неудачной проверке.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string | null | undefined`}),` — строка из цифр номера телефона, `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizePhone('+84 (90) 123-45-67') // '84901234567'
CmsVerification.normalizePhone('090-123-45-67') // '0901234567'
CmsVerification.normalizePhone(84901234567) // '84901234567'
CmsVerification.normalizePhone(null) // null
CmsVerification.normalizePhone('abc', false) // null
`})}),`
`,c.jsx(t.h4,{id:`cmsverificationnormalizettlms`,children:c.jsx(t.code,{children:`CmsVerification.normalizeTtlMs`})}),`
`,c.jsxs(t.p,{children:[`Нормализует необязательную длительность TTL в миллисекундах к положительному целому числу (`,c.jsx(t.code,{children:`>= 1`}),`), отбрасывая дробную часть положительных конечных чисел и поднимая субмиллисекундные значения (`,c.jsx(t.code,{children:`< 1`}),`) до `,c.jsx(t.code,{children:`1`}),`; возвращает `,c.jsx(t.code,{children:`undefined`}),` для нуля, отрицательных, бесконечных и нечисловых значений.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ttlMs?: unknown`}),` — исходная длительность TTL в миллисекундах.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`number | undefined`}),` — нормализованный положительный целочисленный TTL в миллисекундах (`,c.jsx(t.code,{children:`>= 1`}),`) или `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeTtlMs(5000) // 5000
CmsVerification.normalizeTtlMs(0.5) // 1
CmsVerification.normalizeTtlMs(0) // undefined
CmsVerification.normalizeTtlMs(-100) // undefined
`})}),`
`,c.jsx(t.h4,{id:`cmsverificationverify`,children:c.jsx(t.code,{children:`CmsVerification.verify`})}),`
`,c.jsxs(t.p,{children:[`Вычисляет логическое значение или функцию-предикат через `,c.jsx(t.code,{children:`executeFunction()`}),` и регистрирует ошибку группы `,c.jsx(t.code,{children:`CMS_VERIFICATION_ERROR_GROUP`}),` через `,c.jsx(t.code,{children:`ErrorCenterThrow.on()`}),`, если результат равен `,c.jsx(t.code,{children:`false`}),` и `,c.jsx(t.code,{children:`isError = true`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isError: boolean = true`}),` — нужно ли выбрасывать `,c.jsx(t.code,{children:`ErrorCenterError`}),` при неудачной проверке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: boolean | (() => boolean) = false`}),` — логическое выражение или функция-предикат для проверки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: ErrorOptions`}),` — стандартные опции `,c.jsx(t.code,{children:`Error`}),` (например, `,c.jsx(t.code,{children:`{ cause }`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string = 'invalid'`}),` — код ошибки в группе `,c.jsx(t.code,{children:`CMS_VERIFICATION_ERROR_GROUP`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`details?: D`}),` — необязательные структурированные данные ошибки.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если проверка прошла успешно, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.verify(
  true,
  () => record.code.length <= 64,
  undefined,
  'invalidCode',
  { code: record.code }
)
`})}),`
`,c.jsx(t.h2,{id:`коды-ошибок`,children:`Коды ошибок`}),`
`,c.jsxs(t.p,{children:[`Все ошибки `,c.jsx(t.code,{children:`CmsVerification`}),` относятся к группе `,c.jsx(t.code,{children:`CMS_VERIFICATION_ERROR_GROUP`}),` (`,c.jsx(t.code,{children:`'cms-verification'`}),`):`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'invalidId'`}),` — значение не является положительным безопасным целым числом (`,c.jsx(t.code,{children:`details: { id }`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'invalidCode'`}),` — код сущности пуст или содержит пробелы (`,c.jsx(t.code,{children:`details: { code }`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'invalidEmail'`}),` — email-адрес некорректен или содержит пробелы (`,c.jsx(t.code,{children:`details: { email }`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'invalidName'`}),` — обязательное название сущности пусто (`,c.jsx(t.code,{children:`details: { name }`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'invalidPhone'`}),` — номер телефона не содержит цифр или не является допустимым положительным безопасным целым числом (`,c.jsx(t.code,{children:`details: { phone }`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`'invalid'`}),` — общая ошибка валидации (`,c.jsx(t.code,{children:`details: { value }`}),` или пользовательские `,c.jsx(t.code,{children:`details`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};