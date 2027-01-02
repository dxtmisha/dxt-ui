import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/GeoUnitRef`}),`
`,c.jsx(t.h1,{id:`класс-geounitref`,children:`Класс GeoUnitRef`}),`
`,c.jsxs(t.p,{children:[`Реактивная обёртка `,c.jsx(t.code,{children:`GeoUnit`}),`, форматирующая исходные метрические значения в региональных единицах. Ссылки на локаль и число обновляют сохранённые вычисляемые результаты без пересоздания обёртки.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Региональная конвертация`}),` — исходные единицы преобразуются согласно настройкам страны.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Реактивные входы`}),` — значения, локаль и единица общего `,c.jsx(t.code,{children:`format()`}),` могут быть ссылками.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Опции форматирования`}),` — принимает `,c.jsx(t.code,{children:`Intl.NumberFormatOptions`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor(code?: RefOrNormal<string | undefined>)`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Код локали, страны или языка; ссылка поддерживается согласно сигнатуре.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(t.p,{children:[`Без явной локали следует `,c.jsx(t.code,{children:`GeoRef.getLocation()`}),`. Явная ссылка на локаль заменяет этот резервный источник. Принимает числовые строки. `,c.jsx(t.code,{children:`format()`}),` использует идентификаторы `,c.jsx(t.code,{children:`square-meter`}),`, `,c.jsx(t.code,{children:`kilometer-per-hour`}),` и подобные; неизвестный идентификатор возвращает вход как текст. Опции передаются обычным объектом, а не ссылкой.`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GeoUnitRef } from '@dxtmisha/functional'
import { ref } from 'vue'

const locale = /*#__PURE__*/ ref('vi-VN')
const value = /*#__PURE__*/ ref(0)
const units = /*#__PURE__*/ new GeoUnitRef(locale)
const temperature = /*#__PURE__*/ units.celsius(value)
locale.value = 'en-US'
const generic = /*#__PURE__*/ units.format(value, ref('celsius'))
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`местоположение`,children:`Местоположение`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getLocation(): ComputedRef<string>`}),` — Возвращает разрешённую стандартную локаль вычисляемой ссылкой.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`общая-конвертация`,children:`Общая конвертация`}),`
`,c.jsx(t.h4,{id:`format`,children:c.jsx(t.code,{children:`format`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`format( value: RefOrNormal<NumberOrString>, unit: RefOrNormal<string>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsxs(t.p,{children:[`Реактивно выбирает исходную метрическую единицу и делегирует преобразование и форматирование `,c.jsx(t.code,{children:`GeoUnit`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Значение для форматирования; ссылка поддерживается согласно сигнатуре.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`unit: RefOrNormal<string>`}),` — Идентификатор единицы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Intl.NumberFormatOptions`}),` — Параметры настройки.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ComputedRef<string>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const formatted = /*#__PURE__*/ units.format(value, ref('meter'), { maximumFractionDigits: 2 })
`})}),`
`,c.jsx(t.h3,{id:`методы-единиц-измерения`,children:`Методы единиц измерения`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`millimeter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует миллиметры; преобразует в `,c.jsx(t.code,{children:`inch`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`centimeter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует сантиметры; преобразует в `,c.jsx(t.code,{children:`inch`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`meter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует метры; преобразует в `,c.jsx(t.code,{children:`foot`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`kilometer( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует километры; преобразует в `,c.jsx(t.code,{children:`mile`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`squareMeter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует квадратные метры; преобразует в `,c.jsx(t.code,{children:`square-foot`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`hectare( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует гектары; преобразует в `,c.jsx(t.code,{children:`acre`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`gram( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует граммы; преобразует в `,c.jsx(t.code,{children:`ounce`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`kilogram( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует килограммы; преобразует в `,c.jsx(t.code,{children:`pound`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`tonne( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует тонны; преобразует в `,c.jsx(t.code,{children:`ton`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`milliliter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует миллилитры; преобразует в `,c.jsx(t.code,{children:`fluid-ounce`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`liter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует литры; преобразует в `,c.jsx(t.code,{children:`gallon`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`celsius( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует градусы Цельсия; преобразует в `,c.jsx(t.code,{children:`fahrenheit`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`kilometerPerHour( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует километры в час; преобразует в `,c.jsx(t.code,{children:`mile-per-hour`}),`, если это задано настройками региона.`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};