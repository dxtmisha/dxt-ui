import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/GeoPhone - Маски телефонов`}),`
`,c.jsx(n.h1,{id:`класс-geophone`,children:`Класс GeoPhone`}),`
`,c.jsxs(n.p,{children:[`Специализированный класс для хранения и обработки масок международных телефонных номеров. Обеспечивает механизм идентификации страны по строке номера, форматирование необработанных чисел в локализованные маски и управление комплексной картой телефонных кодов на базе префиксного дерева. Класс тесно интегрирован с гео-данными `,c.jsx(n.code,{children:`Geo`}),`, что позволяет автоматически определять маску на основе текущей локали пользователя или переданных кодов стран.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое сопоставление`}),` — динамически определяет подходящую страну и паттерн маски через рекурсивный поиск по префиксному дереву.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Оптимизация дерева префиксов`}),` — использует специализированную структуру `,c.jsx(n.code,{children:`map`}),` (Trie) для высокопроизводительного поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеллектуальная нормализация`}),` — автоматически обрабатывает региональные вариации набора, такие как ведущие нули или национальные префиксы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартизированное форматирование`}),` — преобразует сырые числовые строки в читаемые форматы.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,c.jsx(n.p,{children:`Вы можете использовать статические методы класса для быстрой идентификации страны по номеру телефона или форматирования.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoPhone } from '@dxtmisha/functional-basic'

// Идентификация страны по номеру
const info = GeoPhone.getByPhone('79001234567')
console.log(info.item?.value) // 'RU'

// Полная информация и форматирование по маске
const fullInfo = GeoPhone.getByPhoneFull('+7 (900) 123-45-67')
console.log(fullInfo.format) // '+7-900-123-45-67'
console.log(GeoPhone.cleanPhone('+7 (900) 123-45-67')) // '79001234567'
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`информация`,children:`Информация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): GeoPhoneValue[]`}),` — Возвращает полный отсортированный плоский список всех зарегистрированных метаданных международных телефонов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMap(): Record<string, GeoPhoneMap>`}),` — Возвращает корневой узел внутреннего префиксного дерева для поиска.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Сбрасывает кэшированные список телефонов и префиксную карту, вызывая их перестроение при следующем обращении (полезно после `,c.jsx(n.code,{children:`Geo.add()`}),` и в тестах).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`выбор-и-форматирование`,children:`Выбор и форматирование`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(code: string): GeoPhoneValue | undefined`}),` — Извлекает метаданные телефона, связанные с конкретным кодом страны (включая альтернативные алиасы стран).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByCode(code: string): GeoPhoneMap | undefined`}),` — Возвращает полную информацию о масках для заданного кода страны, включая все маски альтернативных подкодов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCodes(code: string): string[]`}),` — Возвращает список уникальных телефонных кодов страны, включая альтернативные подкоды при их наличии (например, `,c.jsx(n.code,{children:`['1-809', '1-829', '1-849']`}),` для `,c.jsx(n.code,{children:`DO`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByPhone(phone: string): GeoPhoneMapInfo`}),` — Анализирует строку номера телефона для извлечения информации и подходящей маски.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getByPhoneFull(phone: string, isPartial?: boolean): GeoPhoneMapInfoFull`}),` — Возвращает расширенную информацию о номере телефона, включая очищенную числовую строку (`,c.jsx(n.code,{children:`full`}),`) и отформатированный по маске номер (`,c.jsx(n.code,{children:`format`}),`). При `,c.jsx(n.code,{children:`isPartial = true`}),` также форматирует неполные номера по ближайшей подходящей маске.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`cleanPhone(value: string): string`}),` — Удаляет все нецифровые символы из строки телефона.`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`защищенные-вспомогательные-методы-protected`,children:[`Защищенные вспомогательные методы (`,c.jsx(n.code,{children:`protected`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toMask(phone: string, masks?: readonly string[], isRemoveZero?: boolean, isPartial?: boolean): string | undefined`}),` — Преобразует сырую числовую строку телефона в отформатированную версию по маске (при `,c.jsx(n.code,{children:`isPartial = true`}),` также форматирует неполные номера).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeZero(phone: string): string`}),` — Стандартизирует внутреннее представление номера, удаляя ведущие нули или корректируя региональные префиксы.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы-данных`,children:`Типы данных`}),`
`,c.jsx(n.h3,{id:`geophonevalue`,children:c.jsx(n.code,{children:`GeoPhoneValue`})}),`
`,c.jsx(n.p,{children:`Базовая структура метаданных для конфигурации телефона каждой страны:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`phone: number`}),` — Телефонный код страны (например, `,c.jsx(n.code,{children:`7`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`within?: string`}),` — Код внутреннего правила набора (используется для выбора спецсимвола в маске).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`withinSkip?: boolean`}),` — Пропускает замену символов `,c.jsx(n.code,{children:`*`}),` на спецсимвол `,c.jsx(n.code,{children:`within`}),` в масках страны.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask: string[]`}),` — Массив паттернов масок, закрепленных за страной.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string`}),` — Идентификатор страны (ISO 3166).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`geophonemap`,children:c.jsx(n.code,{children:`GeoPhoneMap`})}),`
`,c.jsx(n.p,{children:`Узел внутреннего префиксного дерева (Trie), используемый для поиска:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: GeoPhoneValue[]`}),` — Список всех элементов, доступных в данной ветви дерева.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`info: GeoPhoneValue | undefined`}),` — Метаданные телефона, если текущий узел является завершенным кодом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string | undefined`}),` — Идентификатор страны для данного узла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask: string[]`}),` — Массив масок с подставленными спецсимволами (`,c.jsx(n.code,{children:`~`}),`, `,c.jsx(n.code,{children:`=`}),`, `,c.jsx(n.code,{children:`$`}),`, `,c.jsx(n.code,{children:`?`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maskFull: string[]`}),` — Полные маски, включая международный код.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`next: Record<string, GeoPhoneMap>`}),` — Указатели на следующие цифры номера в дереве поиска.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`geophonemapinfo`,children:c.jsx(n.code,{children:`GeoPhoneMapInfo`})}),`
`,c.jsxs(n.p,{children:[`Результат выполнения метода поиска `,c.jsx(n.code,{children:`getByPhone`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item?: GeoPhoneMap`}),` — Найденный узел дерева с информацией о стране и масках.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`phone?: string`}),` — Оставшаяся часть номера после отделения кода страны.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`geophonemapinfofull`,children:c.jsx(n.code,{children:`GeoPhoneMapInfoFull`})}),`
`,c.jsxs(n.p,{children:[`Расширенный результат выполнения метода `,c.jsx(n.code,{children:`getByPhoneFull`}),` (наследует `,c.jsx(n.code,{children:`GeoPhoneMapInfo`}),`):`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`full: string`}),` — Полный номер телефона (только цифры).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`format: string`}),` — Отформатированный номер телефона по маске (поддерживает частичное форматирование при `,c.jsx(n.code,{children:`isPartial = true`}),` или возвращает исходную строку при отсутствии подходящей маски).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask: string`}),` — Номер телефона в формате маски (`,c.jsx(n.code,{children:`+7-999-123-45-67`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`e164: string`}),` — Номер телефона в формате E.164 (`,c.jsx(n.code,{children:`+79991234567`}),` или пустая строка при отсутствии цифр).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`digits: string`}),` — Номер телефона только из цифр (`,c.jsx(n.code,{children:`79991234567`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`работа-со-спецсимволами-within`,children:`Работа со спецсимволами (Within)`}),`
`,c.jsxs(n.p,{children:[`Внутренняя логика класса заменяет символы `,c.jsx(n.code,{children:`*`}),` в маске на спецсимвол в зависимости от региональных правил:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`~`}),` — для России (код внутри страны `,c.jsx(n.code,{children:`'8'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`=`}),` — для регионов с внутренним кодом `,c.jsx(n.code,{children:`'0'`}),` (например, Германия).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`?`}),` — для регионов с внутренним кодом `,c.jsx(n.code,{children:`'06'`}),` (например, Венгрия).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$`}),` — для регионов с внутренним кодом `,c.jsx(n.code,{children:`'4'`}),`.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const mapInfo = GeoPhone.getByCode('RU')
console.log(mapInfo?.mask[0]) // '+~-***-***-**-**'
`})}),`
`,c.jsx(n.h3,{id:`полный-разбор-и-форматирование-номера`,children:`Полный разбор и форматирование номера`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const result = GeoPhone.getByPhoneFull('+7 (999) 123-45-67')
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};