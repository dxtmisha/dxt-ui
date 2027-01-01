import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/3. Geo и форматирование`}),`
`,c.jsx(t.h1,{id:`geo-и-форматирование`,children:`Geo и форматирование`}),`
`,c.jsx(t.p,{children:`Инструменты для управления локализацией (i18n), географическими данными и умного форматирования. Система автоматически определяет настройки пользователя и обеспечивает корректное отображение валют, дат и чисел по государственным стандартам.`}),`
`,c.jsx(t.h2,{id:`локализация-geo`,children:`Локализация (Geo)`}),`
`,c.jsx(t.p,{children:`Управление глобальным состоянием страны, языка и временной зоны. Поддерживает автоопределение по браузеру и сохранение в сессии.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Geo } from '@dxtmisha/functional-basic'

// Глобальные настройки
Geo.set('en-US', true)      // Установить локаль и сохранить в браузере
Geo.setTimezone(300)       // Переопределить временную зону
Geo.getCountry()            // 'US'

// Работа со справочниками
const list = Geo.getList()  // Полный список стран и языков
const current = Geo.getItem() // Объект с данными текущей локали
const hasRU = Geo.getList().some(item => item.country === 'RU') // Проверка поддержки страны
`})}),`
`,c.jsx(t.h2,{id:`форматирование-geointl`,children:`Форматирование (GeoIntl)`}),`
`,c.jsxs(t.p,{children:[`Универсальный движок для работы с данными на основе нативного `,c.jsx(t.code,{children:`Intl`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoIntl } from '@dxtmisha/functional-basic'

const intl = GeoIntl.getInstance()

// Числа и валюты
intl.currency(1000, 'USD')          // '$1,000.00'
intl.percent(0.15)                  // '15%'

// Даты и время
intl.date(new Date(), 'full')       // Полноформатная дата
intl.relative(new Date() - 3600000) // '1 час назад'
intl.relativeLimit(pastDate, 7)     // Относительно (до 7 дней) или дата

// Утилиты
intl.plural(5, 'яблоко|яблока|яблок') // Склонение
intl.sizeFile(1024 * 1024)           // '1 МБ'
intl.sort(['яблоко', 'Ёж', 'арбуз'])  // Умная сортировка списка
intl.display('DE', 'region')        // 'Германия' (локализовано)
`})}),`
`,c.jsx(t.h2,{id:`флаги-стран-geoflag`,children:`Флаги стран (GeoFlag)`}),`
`,c.jsx(t.p,{children:`Получение иконок флагов и названий стран на родном языке или языке системы.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoFlag } from '@dxtmisha/functional-basic'

const geoFlag = new GeoFlag('ru-RU')

// Данные конкретной страны
const ru = geoFlag.get('RU') // { icon: 'f-ru', country: 'Россия', area: '7', ... }

// Список имен на языке оригинала
const native = geoFlag.getNational(['DE']) 
// [{ country: 'Германия', nationalCountry: 'Deutschland', ... }]
`})}),`
`,c.jsx(t.h2,{id:`телефоны-geophone`,children:`Телефоны (GeoPhone)`}),`
`,c.jsx(t.p,{children:`Автоопределение страны по номеру и работа с международными масками.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoPhone } from '@dxtmisha/functional-basic'

// Умная детекция
const { item, phone } = GeoPhone.getByPhone('79001234567') 
// item — данные страны (RU), phone — очищенный номер

// Форматирование
GeoPhone.getByPhoneFull('79001234567').format // '+7 (900) 123-45-67'
GeoPhone.cleanPhone(' +7 (900) 123-45-67 ') // '79001234567' (очистка)
`})}),`
`,c.jsx(t.h2,{id:`списки-formatters`,children:`Списки (Formatters)`}),`
`,c.jsxs(t.p,{children:[`Массовое форматирование массивов объектов. Автоматически создает новые свойства с суффиксом `,c.jsx(t.code,{children:`Format`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Formatters, FormattersType } from '@dxtmisha/functional-basic'

const options = {
  price: { type: FormattersType.currency, options: { options: 'USD' } },
  birthday: { type: FormattersType.date },
  name: { type: FormattersType.name, options: { firstPropName: 'firstName', lastPropName: 'lastName' } }, // Объединяет firstName/lastName
  count: { type: FormattersType.plural, options: { words: 'штука|штуки|штук' } },
  status: { 
    transformation: (v) => v === 1 ? 'Ок' : 'Ошибка' 
  }
}

// transformed — копия data с полями priceFormat, birthdayFormat и т.д.
const transformed = new Formatters(options, data).to()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};