import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Classes/GeoUnitRef`}),`
`,c.jsx(n.h1,{id:`класс-geounitref`,children:`Класс GeoUnitRef`}),`
`,c.jsxs(n.p,{children:[`Реактивная обёртка `,c.jsx(n.code,{children:`GeoUnit`}),`, форматирующая исходные метрические значения в региональных единицах. Ссылки на локаль и число обновляют сохранённые вычисляемые результаты без пересоздания обёртки.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Региональная конвертация`}),` — исходные единицы преобразуются согласно настройкам страны.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Реактивные входы`}),` — значения, локаль и единица общего `,c.jsx(n.code,{children:`format()`}),` могут быть ссылками.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Опции форматирования`}),` — принимает `,c.jsx(n.code,{children:`Intl.NumberFormatOptions`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor(code?: RefOrNormal<string | undefined>)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Код локали, страны или языка; ссылка поддерживается согласно сигнатуре.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(n.p,{children:[`Без явной локали следует `,c.jsx(n.code,{children:`GeoRef.getLocation()`}),`. Явная ссылка на локаль заменяет этот резервный источник. Принимает числовые строки. `,c.jsx(n.code,{children:`format()`}),` использует идентификаторы `,c.jsx(n.code,{children:`square-meter`}),`, `,c.jsx(n.code,{children:`kilometer-per-hour`}),` и подобные; неизвестный идентификатор возвращает вход как текст. Опции передаются обычным объектом, а не ссылкой.`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GeoUnitRef } from '@dxtmisha/functional'
import { ref } from 'vue'

const locale = /*#__PURE__*/ ref('vi-VN')
const value = /*#__PURE__*/ ref(0)
const units = /*#__PURE__*/ new GeoUnitRef(locale)
const temperature = /*#__PURE__*/ units.celsius(value)
locale.value = 'en-US'
const generic = /*#__PURE__*/ units.format(value, ref('celsius'))
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`местоположение`,children:`Местоположение`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getLocation(): ComputedRef<string>`}),` — Возвращает разрешённую стандартную локаль вычисляемой ссылкой.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`общая-конвертация`,children:`Общая конвертация`}),`
`,c.jsx(n.h4,{id:`format`,children:c.jsx(n.code,{children:`format`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`format( value: RefOrNormal<NumberOrString>, unit: RefOrNormal<string>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`})}),`
`,c.jsxs(n.p,{children:[`Реактивно выбирает исходную метрическую единицу и делегирует преобразование и форматирование `,c.jsx(n.code,{children:`GeoUnit`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: RefOrNormal<NumberOrString>`}),` — Значение для форматирования; ссылка поддерживается согласно сигнатуре.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`unit: RefOrNormal<string>`}),` — Идентификатор единицы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Intl.NumberFormatOptions`}),` — Параметры настройки.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComputedRef<string>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const formatted = /*#__PURE__*/ units.format(value, ref('meter'), { maximumFractionDigits: 2 })
`})}),`
`,c.jsx(n.h3,{id:`методы-единиц-измерения`,children:`Методы единиц измерения`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`millimeter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует миллиметры; преобразует в `,c.jsx(n.code,{children:`inch`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`centimeter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует сантиметры; преобразует в `,c.jsx(n.code,{children:`inch`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`meter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует метры; преобразует в `,c.jsx(n.code,{children:`foot`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`kilometer( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует километры; преобразует в `,c.jsx(n.code,{children:`mile`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`squareMeter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует квадратные метры; преобразует в `,c.jsx(n.code,{children:`square-foot`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`hectare( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует гектары; преобразует в `,c.jsx(n.code,{children:`acre`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`gram( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует граммы; преобразует в `,c.jsx(n.code,{children:`ounce`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`kilogram( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует килограммы; преобразует в `,c.jsx(n.code,{children:`pound`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`tonne( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует тонны; преобразует в `,c.jsx(n.code,{children:`ton`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`milliliter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует миллилитры; преобразует в `,c.jsx(n.code,{children:`fluid-ounce`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`liter( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует литры; преобразует в `,c.jsx(n.code,{children:`gallon`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`celsius( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует градусы Цельсия; преобразует в `,c.jsx(n.code,{children:`fahrenheit`}),`, если это задано настройками региона.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`kilometerPerHour( value: RefOrNormal<NumberOrString>, options?: Intl.NumberFormatOptions ): ComputedRef<string>`}),` — Форматирует километры в час; преобразует в `,c.jsx(n.code,{children:`mile-per-hour`}),`, если это задано настройками региона.`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};