import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesTypes - Типы свойств`}),`
`,c.jsx(t.h1,{id:`класс-propertiestypes`,children:`Класс PropertiesTypes`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesTypes`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesTypes`}),` является системным справочником и анализатором типов свойств в дизайн-системе. Его основная роль — определение категории свойства (переменная, селектор, состояние, медиа-запрос и др.) на основе специальных символов-префиксов или соглашений об именовании ключей.`]}),`
`,c.jsx(t.h2,{id:`список-символов-и-типов`,children:`Список символов и типов`}),`
`,c.jsx(t.p,{children:`Система использует следующие соответствия символов типам:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`$`}),` — `,c.jsx(t.strong,{children:`var`}),` (CSS-переменная)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`::`}),` — `,c.jsx(t.strong,{children:`virtual`}),` (виртуальный элемент)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`:`}),` — `,c.jsx(t.strong,{children:`selector`}),` (SCSS-селектор)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`~`}),` — `,c.jsx(t.strong,{children:`state`}),` (состояние, например, :hover)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`#`}),` — `,c.jsx(t.strong,{children:`subclass`}),` (подкласс)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@@`}),` — `,c.jsx(t.strong,{children:`linkClass`}),` (ссылка на класс)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@`}),` — `,c.jsx(t.strong,{children:`link`}),` (ссылка на токен)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`&&`}),` — `,c.jsx(t.strong,{children:`root`}),` (SCSS @at-root)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`&`}),` — `,c.jsx(t.strong,{children:`scss`}),` (SCSS-селектор)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`--`}),` — `,c.jsx(t.strong,{children:`none`}),` (игнорируемое свойство)`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Класс содержит только статические методы и не требует создания экземпляра через `,c.jsx(t.code,{children:`new`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Использование статических методов
const type = PropertiesTypes.getTypeInName('$primary-color')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`isintype`,children:c.jsx(t.code,{children:`isInType`})}),`
`,c.jsx(t.p,{children:`Проверяет, входит ли текущий тип свойства в список разрешенных типов. Используется для фильтрации свойств при генерации специфических блоков (например, только медиа-запросов).`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: PropertyItem['_type']`}),` — проверяемый тип свойства.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: PropertyType[]`}),` — массив разрешенных типов.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если тип совпадает с одним из списка.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const isMedia = PropertiesTypes.isInType(type, ['media', 'media-max']);
`})}),`
`,c.jsx(t.h3,{id:`istypeinname`,children:c.jsx(t.code,{children:`isTypeInName`})}),`
`,c.jsx(t.p,{children:`Определяет, содержит ли переданная строка названия (ключ) какой-либо из зарезервированных символов типа в начале.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — название ключа свойства.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если найден символ типа.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const hasSymbol = PropertiesTypes.isTypeInName('$myVar');
// Результат: true
`})}),`
`,c.jsx(t.h3,{id:`iscontainertype-propertyitem_type-boolean`,children:c.jsx(t.code,{children:`isContainer(type: PropertyItem['_type']): boolean`})}),`
`,c.jsx(t.p,{children:`Проверяет, относится ли тип свойства к контейнерным типам (container query).`}),`
`,c.jsx(t.h3,{id:`isscssname-string-boolean`,children:c.jsx(t.code,{children:`isScss(name: string): boolean`})}),`
`,c.jsx(t.p,{children:`Проверяет, является ли имя свойства специальной переменной SCSS.`}),`
`,c.jsx(t.h3,{id:`isrootname-string-boolean`,children:c.jsx(t.code,{children:`isRoot(name: string): boolean`})}),`
`,c.jsx(t.p,{children:`Проверяет, относится ли свойство к корневому уровню (:root).`}),`
`,c.jsx(t.h3,{id:`ismedia`,children:c.jsx(t.code,{children:`isMedia`})}),`
`,c.jsxs(t.p,{children:[`Специализированная проверка, определяющая, относится ли тип к медиа-запросам (`,c.jsx(t.code,{children:`media`}),` или `,c.jsx(t.code,{children:`media-max`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`type: PropertyItem['_type']`}),` — тип свойства.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если это медиа-тип.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`if (PropertiesTypes.isMedia(item.type)) { /* ... */ }
`})}),`
`,c.jsx(t.h3,{id:`gettypeinname`,children:c.jsx(t.code,{children:`getTypeInName`})}),`
`,c.jsxs(t.p,{children:[`Основной метод для извлечения типа из названия ключа. Если в начале ключа найден спецсимвол, метод возвращает соответствующий ему тип. Если символ не найден, но в ключе есть разделитель `,c.jsx(t.code,{children:`|`}),`, часть перед разделителем преобразуется в kebab-case и возвращается как тип.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — название ключа свойства.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`PropertyItem['_type']`}),` — найденный идентификатор типа или `,c.jsx(t.code,{children:`null`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const type1 = PropertiesTypes.getTypeInName('$color'); // 'var'
const type2 = PropertiesTypes.getTypeInName('custom|value'); // 'custom'
`})}),`
`,c.jsx(t.h3,{id:`getbysymbol`,children:c.jsx(t.code,{children:`getBySymbol`})}),`
`,c.jsx(t.p,{children:`Возвращает название типа, закрепленное за конкретным символом или строкой.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — символ (например, `,c.jsx(t.code,{children:`$`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`string | undefined`}),` — название типа (например, `,c.jsx(t.code,{children:`var`}),`).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const typeName = PropertiesTypes.getBySymbol('$'); // 'var'
`})}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`механизм-распознавания-через-regexp`,children:`Механизм распознавания через RegExp`}),`
`,c.jsxs(t.p,{children:[`Поиск символов в `,c.jsx(t.code,{children:`PropertiesTypes`}),` реализован через динамическое регулярное выражение, формируемое из ключей словаря `,c.jsx(t.code,{children:`SYMBOLS`}),`. Метод `,c.jsx(t.code,{children:`getExpSymbols`}),` создает выражение, которое:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Ищет зарезервированные символы в начале строки (например, `,c.jsx(t.code,{children:`@`}),`, `,c.jsx(t.code,{children:`&&`}),`, `,c.jsx(t.code,{children:`~`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Ищет пользовательские именованные типы перед вертикальной чертой (например, `,c.jsx(t.code,{children:`media|...`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Группирует результаты для удобного извлечения типа методом `,c.jsx(t.code,{children:`getTypeInName`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`определение-типа-при-парсинге-токенов`,children:`Определение типа при парсинге токенов`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const keys = ['$primary', ':hover', '@link'];

keys.forEach(key => {
  console.log(\`\${key} is type: \${PropertiesTypes.getTypeInName(key)}\`);
});
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};