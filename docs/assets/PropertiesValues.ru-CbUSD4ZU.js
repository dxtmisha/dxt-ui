import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesValues - Значения свойств`}),`
`,c.jsx(t.h1,{id:`класс-propertiesvalues`,children:`Класс PropertiesValues`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesValues`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesValues`}),` предоставляет вспомогательные методы для проверки и нормализации значений свойств (токенов). Он отвечает за распознавание форматов данных (цвета, полные значения) и приведение их к единому стандарту перед использованием в генерации стилей.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Распознавание маркеров`}),` — идентифицирует значения, помеченные как «полные» (не требующие дальнейшей обработки).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Валидация цветов`}),` — проверяет строки на соответствие форматам HEX (включая прозрачность).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация типов`}),` — автоматически преобразует числовые значения в строки для консистентности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Очистка данных`}),` — удаляет системные маркеры перед финальным использованием значений.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Класс содержит только статические методы, поэтому создание экземпляра через `,c.jsx(t.code,{children:`new`}),` не требуется.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Обращение к статическим методам
const isFull = PropertiesValues.isFull('=someValue')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`isfull`,children:c.jsx(t.code,{children:`isFull`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, начинается ли строковое значение со специального маркера `,c.jsx(t.code,{children:`=`}),` (равно). Этот маркер сигнализирует системе, что значение является финальным и не требует обработки референсов или других трансформаций.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: PropertyItemPartial['value']`}),` — проверяемое значение свойства.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если значение является полным.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = PropertiesValues.isFull('=100%');
// Результат: true
`})}),`
`,c.jsx(t.h3,{id:`iscolor`,children:c.jsx(t.code,{children:`isColor`})}),`
`,c.jsxs(t.p,{children:[`Проверяет, является ли переданная строка валидным цветом в формате HEX (начинается с символа `,c.jsx(t.code,{children:`#`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: PropertyItemPartial['__c']`}),` — значение для проверки.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если строка похожа на HEX-цвет.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const isHex = PropertiesValues.isColor('#ff0000');
// Результат: true
`})}),`
`,c.jsx(t.h3,{id:`iscolorwithopacity`,children:c.jsx(t.code,{children:`isColorWithOpacity`})}),`
`,c.jsxs(t.p,{children:[`Специализированная проверка для HEX-цветов с альфа-каналом. Ищет соответствие восьмизначному формату HEX (например, `,c.jsx(t.code,{children:`#rrggbbaa`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: PropertyItemPartial['__c']`}),` — значение для проверки.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если это цвет с прозрачностью.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const isTrans = PropertiesValues.isColorWithOpacity('#ff000080');
// Результат: true
`})}),`
`,c.jsx(t.h3,{id:`revalue`,children:c.jsx(t.code,{children:`reValue`})}),`
`,c.jsxs(t.p,{children:[`Нормализует значение для дальнейшего использования. Если значение помечено как «полное», маркер `,c.jsx(t.code,{children:`=`}),` удаляется. Если значение является числом, оно преобразуется в строку.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: PropertyItemPartial['value']`}),` — исходное значение свойства.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`PropertyItemPartial['value']`}),` — нормализованное строковое (или прежнее объектное) значение.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const val1 = PropertiesValues.reValue('=12px'); // '12px'
const val2 = PropertiesValues.reValue(24); // '24'
`})}),`
`,c.jsx(t.h3,{id:`getexpfull`,children:c.jsx(t.code,{children:`getExpFull`})}),`
`,c.jsx(t.p,{children:`Возвращает регулярное выражение, используемое для поиска маркера полного значения.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`RegExp`}),` — регулярное выражение `,c.jsx(t.code,{children:`/^=/`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const regex = PropertiesValues.getExpFull();
`})}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`процесс-нормализации-значений`,children:`Процесс нормализации значений`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка на "полноту"`}),`: Метод `,c.jsx(t.code,{children:`isFull`}),` определяет, нужно ли пропускать этап обработки ссылок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Типизация`}),`: Все числа через `,c.jsx(t.code,{children:`reValue`}),` приводятся к строковому типу, чтобы избежать ошибок при конкатенации в CSS/SCSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Фильтрация`}),`: Маркеры управления (такие как `,c.jsx(t.code,{children:`=`}),`) удаляются из финальной строки, чтобы они не попали в итоговый CSS код.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`проверка-и-очистка-входных-данных`,children:`Проверка и очистка входных данных`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const rawValue = '=rgba(0,0,0,0.5)'

if (PropertiesValues.isFull(rawValue)) {
  const cleanValue = PropertiesValues.reValue(rawValue)
  console.log(cleanValue) // 'rgba(0,0,0,0.5)'
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};