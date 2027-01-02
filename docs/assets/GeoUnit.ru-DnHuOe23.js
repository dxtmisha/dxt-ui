import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/GeoUnit - Единицы измерения`}),`
`,c.jsx(t.h1,{id:`класс-geounit`,children:`Класс GeoUnit`}),`
`,c.jsxs(t.p,{children:[`Класс для локализованного форматирования единиц измерения и автоматической конвертации между метрической и неметрической системами. Автоматически преобразует метрические единицы (такие как грамм, метр, градус Цельсия) в локальные аналоги (унция, фут, градус Фаренгейта) для неметрических регионов (США, Мьянма, Либерия) и форматирует их с помощью `,c.jsx(t.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая конвертация`}),` — прозрачный перевод длины, площади, веса, объёма, температуры и скорости в соответствии с настройками страны из `,c.jsx(t.code,{children:`Geo`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Локализованное форматирование`}),` — интеграция с `,c.jsx(t.code,{children:`GeoIntl.unit()`}),` и поддержка стандартных опций `,c.jsx(t.code,{children:`Intl.NumberFormatOptions`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование экземпляров`}),` — паттерн мультитон (`,c.jsx(t.code,{children:`GeoUnit.getInstance()`}),`), переиспользующий экземпляры по стандартному коду локали.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { GeoUnit } from '@dxtmisha/functional-basic'

// Получение кэшированного экземпляра для текущей локали
const unit = GeoUnit.getInstance()

// Для конкретной локали
const usUnit = new GeoUnit('en-US')
const ruUnit = new GeoUnit('ru-RU')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`статические-методы`,children:`Статические методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`GeoUnit.getInstance(code?: string): GeoUnit`}),` — Возвращает кэшированный экземпляр `,c.jsx(t.code,{children:`GeoUnit`}),` для указанной локали.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`GeoUnit.setMaxItems(max?: number): void`}),` — Устанавливает максимальное количество кэшируемых экземпляров (по умолчанию `,c.jsx(t.code,{children:`32`}),`) и очищает кэш при превышении лимита.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`информация`,children:`Информация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocation(): string`}),` — Возвращает стандартный код локали (например, `,c.jsx(t.code,{children:`'en-US'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getTargetUnit(sourceUnit: string): string`}),` — Возвращает идентификатор целевой единицы измерения для текущей локали (например, `,c.jsx(t.code,{children:`'kilometer'`}),` → `,c.jsx(t.code,{children:`'mile'`}),` для `,c.jsx(t.code,{children:`en-US`}),`, `,c.jsx(t.code,{children:`'kilometer'`}),` для `,c.jsx(t.code,{children:`ru-RU`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`универсальное-форматирование-и-конвертация`,children:`Универсальное форматирование и конвертация`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`format(value: NumberOrString, unit: string, options?: Intl.NumberFormatOptions): string`}),` — Конвертирует и форматирует значение для указанной единицы измерения (`,c.jsx(t.code,{children:`'millimeter'`}),`, `,c.jsx(t.code,{children:`'centimeter'`}),`, `,c.jsx(t.code,{children:`'meter'`}),`, `,c.jsx(t.code,{children:`'kilometer'`}),`, `,c.jsx(t.code,{children:`'square-meter'`}),`, `,c.jsx(t.code,{children:`'hectare'`}),`, `,c.jsx(t.code,{children:`'gram'`}),`, `,c.jsx(t.code,{children:`'kilogram'`}),`, `,c.jsx(t.code,{children:`'tonne'`}),`, `,c.jsx(t.code,{children:`'milliliter'`}),`, `,c.jsx(t.code,{children:`'liter'`}),`, `,c.jsx(t.code,{children:`'celsius'`}),`, `,c.jsx(t.code,{children:`'kilometer-per-hour'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toNumber(value: NumberOrString, unit: string): number`}),` — Конвертирует значение для указанной единицы измерения в соответствии с локалью и возвращает число типа `,c.jsx(t.code,{children:`number`}),` без форматирования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unit(unit: string, options?: Intl.NumberFormatOptions, value?: NumberOrString): string`}),` — Возвращает только локализованное обозначение единицы измерения для указанной метрической единицы (с опциональным `,c.jsx(t.code,{children:`value`}),` для учёта формы множественного числа).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`GeoUnit`}),` сам выбирает единицу и стиль вывода. Опции вроде `,c.jsx(t.code,{children:`maximumFractionDigits`}),` управляют отображением. Если региональная настройка задаёт преобразование, для которого нет коэффициента или формулы, результат сохраняет исходное число и единицу. Для `,c.jsx(t.code,{children:`square-meter`}),`, `,c.jsx(t.code,{children:`square-foot`}),`, `,c.jsx(t.code,{children:`tonne`}),` и `,c.jsx(t.code,{children:`ton`}),` число форматируется по выбранной локали, а единица выводится в краткой форме. Этим единицам соответствуют `,c.jsx(t.code,{children:`m²`}),`, `,c.jsx(t.code,{children:`sq ft`}),`, `,c.jsx(t.code,{children:`t`}),` и `,c.jsx(t.code,{children:`tn`}),`.`]}),`
`,c.jsx(t.h3,{id:`специализированные-методы`,children:`Специализированные методы`}),`
`,c.jsxs(t.p,{children:[`Для каждой единицы доступен метод форматирования в строку и парный метод `,c.jsx(t.code,{children:`*Number(value: NumberOrString): number`}),`, возвращающий сконвертированное число:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`celsius`}),` / `,c.jsx(t.code,{children:`celsiusNumber`}),` — Градусы Цельсия (конвертируются в Фаренгейты для США).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`centimeter`}),` / `,c.jsx(t.code,{children:`centimeterNumber`}),` — Сантиметры (в дюймы).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`gram`}),` / `,c.jsx(t.code,{children:`gramNumber`}),` — Граммы (в унции).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hectare`}),` / `,c.jsx(t.code,{children:`hectareNumber`}),` — Гектары (в акры).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`kilogram`}),` / `,c.jsx(t.code,{children:`kilogramNumber`}),` — Килограммы (в фунты).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`kilometer`}),` / `,c.jsx(t.code,{children:`kilometerNumber`}),` — Километры (в мили).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`kilometerPerHour`}),` / `,c.jsx(t.code,{children:`kilometerPerHourNumber`}),` — Километры в час (в мили в час).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`liter`}),` / `,c.jsx(t.code,{children:`literNumber`}),` — Литры (в галлоны).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`meter`}),` / `,c.jsx(t.code,{children:`meterNumber`}),` — Метры (в футы).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`milliliter`}),` / `,c.jsx(t.code,{children:`milliliterNumber`}),` — Миллилитры (в жидкие унции).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`millimeter`}),` / `,c.jsx(t.code,{children:`millimeterNumber`}),` — Миллиметры (в дюймы).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`squareMeter`}),` / `,c.jsx(t.code,{children:`squareMeterNumber`}),` — Квадратные метры (в квадратные футы).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tonne`}),` / `,c.jsx(t.code,{children:`tonneNumber`}),` — Тонны (в короткие тонны).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`const ruUnit = GeoUnit.getInstance('ru-RU')
const usUnit = GeoUnit.getInstance('en-US')

console.log(ruUnit.meter(100))   // "100 м"
console.log(usUnit.meter(100))   // "328.084 ft"

console.log(ruUnit.celsius(0))   // "0 °C"
console.log(usUnit.celsius(0))   // "32°F"

console.log(usUnit.toNumber(10, 'kilometer')) // 6.21371192
console.log(usUnit.getTargetUnit('kilometer')) // "mile"
console.log(usUnit.unit('kilometer'))         // "mi"
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};