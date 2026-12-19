import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/cms-api/Classes/CmsVerification - Валидация доменных данных (Static)`}),`
`,c.jsx(n.h1,{id:`класс-cmsverification`,children:`Класс CmsVerification`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`CmsVerification`}),` — это `,c.jsx(n.strong,{children:`статический вспомогательный класс`}),` в `,c.jsx(n.code,{children:`@dxtmisha/cms-api`}),` для валидации и нормализации доменных входных данных CMS (идентификаторов, кодов сущностей, email-адресов, имён групп и ключей, объектов метаданных, названий, необязательных текстовых полей, номеров страниц, номеров телефонов, длительности TTL и пользовательских предикатов) с централизованной регистрацией ошибок через `,c.jsx(n.code,{children:`ErrorCenterThrow`}),` в группе `,c.jsx(n.code,{children:`CMS_VERIFICATION_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-verification'`}),`).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Единый режим «выбросить или проверить» (`,c.jsx(n.code,{children:`isError`}),`)`]}),` — каждый метод может либо выбрасывать `,c.jsx(n.code,{children:`ErrorCenterError`}),` при `,c.jsx(n.code,{children:`isError = true`}),` (по умолчанию), либо возвращать безопасное значение (`,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`''`}),`, `,c.jsx(n.code,{children:`[]`}),` или `,c.jsx(n.code,{children:`null`}),`) без побочных эффектов при `,c.jsx(n.code,{children:`isError = false`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`TypeScript Type Guard (`,c.jsx(n.code,{children:`isPositiveInteger`}),`)`]}),` — сужает тип `,c.jsx(n.code,{children:`unknown`}),` до положительного безопасного целого числа (`,c.jsx(n.code,{children:`number`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартизированные коды ошибок`}),` — регистрирует доменные коды (`,c.jsx(n.code,{children:`invalidId`}),`, `,c.jsx(n.code,{children:`invalidCode`}),`, `,c.jsx(n.code,{children:`invalidEmail`}),`, `,c.jsx(n.code,{children:`invalidName`}),`, `,c.jsx(n.code,{children:`invalidPhone`}),`, `,c.jsx(n.code,{children:`invalid`}),`) со структурированным полем `,c.jsx(n.code,{children:`details`}),` через `,c.jsx(n.code,{children:`ErrorCenterThrow.on()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация пробелов и nullish-значений`}),` — единообразно очищает строки, запрещает пробелы внутри кодов сущностей и нормализует необязательный текст через `,c.jsx(n.code,{children:`toOptionalText()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`валидация-и-нормализация`,children:`Валидация и нормализация`}),`
`,c.jsx(n.h4,{id:`cmsverificationispositiveinteger`,children:c.jsx(n.code,{children:`CmsVerification.isPositiveInteger`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, является ли значение положительным безопасным целым числом (`,c.jsx(n.code,{children:`> 0`}),` и `,c.jsx(n.code,{children:`<= Number.MAX_SAFE_INTEGER`}),`), и при неудаче регистрирует ошибку `,c.jsx(n.code,{children:`cms-verification:invalidId`}),` (если `,c.jsx(n.code,{children:`isError = true`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — проверяемое значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — нужно ли выбрасывать `,c.jsx(n.code,{children:`ErrorCenterError`}),` при неудачной проверке.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`value is number`}),` — `,c.jsx(n.code,{children:`true`}),`, если значение является положительным безопасным целым числом, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.isPositiveInteger(42) // true
CmsVerification.isPositiveInteger(0, false) // false (без выброса ошибки)
CmsVerification.isPositiveInteger(-1) // выбрасывает ErrorCenterError (cms-verification:invalidId)
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizecode`,children:c.jsx(n.code,{children:`CmsVerification.normalizeCode`})}),`
`,c.jsxs(n.p,{children:[`Очищает по краям и проверяет непустой уникальный код сущности без пробельных символов. При ошибке и `,c.jsx(n.code,{children:`isError = true`}),` регистрирует `,c.jsx(n.code,{children:`cms-verification:invalidCode`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: unknown`}),` — исходный код сущности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — нужно ли выбрасывать `,c.jsx(n.code,{children:`ErrorCenterError`}),` при неудачной проверке.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — очищенный валидный код или `,c.jsx(n.code,{children:`''`}),` при ошибке и `,c.jsx(n.code,{children:`isError = false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeCode('  users:read  ') // 'users:read'
CmsVerification.normalizeCode('bad code', false) // ''
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizecodes`,children:c.jsx(n.code,{children:`CmsVerification.normalizeCodes`})}),`
`,c.jsxs(n.p,{children:[`Нормализует и проверяет список непустых уникальных кодов сущностей без пробельных символов. Если `,c.jsx(n.code,{children:`codes`}),` не является массивом или содержит некорректный элемент, регистрирует `,c.jsx(n.code,{children:`cms-verification:invalidCode`}),` при `,c.jsx(n.code,{children:`isError = true`}),` либо возвращает `,c.jsx(n.code,{children:`[]`}),` / элементы `,c.jsx(n.code,{children:`''`}),` при `,c.jsx(n.code,{children:`isError = false`}),`. При передаче `,c.jsx(n.code,{children:`filterEmpty = true`}),` пустые некорректные элементы удаляются из итогового массива.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`codes?: unknown`}),` — исходный список кодов сущностей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — нужно ли выбрасывать `,c.jsx(n.code,{children:`ErrorCenterError`}),` при некорректном списке или коде.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filterEmpty: boolean = false`}),` — нужно ли отфильтровывать пустые некорректные коды при `,c.jsx(n.code,{children:`isError = false`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string[]`}),` — массив нормализованных кодов сущностей.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeCodes(['  users:read  ', 'roles:write']) // ['users:read', 'roles:write']
CmsVerification.normalizeCodes(['users:read', 'bad code'], false) // ['users:read', '']
CmsVerification.normalizeCodes(['users:read', 'bad code'], false, true) // ['users:read']
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizeemail`,children:c.jsx(n.code,{children:`CmsVerification.normalizeEmail`})}),`
`,c.jsxs(n.p,{children:[`Очищает пробелы по краям, приводит к нижнему регистру и проверяет базовую структуру email-адреса (ровно один символ `,c.jsx(n.code,{children:`@`}),`, непустые локальная часть и домен, отсутствие пробельных символов). При ошибке и `,c.jsx(n.code,{children:`isError = true`}),` регистрирует `,c.jsx(n.code,{children:`cms-verification:invalidEmail`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`email?: unknown`}),` — исходный адрес электронной почты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — нужно ли выбрасывать `,c.jsx(n.code,{children:`ErrorCenterError`}),` при неудачной проверке.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — нормализованный email в нижнем регистре или `,c.jsx(n.code,{children:`''`}),` при ошибке и `,c.jsx(n.code,{children:`isError = false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeEmail('  USER@Example.COM  ') // 'user@example.com'
CmsVerification.normalizeEmail('not-an-email', false) // ''
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizegroup`,children:c.jsx(n.code,{children:`CmsVerification.normalizeGroup`})}),`
`,c.jsxs(n.p,{children:[`Нормализует необязательное имя логической группы через `,c.jsx(n.code,{children:`normalizeOptionalText()`}),`: удаляет пробелы по краям и преобразует пустые или нестроковые значения в `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: unknown`}),` — исходный необязательный идентификатор группы.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — нормализованное непустое имя группы или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeGroup('  auth:rate-limit  ') // 'auth:rate-limit'
CmsVerification.normalizeGroup('   ') // undefined
CmsVerification.normalizeGroup(null) // undefined
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizekey`,children:c.jsx(n.code,{children:`CmsVerification.normalizeKey`})}),`
`,c.jsxs(n.p,{children:[`Нормализует ключ хранилища или поиска через `,c.jsx(n.code,{children:`normalizeOptionalText()`}),`: удаляет пробелы по краям и возвращает `,c.jsx(n.code,{children:`undefined`}),` для пустых или нестроковых значений.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key?: unknown`}),` — исходное значение ключа.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — очищенный непустой ключ или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeKey('  login:admin  ') // 'login:admin'
CmsVerification.normalizeKey('   ') // undefined
CmsVerification.normalizeKey(123) // undefined
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizemetadata`,children:c.jsx(n.code,{children:`CmsVerification.normalizeMetadata`})}),`
`,c.jsxs(n.p,{children:[`Очищает объект метаданных, копируя определённые свойства в новый простой объект и отфильтровывая ключи загрязнения прототипа (`,c.jsx(n.code,{children:`__proto__`}),`, `,c.jsx(n.code,{children:`constructor`}),`, `,c.jsx(n.code,{children:`prototype`}),`) и значения `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — исходное значение метаданных.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`TMetadata`}),` — безопасный объект метаданных (по умолчанию `,c.jsx(n.code,{children:`Record<string, unknown>`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeMetadata({ locale: 'ru', skipped: undefined }) // { locale: 'ru' }
CmsVerification.normalizeMetadata(null) // {}
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizename`,children:c.jsx(n.code,{children:`CmsVerification.normalizeName`})}),`
`,c.jsxs(n.p,{children:[`Очищает по краям и проверяет отображаемое название сущности. При `,c.jsx(n.code,{children:`isRequired = true`}),` отклоняет пустые или нестроковые значения и регистрирует `,c.jsx(n.code,{children:`cms-verification:invalidName`}),`, если включён `,c.jsx(n.code,{children:`isError`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name?: unknown`}),` — исходное название сущности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isRequired: boolean = true`}),` — обязательно ли непустое название.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — нужно ли выбрасывать `,c.jsx(n.code,{children:`ErrorCenterError`}),` при неудачной проверке.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string`}),` — очищенное название или `,c.jsx(n.code,{children:`''`}),`, если поле необязательно либо `,c.jsx(n.code,{children:`isError = false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeName('  Admin Role  ') // 'Admin Role'
CmsVerification.normalizeName('   ', false) // ''
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizeoptionaltext`,children:c.jsx(n.code,{children:`CmsVerification.normalizeOptionalText`})}),`
`,c.jsxs(n.p,{children:[`Нормализует необязательное текстовое поле CMS через `,c.jsx(n.code,{children:`toOptionalText()`}),`: сохраняет `,c.jsx(n.code,{children:`undefined`}),`, обрезает пробелы у непустых строк и преобразует пустые или нестроковые значения в `,c.jsx(n.code,{children:`null`}),`. При `,c.jsx(n.code,{children:`isRequired = true`}),` проверяет, что результат является непустой строкой (регистрирует `,c.jsx(n.code,{children:`cms-verification:invalid`}),` при `,c.jsx(n.code,{children:`isError = true`}),` либо возвращает `,c.jsx(n.code,{children:`null`}),` при `,c.jsx(n.code,{children:`isError = false`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — исходное необязательное текстовое значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isRequired: boolean = false`}),` — обязательна ли непустая строка.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — нужно ли выбрасывать `,c.jsx(n.code,{children:`ErrorCenterError`}),` при неудачной проверке.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | null | undefined`}),` — очищенная строка, `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeOptionalText(undefined) // undefined
CmsVerification.normalizeOptionalText('   ') // null
CmsVerification.normalizeOptionalText('  Description  ') // 'Description'
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizepage`,children:c.jsx(n.code,{children:`CmsVerification.normalizePage`})}),`
`,c.jsxs(n.p,{children:[`Нормализует номер страницы (начиная с `,c.jsx(n.code,{children:`1`}),`) или шаг переключения страниц к положительному целому числу (`,c.jsx(n.code,{children:`>= 1`}),`), отбрасывая дробную часть и возвращая `,c.jsx(n.code,{children:`1`}),` для нуля, отрицательных, бесконечных или нечисловых значений.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: unknown = 1`}),` — исходный номер страницы или шаг.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`number`}),` — нормализованное положительное целое число (`,c.jsx(n.code,{children:`>= 1`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizePage(3.9) // 3
CmsVerification.normalizePage(0) // 1
CmsVerification.normalizePage('abc') // 1
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizephone`,children:c.jsx(n.code,{children:`CmsVerification.normalizePhone`})}),`
`,c.jsxs(n.p,{children:[`Нормализует и проверяет необязательный международный номер телефона: очищает строки от всех нецифровых символов через `,c.jsx(n.code,{children:`GeoPhone.cleanPhone()`}),` и возвращает строку только из цифр (с сохранением ведущих нулей; положительные безопасные целые числа также приводятся к строке). Сохраняет `,c.jsx(n.code,{children:`undefined`}),` и `,c.jsx(n.code,{children:`null`}),` и регистрирует `,c.jsx(n.code,{children:`cms-verification:invalidPhone`}),`, если после очистки не осталось цифр и `,c.jsx(n.code,{children:`isError = true`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`phone?: unknown`}),` — исходный номер телефона (строка или число), `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — нужно ли выбрасывать `,c.jsx(n.code,{children:`ErrorCenterError`}),` при неудачной проверке.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | null | undefined`}),` — строка из цифр номера телефона, `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizePhone('+84 (90) 123-45-67') // '84901234567'
CmsVerification.normalizePhone('090-123-45-67') // '0901234567'
CmsVerification.normalizePhone(84901234567) // '84901234567'
CmsVerification.normalizePhone(null) // null
CmsVerification.normalizePhone('abc', false) // null
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationnormalizettlms`,children:c.jsx(n.code,{children:`CmsVerification.normalizeTtlMs`})}),`
`,c.jsxs(n.p,{children:[`Нормализует необязательную длительность TTL в миллисекундах к положительному целому числу (`,c.jsx(n.code,{children:`>= 1`}),`), отбрасывая дробную часть положительных конечных чисел и поднимая субмиллисекундные значения (`,c.jsx(n.code,{children:`< 1`}),`) до `,c.jsx(n.code,{children:`1`}),`; возвращает `,c.jsx(n.code,{children:`undefined`}),` для нуля, отрицательных, бесконечных и нечисловых значений.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ttlMs?: unknown`}),` — исходная длительность TTL в миллисекундах.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`number | undefined`}),` — нормализованный положительный целочисленный TTL в миллисекундах (`,c.jsx(n.code,{children:`>= 1`}),`) или `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.normalizeTtlMs(5000) // 5000
CmsVerification.normalizeTtlMs(0.5) // 1
CmsVerification.normalizeTtlMs(0) // undefined
CmsVerification.normalizeTtlMs(-100) // undefined
`})}),`
`,c.jsx(n.h4,{id:`cmsverificationverify`,children:c.jsx(n.code,{children:`CmsVerification.verify`})}),`
`,c.jsxs(n.p,{children:[`Вычисляет логическое значение или функцию-предикат через `,c.jsx(n.code,{children:`executeFunction()`}),` и регистрирует ошибку группы `,c.jsx(n.code,{children:`CMS_VERIFICATION_ERROR_GROUP`}),` через `,c.jsx(n.code,{children:`ErrorCenterThrow.on()`}),`, если результат равен `,c.jsx(n.code,{children:`false`}),` и `,c.jsx(n.code,{children:`isError = true`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isError: boolean = true`}),` — нужно ли выбрасывать `,c.jsx(n.code,{children:`ErrorCenterError`}),` при неудачной проверке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: boolean | (() => boolean) = false`}),` — логическое выражение или функция-предикат для проверки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: ErrorOptions`}),` — стандартные опции `,c.jsx(n.code,{children:`Error`}),` (например, `,c.jsx(n.code,{children:`{ cause }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string = 'invalid'`}),` — код ошибки в группе `,c.jsx(n.code,{children:`CMS_VERIFICATION_ERROR_GROUP`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`details?: D`}),` — необязательные структурированные данные ошибки.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если проверка прошла успешно, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { CmsVerification } from '@dxtmisha/cms-api'

CmsVerification.verify(
  true,
  () => record.code.length <= 64,
  undefined,
  'invalidCode',
  { code: record.code }
)
`})}),`
`,c.jsx(n.h2,{id:`коды-ошибок`,children:`Коды ошибок`}),`
`,c.jsxs(n.p,{children:[`Все ошибки `,c.jsx(n.code,{children:`CmsVerification`}),` относятся к группе `,c.jsx(n.code,{children:`CMS_VERIFICATION_ERROR_GROUP`}),` (`,c.jsx(n.code,{children:`'cms-verification'`}),`):`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'invalidId'`}),` — значение не является положительным безопасным целым числом (`,c.jsx(n.code,{children:`details: { id }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'invalidCode'`}),` — код сущности пуст или содержит пробелы (`,c.jsx(n.code,{children:`details: { code }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'invalidEmail'`}),` — email-адрес некорректен или содержит пробелы (`,c.jsx(n.code,{children:`details: { email }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'invalidName'`}),` — обязательное название сущности пусто (`,c.jsx(n.code,{children:`details: { name }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'invalidPhone'`}),` — номер телефона не содержит цифр или не является допустимым положительным безопасным целым числом (`,c.jsx(n.code,{children:`details: { phone }`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`'invalid'`}),` — общая ошибка валидации (`,c.jsx(n.code,{children:`details: { value }`}),` или пользовательские `,c.jsx(n.code,{children:`details`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};