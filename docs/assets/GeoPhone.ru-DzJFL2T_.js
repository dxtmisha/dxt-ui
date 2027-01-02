import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/GeoPhone - Маски телефонов`}),`
`,c.jsx(t.h1,{id:`класс-geophone`,children:`Класс GeoPhone`}),`
`,c.jsxs(t.p,{children:[`Специализированный класс для хранения и обработки масок международных телефонных номеров. Обеспечивает механизм идентификации страны по строке номера, форматирование необработанных чисел в локализованные маски и управление комплексной картой телефонных кодов на базе префиксного дерева. Класс тесно интегрирован с гео-данными `,c.jsx(t.code,{children:`Geo`}),`, что позволяет автоматически определять маску на основе текущей локали пользователя или переданных кодов стран.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое сопоставление`}),` — динамически определяет подходящую страну и паттерн маски через рекурсивный поиск по префиксному дереву.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Оптимизация дерева префиксов`}),` — использует специализированную структуру `,c.jsx(t.code,{children:`map`}),` (Trie) для высокопроизводительного поиска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеллектуальная нормализация`}),` — автоматически обрабатывает региональные вариации набора, такие как ведущие нули или национальные префиксы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартизированное форматирование`}),` — преобразует сырые числовые строки в читаемые форматы.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(t.p,{children:`Вы можете использовать статические методы класса для быстрой идентификации страны по номеру телефона или форматирования.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoPhone } from '@dxtmisha/functional-basic'

// Идентификация страны по номеру
const info = GeoPhone.getByPhone('79001234567')
console.log(info.item?.value) // 'RU'

// Полная информация и форматирование по маске
const fullInfo = GeoPhone.getByPhoneFull('+7 (900) 123-45-67')
console.log(fullInfo.format) // '+7-900-123-45-67'
console.log(GeoPhone.cleanPhone('+7 (900) 123-45-67')) // '79001234567'
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`информация`,children:`Информация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): GeoPhoneValue[]`}),` — Возвращает полный отсортированный плоский список всех зарегистрированных метаданных международных телефонов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMap(): Record<string, GeoPhoneMap>`}),` — Возвращает корневой узел внутреннего префиксного дерева для поиска.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Сбрасывает кэшированные список телефонов и префиксную карту, вызывая их перестроение при следующем обращении (полезно после `,c.jsx(t.code,{children:`Geo.add()`}),` и в тестах).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`выбор-и-форматирование`,children:`Выбор и форматирование`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(code: string): GeoPhoneValue | undefined`}),` — Извлекает метаданные телефона, связанные с конкретным кодом страны (включая альтернативные алиасы стран).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByCode(code: string): GeoPhoneMap | undefined`}),` — Возвращает полную информацию о масках для заданного кода страны, включая все маски альтернативных подкодов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCodes(code: string): string[]`}),` — Возвращает список уникальных телефонных кодов страны, включая альтернативные подкоды при их наличии (например, `,c.jsx(t.code,{children:`['1-809', '1-829', '1-849']`}),` для `,c.jsx(t.code,{children:`DO`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByPhone(phone: string): GeoPhoneMapInfo`}),` — Анализирует строку номера телефона для извлечения информации и подходящей маски.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getByPhoneFull(phone: string, isPartial?: boolean): GeoPhoneMapInfoFull`}),` — Возвращает расширенную информацию о номере телефона, включая очищенную числовую строку (`,c.jsx(t.code,{children:`full`}),`) и отформатированный по маске номер (`,c.jsx(t.code,{children:`format`}),`). При `,c.jsx(t.code,{children:`isPartial = true`}),` также форматирует неполные номера по ближайшей подходящей маске.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`cleanPhone(value: string): string`}),` — Удаляет все нецифровые символы из строки телефона.`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`защищенные-вспомогательные-методы-protected`,children:[`Защищенные вспомогательные методы (`,c.jsx(t.code,{children:`protected`}),`)`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toMask(phone: string, masks?: readonly string[], isRemoveZero?: boolean, isPartial?: boolean): string | undefined`}),` — Преобразует сырую числовую строку телефона в отформатированную версию по маске (при `,c.jsx(t.code,{children:`isPartial = true`}),` также форматирует неполные номера).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeZero(phone: string): string`}),` — Стандартизирует внутреннее представление номера, удаляя ведущие нули или корректируя региональные префиксы.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы-данных`,children:`Типы данных`}),`
`,c.jsx(t.h3,{id:`geophonevalue`,children:c.jsx(t.code,{children:`GeoPhoneValue`})}),`
`,c.jsx(t.p,{children:`Базовая структура метаданных для конфигурации телефона каждой страны:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`phone: number`}),` — Телефонный код страны (например, `,c.jsx(t.code,{children:`7`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`within?: string`}),` — Код внутреннего правила набора (используется для выбора спецсимвола в маске).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`withinSkip?: boolean`}),` — Пропускает замену символов `,c.jsx(t.code,{children:`*`}),` на спецсимвол `,c.jsx(t.code,{children:`within`}),` в масках страны.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mask: string[]`}),` — Массив паттернов масок, закрепленных за страной.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string`}),` — Идентификатор страны (ISO 3166).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`geophonemap`,children:c.jsx(t.code,{children:`GeoPhoneMap`})}),`
`,c.jsx(t.p,{children:`Узел внутреннего префиксного дерева (Trie), используемый для поиска:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`items: GeoPhoneValue[]`}),` — Список всех элементов, доступных в данной ветви дерева.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`info: GeoPhoneValue | undefined`}),` — Метаданные телефона, если текущий узел является завершенным кодом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string | undefined`}),` — Идентификатор страны для данного узла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mask: string[]`}),` — Массив масок с подставленными спецсимволами (`,c.jsx(t.code,{children:`~`}),`, `,c.jsx(t.code,{children:`=`}),`, `,c.jsx(t.code,{children:`$`}),`, `,c.jsx(t.code,{children:`?`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maskFull: string[]`}),` — Полные маски, включая международный код.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`next: Record<string, GeoPhoneMap>`}),` — Указатели на следующие цифры номера в дереве поиска.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`geophonemapinfo`,children:c.jsx(t.code,{children:`GeoPhoneMapInfo`})}),`
`,c.jsxs(t.p,{children:[`Результат выполнения метода поиска `,c.jsx(t.code,{children:`getByPhone`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item?: GeoPhoneMap`}),` — Найденный узел дерева с информацией о стране и масках.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`phone?: string`}),` — Оставшаяся часть номера после отделения кода страны.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`geophonemapinfofull`,children:c.jsx(t.code,{children:`GeoPhoneMapInfoFull`})}),`
`,c.jsxs(t.p,{children:[`Расширенный результат выполнения метода `,c.jsx(t.code,{children:`getByPhoneFull`}),` (наследует `,c.jsx(t.code,{children:`GeoPhoneMapInfo`}),`):`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`full: string`}),` — Полный номер телефона (только цифры).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`format: string`}),` — Отформатированный номер телефона по маске (поддерживает частичное форматирование при `,c.jsx(t.code,{children:`isPartial = true`}),` или возвращает исходную строку при отсутствии подходящей маски).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mask: string`}),` — Номер телефона в формате маски (`,c.jsx(t.code,{children:`+7-999-123-45-67`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`e164: string`}),` — Номер телефона в формате E.164 (`,c.jsx(t.code,{children:`+79991234567`}),` или пустая строка при отсутствии цифр).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`digits: string`}),` — Номер телефона только из цифр (`,c.jsx(t.code,{children:`79991234567`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`работа-со-спецсимволами-within`,children:`Работа со спецсимволами (Within)`}),`
`,c.jsxs(t.p,{children:[`Внутренняя логика класса заменяет символы `,c.jsx(t.code,{children:`*`}),` в маске на спецсимвол в зависимости от региональных правил:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`~`}),` — для России (код внутри страны `,c.jsx(t.code,{children:`'8'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`=`}),` — для регионов с внутренним кодом `,c.jsx(t.code,{children:`'0'`}),` (например, Германия).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`?`}),` — для регионов с внутренним кодом `,c.jsx(t.code,{children:`'06'`}),` (например, Венгрия).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$`}),` — для регионов с внутренним кодом `,c.jsx(t.code,{children:`'4'`}),`.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const mapInfo = GeoPhone.getByCode('RU')
console.log(mapInfo?.mask[0]) // '+~-***-***-**-**'
`})}),`
`,c.jsx(t.h3,{id:`полный-разбор-и-форматирование-номера`,children:`Полный разбор и форматирование номера`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const result = GeoPhone.getByPhoneFull('+7 (999) 123-45-67')
console.log(result.item?.value) // 'RU'
console.log(result.phone)       // '9991234567'
console.log(result.full)        // '79991234567'
console.log(result.format)      // '+7-999-123-45-67'
console.log(result.mask)        // '+7-999-123-45-67'
console.log(result.e164)        // '+79991234567'
console.log(result.digits)      // '79991234567'

// Частичное форматирование для неполного номера
const partial = GeoPhone.getByPhoneFull('+7 (999) 123', true)
console.log(partial.format)     // '+7-999-123'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};