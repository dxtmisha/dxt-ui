import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesTypes - Типы свойств`}),`
`,c.jsx(n.h1,{id:`класс-propertiestypes`,children:`Класс PropertiesTypes`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesTypes`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesTypes`}),` является системным справочником и анализатором типов свойств в дизайн-системе. Его основная роль — определение категории свойства (переменная, селектор, состояние, медиа-запрос и др.) на основе специальных символов-префиксов или соглашений об именовании ключей.`]}),`
`,c.jsx(n.h2,{id:`список-символов-и-типов`,children:`Список символов и типов`}),`
`,c.jsx(n.p,{children:`Система использует следующие соответствия символов типам:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`$`}),` — `,c.jsx(n.strong,{children:`var`}),` (CSS-переменная)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`::`}),` — `,c.jsx(n.strong,{children:`virtual`}),` (виртуальный элемент)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`:`}),` — `,c.jsx(n.strong,{children:`selector`}),` (SCSS-селектор)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`~`}),` — `,c.jsx(n.strong,{children:`state`}),` (состояние, например, :hover)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`#`}),` — `,c.jsx(n.strong,{children:`subclass`}),` (подкласс)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@@`}),` — `,c.jsx(n.strong,{children:`linkClass`}),` (ссылка на класс)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@`}),` — `,c.jsx(n.strong,{children:`link`}),` (ссылка на токен)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`&&`}),` — `,c.jsx(n.strong,{children:`root`}),` (SCSS @at-root)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`&`}),` — `,c.jsx(n.strong,{children:`scss`}),` (SCSS-селектор)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`--`}),` — `,c.jsx(n.strong,{children:`none`}),` (игнорируемое свойство)`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Класс содержит только статические методы и не требует создания экземпляра через `,c.jsx(n.code,{children:`new`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Использование статических методов
const type = PropertiesTypes.getTypeInName('$primary-color')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`isintype`,children:c.jsx(n.code,{children:`isInType`})}),`
`,c.jsx(n.p,{children:`Проверяет, входит ли текущий тип свойства в список разрешенных типов. Используется для фильтрации свойств при генерации специфических блоков (например, только медиа-запросов).`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: PropertyItem['_type']`}),` — проверяемый тип свойства.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: PropertyType[]`}),` — массив разрешенных типов.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если тип совпадает с одним из списка.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const isMedia = PropertiesTypes.isInType(type, ['media', 'media-max']);
`})}),`
`,c.jsx(n.h3,{id:`istypeinname`,children:c.jsx(n.code,{children:`isTypeInName`})}),`
`,c.jsx(n.p,{children:`Определяет, содержит ли переданная строка названия (ключ) какой-либо из зарезервированных символов типа в начале.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — название ключа свойства.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если найден символ типа.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const hasSymbol = PropertiesTypes.isTypeInName('$myVar');
// Результат: true
`})}),`
`,c.jsx(n.h3,{id:`iscontainertype-propertyitem_type-boolean`,children:c.jsx(n.code,{children:`isContainer(type: PropertyItem['_type']): boolean`})}),`
`,c.jsx(n.p,{children:`Проверяет, относится ли тип свойства к контейнерным типам (container query).`}),`
`,c.jsx(n.h3,{id:`isscssname-string-boolean`,children:c.jsx(n.code,{children:`isScss(name: string): boolean`})}),`
`,c.jsx(n.p,{children:`Проверяет, является ли имя свойства специальной переменной SCSS.`}),`
`,c.jsx(n.h3,{id:`isrootname-string-boolean`,children:c.jsx(n.code,{children:`isRoot(name: string): boolean`})}),`
`,c.jsx(n.p,{children:`Проверяет, относится ли свойство к корневому уровню (:root).`}),`
`,c.jsx(n.h3,{id:`ismedia`,children:c.jsx(n.code,{children:`isMedia`})}),`
`,c.jsxs(n.p,{children:[`Специализированная проверка, определяющая, относится ли тип к медиа-запросам (`,c.jsx(n.code,{children:`media`}),` или `,c.jsx(n.code,{children:`media-max`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: PropertyItem['_type']`}),` — тип свойства.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если это медиа-тип.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`if (PropertiesTypes.isMedia(item.type)) { /* ... */ }
`})}),`
`,c.jsx(n.h3,{id:`gettypeinname`,children:c.jsx(n.code,{children:`getTypeInName`})}),`
`,c.jsxs(n.p,{children:[`Основной метод для извлечения типа из названия ключа. Если в начале ключа найден спецсимвол, метод возвращает соответствующий ему тип. Если символ не найден, но в ключе есть разделитель `,c.jsx(n.code,{children:`|`}),`, часть перед разделителем преобразуется в kebab-case и возвращается как тип.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — название ключа свойства.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`PropertyItem['_type']`}),` — найденный идентификатор типа или `,c.jsx(n.code,{children:`null`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const type1 = PropertiesTypes.getTypeInName('$color'); // 'var'
const type2 = PropertiesTypes.getTypeInName('custom|value'); // 'custom'
`})}),`
`,c.jsx(n.h3,{id:`getbysymbol`,children:c.jsx(n.code,{children:`getBySymbol`})}),`
`,c.jsx(n.p,{children:`Возвращает название типа, закрепленное за конкретным символом или строкой.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — символ (например, `,c.jsx(n.code,{children:`$`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — название типа (например, `,c.jsx(n.code,{children:`var`}),`).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const typeName = PropertiesTypes.getBySymbol('$'); // 'var'
`})}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`механизм-распознавания-через-regexp`,children:`Механизм распознавания через RegExp`}),`
`,c.jsxs(n.p,{children:[`Поиск символов в `,c.jsx(n.code,{children:`PropertiesTypes`}),` реализован через динамическое регулярное выражение, формируемое из ключей словаря `,c.jsx(n.code,{children:`SYMBOLS`}),`. Метод `,c.jsx(n.code,{children:`getExpSymbols`}),` создает выражение, которое:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Ищет зарезервированные символы в начале строки (например, `,c.jsx(n.code,{children:`@`}),`, `,c.jsx(n.code,{children:`&&`}),`, `,c.jsx(n.code,{children:`~`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Ищет пользовательские именованные типы перед вертикальной чертой (например, `,c.jsx(n.code,{children:`media|...`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Группирует результаты для удобного извлечения типа методом `,c.jsx(n.code,{children:`getTypeInName`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`определение-типа-при-парсинге-токенов`,children:`Определение типа при парсинге токенов`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const keys = ['$primary', ':hover', '@link'];

keys.forEach(key => {
  console.log(\`\${key} is type: \${PropertiesTypes.getTypeInName(key)}\`);
});
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};