import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/Classes/GeoFlagRef - Реактивное управление флагами стран`}),`
`,c.jsx(n.h1,{id:`класс-geoflagref`,children:`Класс GeoFlagRef`}),`
`,c.jsxs(n.p,{children:[`Реактивная обёртка над `,c.jsx(n.code,{children:`GeoFlag`}),` для данных стран, языков и идентификаторов иконок флагов. Базовый экземпляр следует переданной ссылке на код либо текущему местоположению `,c.jsx(n.code,{children:`GeoRef`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Реактивный код`}),` — сохранённые вычисляемые результаты следуют изменениям кода.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Явный поиск`}),` — код метода имеет приоритет над кодом поиска конструктора.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Каталоги`}),` — доступны отфильтрованные списки и названия на национальных языках.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( code?: RefOrNormal<string | undefined> )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Код локали, страны или языка; ссылка поддерживается согласно сигнатуре.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`поведение-и-жизненный-цикл`,children:`Поведение и жизненный цикл`}),`
`,c.jsxs(n.p,{children:[`Метод `,c.jsx(n.code,{children:`getCode()`}),` возвращает обычную строку на момент вызова. Остальные геттеры возвращают вычисляемые ссылки. `,c.jsx(n.code,{children:`getFlag()`}),` возвращает идентификатор иконки, например `,c.jsx(n.code,{children:`f-vn`}),`, а не URL изображения. Отсутствие массива кодов запрашивает базовый каталог; пустой массив даёт пустой список. Порядок каталога и обработка неизвестных кодов определяются `,c.jsx(n.code,{children:`GeoFlag`}),`.`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { GeoFlagRef } from '@dxtmisha/functional'
import { ref } from 'vue'

const code = /*#__PURE__*/ ref('vi-VN')
const flags = /*#__PURE__*/ new GeoFlagRef(code)
const icon = /*#__PURE__*/ flags.getFlag()
const countries = /*#__PURE__*/ flags.getList(ref(['VN', 'US']))
code.value = 'en-US'
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`текущий-код`,children:`Текущий код`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string`}),` — Возвращает текущий базовый код строкой.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`поиск-одной-записи`,children:`Поиск одной записи`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`get(code?: RefOrNormal<string | undefined>): ComputedRef<GeoFlagItem | undefined>`})}),`
`,c.jsx(n.p,{children:`Возвращает данные страны по явному либо текущему базовому коду.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Код локали, страны или языка; ссылка поддерживается согласно сигнатуре.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComputedRef<GeoFlagItem | undefined>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ flags.get(code)
`})}),`
`,c.jsx(n.h4,{id:`getflag`,children:c.jsx(n.code,{children:`getFlag`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getFlag(code?: RefOrNormal<string | undefined>): ComputedRef<string | undefined>`})}),`
`,c.jsx(n.p,{children:`Возвращает идентификатор флага по явному либо текущему базовому коду.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Код локали, страны или языка; ссылка поддерживается согласно сигнатуре.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComputedRef<string | undefined>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ flags.getFlag(code)
`})}),`
`,c.jsx(n.h4,{id:`getlanguage`,children:c.jsx(n.code,{children:`getLanguage`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getLanguage(code?: RefOrNormal<string | undefined>): ComputedRef<GeoFlagItem | undefined>`})}),`
`,c.jsx(n.p,{children:`Возвращает данные языка по явному либо текущему базовому коду.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code?: RefOrNormal<string | undefined>`}),` — Код локали, страны или языка; ссылка поддерживается согласно сигнатуре.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`ComputedRef<GeoFlagItem | undefined>`}),` — Вычисляемый результат; читайте через .value.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ flags.getLanguage(code)
`})}),`
`,c.jsx(n.h3,{id:`каталоги`,children:`Каталоги`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getList(codes?: RefOrNormal<string[] | undefined>): ComputedRef<GeoFlagItem[]>`}),` — Возвращает флаги стран с необязательной фильтрацией реактивным списком кодов.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getListLanguage(codes?: RefOrNormal<string[] | undefined>): ComputedRef<GeoFlagItem[]>`}),` — Возвращает флаги языков с необязательной фильтрацией реактивным списком кодов.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getNational(codes?: RefOrNormal<string[] | undefined>): ComputedRef<GeoFlagNational[]>`}),` — Возвращает названия стран на национальных языках.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getNationalLanguage(codes?: RefOrNormal<string[] | undefined>): ComputedRef<GeoFlagNational[]>`}),` — Возвращает названия языков на национальных языках.`]}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};