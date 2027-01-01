import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesSeparator - Разделение свойств`}),`
`,c.jsx(t.h1,{id:`класс-propertiesseparator`,children:`Класс PropertiesSeparator`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesSeparator`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesSeparator`}),` предназначен для автоматического преобразования плоской структуры токенов с составными именами (использующими разделители) в иерархическую структуру вложенных объектов. Это позволяет организовывать свойства логически, например, превращая `,c.jsx(t.code,{children:`button.primary.background`}),` в `,c.jsx(t.code,{children:`{ button: { primary: { background: ... } } }`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическая вложенность`}),` — преобразует плоские ключи с разделителями (по умолчанию `,c.jsx(t.code,{children:`.`}),`) во вложенные объекты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рекурсивная обработка`}),` — поддерживает неограниченную глубину вложенности (с возможностью ограничения через конфигурацию).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Умное слияние`}),` — корректно объединяет новые под-свойства с уже существующими объектами, используя рекурсивное замещение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Очистка имен`}),` — автоматически удаляет технические префиксы и суффиксы (например, базовые имена разделителей) перед обработкой.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Класс предоставляет статические методы, поэтому его не нужно инициализировать через `,c.jsx(t.code,{children:`new`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Использование статических методов
const results = PropertiesSeparator.to(rawProperties)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`is`,children:c.jsx(t.code,{children:`is`})}),`
`,c.jsxs(t.p,{children:[`Статический метод для быстрой проверки, содержит ли предоставленный список свойств ключи, требующие разделения. Он сканирует верхний уровень (и вложенные уровни до предела `,c.jsx(t.code,{children:`limit`}),`) на наличие символов-разделителей в именах.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties: PropertyList`}),` — список свойств для анализа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`limit: number`}),` — максимальная глубина проверки (по умолчанию берется из `,c.jsx(t.code,{children:`PropertiesConfig`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если хотя бы один ключ содержит разделитель.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const needsSplitting = PropertiesSeparator.is(myProperties);
// Результат: true, если есть ключи типа "color.blue.50"
`})}),`
`,c.jsx(t.h3,{id:`to`,children:c.jsx(t.code,{children:`to`})}),`
`,c.jsx(t.p,{children:`Статический метод, который выполняет фактическую трансформацию плоского списка свойств во вложенную структуру. Метод рекурсивно обходит все элементы и, если находит ключ с разделителем, «оборачивает» свойство в цепочку вложенных объектов согласно сегментам имени.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties: PropertyList`}),` — список свойств для трансформации.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`PropertyList`}),` — новый список свойств с иерархической структурой.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const nestedProperties = PropertiesSeparator.to({
  'palette.blue.50': { value: '#e3f2fd' }
});
/* Результат:
{
  palette: {
    value: {
      blue: {
        value: {
          '50': { value: '#e3f2fd', __wrap: true }
        }
      }
    }
  }
}
*/
`})}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`механизм-разделения-имен`,children:`Механизм разделения имен`}),`
`,c.jsxs(t.p,{children:[`Процесс трансформации в `,c.jsx(t.code,{children:`PropertiesSeparator`}),` проходит следующие этапы:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обнаружение разделителя`}),`: Метод `,c.jsx(t.code,{children:`to`}),` проверяет имя каждого свойства через `,c.jsx(t.code,{children:`PropertiesKeys.isSeparator`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сегментация`}),`: Если разделитель найден, имя разбивается на части (например, `,c.jsx(t.code,{children:`a.b.c`}),` -> `,c.jsx(t.code,{children:`['a', 'b', 'c']`}),`). Перед этим удаляются лишние технические символы через `,c.jsx(t.code,{children:`removeBasicName`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обертывание (Wrapping)`}),`: Метод `,c.jsx(t.code,{children:`wrap`}),` рекурсивно создает вложенные объекты `,c.jsx(t.code,{children:`value`}),`, помещая оригинальный элемент свойства в самый глубокий уровень. При этом промежуточным объектам добавляется флаг `,c.jsx(t.code,{children:`__wrap: true`}),`, указывающий на их служебный характер.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рекурсивное слияние`}),`: Полученная «ветка» объединяется с основным объектом `,c.jsx(t.code,{children:`data`}),` через `,c.jsx(t.code,{children:`replaceRecursive`}),`, что позволяет нескольким свойствам с одной базой (например, `,c.jsx(t.code,{children:`blue.50`}),` и `,c.jsx(t.code,{children:`blue.100`}),`) корректно собраться в одном объекте `,c.jsx(t.code,{children:`blue`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`группировка-цветов-палитры`,children:`Группировка цветов палитры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const flatPalette = {
  'blue.50': { value: '#eef' },
  'blue.100': { value: '#ccf' }
}

const tree = PropertiesSeparator.to(flatPalette)
// Свойства теперь сгруппированы в объекте tree.blue.value
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};