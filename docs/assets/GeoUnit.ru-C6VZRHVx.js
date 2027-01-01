import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/GeoUnit - Единицы измерения`}),`
`,c.jsx(n.h1,{id:`класс-geounit`,children:`Класс GeoUnit`}),`
`,c.jsxs(n.p,{children:[`Класс для локализованного форматирования единиц измерения и автоматической конвертации между метрической и неметрической системами. Автоматически преобразует метрические единицы (такие как грамм, метр, градус Цельсия) в локальные аналоги (унция, фут, градус Фаренгейта) для неметрических регионов (США, Мьянма, Либерия) и форматирует их с помощью `,c.jsx(n.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая конвертация`}),` — прозрачный перевод длины, площади, веса, объёма, температуры и скорости в соответствии с настройками страны из `,c.jsx(n.code,{children:`Geo`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Локализованное форматирование`}),` — интеграция с `,c.jsx(n.code,{children:`GeoIntl.unit()`}),` и поддержка стандартных опций `,c.jsx(n.code,{children:`Intl.NumberFormatOptions`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование экземпляров`}),` — паттерн мультитон (`,c.jsx(n.code,{children:`GeoUnit.getInstance()`}),`), переиспользующий экземпляры по стандартному коду локали.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { GeoUnit } from '@dxtmisha/functional-basic'

// Получение кэшированного экземпляра для текущей локали
const unit = GeoUnit.getInstance()

// Для конкретной локали
const usUnit = new GeoUnit('en-US')
const ruUnit = new GeoUnit('ru-RU')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`статические-методы`,children:`Статические методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`GeoUnit.getInstance(code?: string): GeoUnit`}),` — Возвращает кэшированный экземпляр `,c.jsx(n.code,{children:`GeoUnit`}),` для указанной локали.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`GeoUnit.setMaxItems(max?: number): void`}),` — Устанавливает максимальное количество кэшируемых экземпляров (по умолчанию `,c.jsx(n.code,{children:`32`}),`) и очищает кэш при превышении лимита.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`информация`,children:`Информация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocation(): string`}),` — Возвращает стандартный код локали (например, `,c.jsx(n.code,{children:`'en-US'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getTargetUnit(sourceUnit: string): string`}),` — Возвращает идентификатор целевой единицы измерения для текущей локали (например, `,c.jsx(n.code,{children:`'kilometer'`}),` → `,c.jsx(n.code,{children:`'mile'`}),` для `,c.jsx(n.code,{children:`en-US`}),`, `,c.jsx(n.code,{children:`'kilometer'`}),` для `,c.jsx(n.code,{children:`ru-RU`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`универсальное-форматирование-и-конвертация`,children:`Универсальное форматирование и конвертация`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`format(value: NumberOrString, unit: string, options?: Intl.NumberFormatOptions): string`}),` — Конвертирует и форматирует значение для указанной единицы измерения (`,c.jsx(n.code,{children:`'millimeter'`}),`, `,c.jsx(n.code,{children:`'centimeter'`}),`, `,c.jsx(n.code,{children:`'meter'`}),`, `,c.jsx(n.code,{children:`'kilometer'`}),`, `,c.jsx(n.code,{children:`'square-meter'`}),`, `,c.jsx(n.code,{children:`'hectare'`}),`, `,c.jsx(n.code,{children:`'gram'`}),`, `,c.jsx(n.code,{children:`'kilogram'`}),`, `,c.jsx(n.code,{children:`'tonne'`}),`, `,c.jsx(n.code,{children:`'milliliter'`}),`, `,c.jsx(n.code,{children:`'liter'`}),`, `,c.jsx(n.code,{children:`'celsius'`}),`, `,c.jsx(n.code,{children:`'kilometer-per-hour'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toNumber(value: NumberOrString, unit: string): number`}),` — Конвертирует значение для указанной единицы измерения в соответствии с локалью и возвращает число типа `,c.jsx(n.code,{children:`number`}),` без форматирования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unit(unit: string, options?: Intl.NumberFormatOptions, value?: NumberOrString): string`}),` — Возвращает только локализованное обозначение единицы измерения для указанной метрической единицы (с опциональным `,c.jsx(n.code,{children:`value`}),` для учёта формы множественного числа).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`GeoUnit`}),` сам выбирает единицу и стиль вывода. Опции вроде `,c.jsx(n.code,{children:`maximumFractionDigits`}),` управляют отображением. Если региональная настройка задаёт преобразование, для которого нет коэффициента или формулы, результат сохраняет исходное число и единицу. Для `,c.jsx(n.code,{children:`square-meter`}),`, `,c.jsx(n.code,{children:`square-foot`}),`, `,c.jsx(n.code,{children:`tonne`}),` и `,c.jsx(n.code,{children:`ton`}),` число форматируется по выбранной локали, а единица выводится в краткой форме. Этим единицам соответствуют `,c.jsx(n.code,{children:`m²`}),`, `,c.jsx(n.code,{children:`sq ft`}),`, `,c.jsx(n.code,{children:`t`}),` и `,c.jsx(n.code,{children:`tn`}),`.`]}),`
`,c.jsx(n.h3,{id:`специализированные-методы`,children:`Специализированные методы`}),`
`,c.jsxs(n.p,{children:[`Для каждой единицы доступен метод форматирования в строку и парный метод `,c.jsx(n.code,{children:`*Number(value: NumberOrString): number`}),`, возвращающий сконвертированное число:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`celsius`}),` / `,c.jsx(n.code,{children:`celsiusNumber`}),` — Градусы Цельсия (конвертируются в Фаренгейты для США).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`centimeter`}),` / `,c.jsx(n.code,{children:`centimeterNumber`}),` — Сантиметры (в дюймы).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`gram`}),` / `,c.jsx(n.code,{children:`gramNumber`}),` — Граммы (в унции).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hectare`}),` / `,c.jsx(n.code,{children:`hectareNumber`}),` — Гектары (в акры).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`kilogram`}),` / `,c.jsx(n.code,{children:`kilogramNumber`}),` — Килограммы (в фунты).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`kilometer`}),` / `,c.jsx(n.code,{children:`kilometerNumber`}),` — Километры (в мили).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`kilometerPerHour`}),` / `,c.jsx(n.code,{children:`kilometerPerHourNumber`}),` — Километры в час (в мили в час).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`liter`}),` / `,c.jsx(n.code,{children:`literNumber`}),` — Литры (в галлоны).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`meter`}),` / `,c.jsx(n.code,{children:`meterNumber`}),` — Метры (в футы).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`milliliter`}),` / `,c.jsx(n.code,{children:`milliliterNumber`}),` — Миллилитры (в жидкие унции).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`millimeter`}),` / `,c.jsx(n.code,{children:`millimeterNumber`}),` — Миллиметры (в дюймы).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`squareMeter`}),` / `,c.jsx(n.code,{children:`squareMeterNumber`}),` — Квадратные метры (в квадратные футы).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tonne`}),` / `,c.jsx(n.code,{children:`tonneNumber`}),` — Тонны (в короткие тонны).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`const ruUnit = GeoUnit.getInstance('ru-RU')
const usUnit = GeoUnit.getInstance('en-US')

console.log(ruUnit.meter(100))   // "100 м"
console.log(usUnit.meter(100))   // "328.084 ft"

console.log(ruUnit.celsius(0))   // "0 °C"
console.log(usUnit.celsius(0))   // "32°F"

console.log(usUnit.toNumber(10, 'kilometer')) // 6.21371192
console.log(usUnit.getTargetUnit('kilometer')) // "mile"
console.log(usUnit.unit('kilometer'))         // "mi"
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};