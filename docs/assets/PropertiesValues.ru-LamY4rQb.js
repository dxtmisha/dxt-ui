import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesValues - Значения свойств`}),`
`,c.jsx(n.h1,{id:`класс-propertiesvalues`,children:`Класс PropertiesValues`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesValues`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesValues`}),` предоставляет вспомогательные методы для проверки и нормализации значений свойств (токенов). Он отвечает за распознавание форматов данных (цвета, полные значения) и приведение их к единому стандарту перед использованием в генерации стилей.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Распознавание маркеров`}),` — идентифицирует значения, помеченные как «полные» (не требующие дальнейшей обработки).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Валидация цветов`}),` — проверяет строки на соответствие форматам HEX (включая прозрачность).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация типов`}),` — автоматически преобразует числовые значения в строки для консистентности.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Очистка данных`}),` — удаляет системные маркеры перед финальным использованием значений.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Класс содержит только статические методы, поэтому создание экземпляра через `,c.jsx(n.code,{children:`new`}),` не требуется.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Обращение к статическим методам
const isFull = PropertiesValues.isFull('=someValue')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`isfull`,children:c.jsx(n.code,{children:`isFull`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, начинается ли строковое значение со специального маркера `,c.jsx(n.code,{children:`=`}),` (равно). Этот маркер сигнализирует системе, что значение является финальным и не требует обработки референсов или других трансформаций.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: PropertyItemPartial['value']`}),` — проверяемое значение свойства.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если значение является полным.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = PropertiesValues.isFull('=100%');
// Результат: true
`})}),`
`,c.jsx(n.h3,{id:`iscolor`,children:c.jsx(n.code,{children:`isColor`})}),`
`,c.jsxs(n.p,{children:[`Проверяет, является ли переданная строка валидным цветом в формате HEX (начинается с символа `,c.jsx(n.code,{children:`#`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: PropertyItemPartial['__c']`}),` — значение для проверки.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если строка похожа на HEX-цвет.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const isHex = PropertiesValues.isColor('#ff0000');
// Результат: true
`})}),`
`,c.jsx(n.h3,{id:`iscolorwithopacity`,children:c.jsx(n.code,{children:`isColorWithOpacity`})}),`
`,c.jsxs(n.p,{children:[`Специализированная проверка для HEX-цветов с альфа-каналом. Ищет соответствие восьмизначному формату HEX (например, `,c.jsx(n.code,{children:`#rrggbbaa`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: PropertyItemPartial['__c']`}),` — значение для проверки.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если это цвет с прозрачностью.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const isTrans = PropertiesValues.isColorWithOpacity('#ff000080');
// Результат: true
`})}),`
`,c.jsx(n.h3,{id:`revalue`,children:c.jsx(n.code,{children:`reValue`})}),`
`,c.jsxs(n.p,{children:[`Нормализует значение для дальнейшего использования. Если значение помечено как «полное», маркер `,c.jsx(n.code,{children:`=`}),` удаляется. Если значение является числом, оно преобразуется в строку.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: PropertyItemPartial['value']`}),` — исходное значение свойства.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`PropertyItemPartial['value']`}),` — нормализованное строковое (или прежнее объектное) значение.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const val1 = PropertiesValues.reValue('=12px'); // '12px'
const val2 = PropertiesValues.reValue(24); // '24'
`})}),`
`,c.jsx(n.h3,{id:`getexpfull`,children:c.jsx(n.code,{children:`getExpFull`})}),`
`,c.jsx(n.p,{children:`Возвращает регулярное выражение, используемое для поиска маркера полного значения.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`RegExp`}),` — регулярное выражение `,c.jsx(n.code,{children:`/^=/`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const regex = PropertiesValues.getExpFull();
`})}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`процесс-нормализации-значений`,children:`Процесс нормализации значений`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка на "полноту"`}),`: Метод `,c.jsx(n.code,{children:`isFull`}),` определяет, нужно ли пропускать этап обработки ссылок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Типизация`}),`: Все числа через `,c.jsx(n.code,{children:`reValue`}),` приводятся к строковому типу, чтобы избежать ошибок при конкатенации в CSS/SCSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Фильтрация`}),`: Маркеры управления (такие как `,c.jsx(n.code,{children:`=`}),`) удаляются из финальной строки, чтобы они не попали в итоговый CSS код.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`проверка-и-очистка-входных-данных`,children:`Проверка и очистка входных данных`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const rawValue = '=rgba(0,0,0,0.5)'

if (PropertiesValues.isFull(rawValue)) {
  const cleanValue = PropertiesValues.reValue(rawValue)
  console.log(cleanValue) // 'rgba(0,0,0,0.5)'
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};