import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/Classes/GeoFlagRef - Реактивное управление флагами стран`}),`
`,c.jsx(t.h1,{id:`класс-geoflagref`,children:`Класс GeoFlagRef`}),`
`,c.jsxs(t.p,{children:[`Реактивная обёртка над `,c.jsx(t.code,{children:`GeoFlag`}),` для данных стран, языков и идентификаторов иконок флагов. Базовый экземпляр следует переданной ссылке на код либо текущему местоположению `,c.jsx(t.code,{children:`GeoRef`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Реактивный код`}),` — сохранённые вычисляемые результаты следуют изменениям кода.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Явный поиск`}),` — код метода имеет приоритет над кодом поиска конструктора.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Каталоги`}),` — доступны отфильтрованные списки и названия на национальных языках.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`constructor( code?: RefOrNormal<string | undefined> )`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Код локали, страны или языка; ссылка поддерживается согласно сигнатуре.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(t.p,{children:[`Метод `,c.jsx(t.code,{children:`getCode()`}),` возвращает обычную строку на момент вызова. Остальные геттеры возвращают вычисляемые ссылки. `,c.jsx(t.code,{children:`getFlag()`}),` возвращает идентификатор иконки, например `,c.jsx(t.code,{children:`f-vn`}),`, а не URL изображения. Отсутствие массива кодов запрашивает базовый каталог; пустой массив даёт пустой список. Порядок каталога и обработка неизвестных кодов определяются `,c.jsx(t.code,{children:`GeoFlag`}),`.`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { GeoFlagRef } from '@dxtmisha/functional'
import { ref } from 'vue'

const code = /*#__PURE__*/ ref('vi-VN')
const flags = /*#__PURE__*/ new GeoFlagRef(code)
const icon = /*#__PURE__*/ flags.getFlag()
const countries = /*#__PURE__*/ flags.getList(ref(['VN', 'US']))
code.value = 'en-US'
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`текущий-код`,children:`Текущий код`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode(): string`}),` — Возвращает текущий базовый код строкой.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`поиск-одной-записи`,children:`Поиск одной записи`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`get(code?: RefOrNormal<string | undefined>): ComputedRef<GeoFlagItem | undefined>`})}),`
`,c.jsx(t.p,{children:`Возвращает данные страны по явному либо текущему базовому коду.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Код локали, страны или языка; ссылка поддерживается согласно сигнатуре.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ComputedRef<GeoFlagItem | undefined>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ flags.get(code)
`})}),`
`,c.jsx(t.h4,{id:`getflag`,children:c.jsx(t.code,{children:`getFlag`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getFlag(code?: RefOrNormal<string | undefined>): ComputedRef<string | undefined>`})}),`
`,c.jsx(t.p,{children:`Возвращает идентификатор флага по явному либо текущему базовому коду.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Код локали, страны или языка; ссылка поддерживается согласно сигнатуре.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ComputedRef<string | undefined>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ flags.getFlag(code)
`})}),`
`,c.jsx(t.h4,{id:`getlanguage`,children:c.jsx(t.code,{children:`getLanguage`})}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`getLanguage(code?: RefOrNormal<string | undefined>): ComputedRef<GeoFlagItem | undefined>`})}),`
`,c.jsx(t.p,{children:`Возвращает данные языка по явному либо текущему базовому коду.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Код локали, страны или языка; ссылка поддерживается согласно сигнатуре.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`ComputedRef<GeoFlagItem | undefined>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ flags.getLanguage(code)
`})}),`
`,c.jsx(t.h3,{id:`каталоги`,children:`Каталоги`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getList(codes?: RefOrNormal<string[] | undefined>): ComputedRef<GeoFlagItem[]>`}),` — Возвращает флаги стран с необязательной фильтрацией реактивным списком кодов.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getListLanguage(codes?: RefOrNormal<string[] | undefined>): ComputedRef<GeoFlagItem[]>`}),` — Возвращает флаги языков с необязательной фильтрацией реактивным списком кодов.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getNational(codes?: RefOrNormal<string[] | undefined>): ComputedRef<GeoFlagNational[]>`}),` — Возвращает названия стран на национальных языках.`]}),`
`]}),`
`,c.jsxs(t.li,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`getNationalLanguage(codes?: RefOrNormal<string[] | undefined>): ComputedRef<GeoFlagNational[]>`}),` — Возвращает названия языков на национальных языках.`]}),`
`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};