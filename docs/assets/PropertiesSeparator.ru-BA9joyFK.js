import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesSeparator - Разделение свойств`}),`
`,c.jsx(n.h1,{id:`класс-propertiesseparator`,children:`Класс PropertiesSeparator`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesSeparator`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesSeparator`}),` предназначен для автоматического преобразования плоской структуры токенов с составными именами (использующими разделители) в иерархическую структуру вложенных объектов. Это позволяет организовывать свойства логически, например, превращая `,c.jsx(n.code,{children:`button.primary.background`}),` в `,c.jsx(n.code,{children:`{ button: { primary: { background: ... } } }`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическая вложенность`}),` — преобразует плоские ключи с разделителями (по умолчанию `,c.jsx(n.code,{children:`.`}),`) во вложенные объекты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивная обработка`}),` — поддерживает неограниченную глубину вложенности (с возможностью ограничения через конфигурацию).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Умное слияние`}),` — корректно объединяет новые под-свойства с уже существующими объектами, используя рекурсивное замещение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Очистка имен`}),` — автоматически удаляет технические префиксы и суффиксы (например, базовые имена разделителей) перед обработкой.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Класс предоставляет статические методы, поэтому его не нужно инициализировать через `,c.jsx(n.code,{children:`new`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Использование статических методов
const results = PropertiesSeparator.to(rawProperties)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`is`,children:c.jsx(n.code,{children:`is`})}),`
`,c.jsxs(n.p,{children:[`Статический метод для быстрой проверки, содержит ли предоставленный список свойств ключи, требующие разделения. Он сканирует верхний уровень (и вложенные уровни до предела `,c.jsx(n.code,{children:`limit`}),`) на наличие символов-разделителей в именах.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties: PropertyList`}),` — список свойств для анализа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`limit: number`}),` — максимальная глубина проверки (по умолчанию берется из `,c.jsx(n.code,{children:`PropertiesConfig`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если хотя бы один ключ содержит разделитель.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const needsSplitting = PropertiesSeparator.is(myProperties);
// Результат: true, если есть ключи типа "color.blue.50"
`})}),`
`,c.jsx(n.h3,{id:`to`,children:c.jsx(n.code,{children:`to`})}),`
`,c.jsx(n.p,{children:`Статический метод, который выполняет фактическую трансформацию плоского списка свойств во вложенную структуру. Метод рекурсивно обходит все элементы и, если находит ключ с разделителем, «оборачивает» свойство в цепочку вложенных объектов согласно сегментам имени.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties: PropertyList`}),` — список свойств для трансформации.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`PropertyList`}),` — новый список свойств с иерархической структурой.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nestedProperties = PropertiesSeparator.to({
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
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`механизм-разделения-имен`,children:`Механизм разделения имен`}),`
`,c.jsxs(n.p,{children:[`Процесс трансформации в `,c.jsx(n.code,{children:`PropertiesSeparator`}),` проходит следующие этапы:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обнаружение разделителя`}),`: Метод `,c.jsx(n.code,{children:`to`}),` проверяет имя каждого свойства через `,c.jsx(n.code,{children:`PropertiesKeys.isSeparator`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сегментация`}),`: Если разделитель найден, имя разбивается на части (например, `,c.jsx(n.code,{children:`a.b.c`}),` -> `,c.jsx(n.code,{children:`['a', 'b', 'c']`}),`). Перед этим удаляются лишние технические символы через `,c.jsx(n.code,{children:`removeBasicName`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обертывание (Wrapping)`}),`: Метод `,c.jsx(n.code,{children:`wrap`}),` рекурсивно создает вложенные объекты `,c.jsx(n.code,{children:`value`}),`, помещая оригинальный элемент свойства в самый глубокий уровень. При этом промежуточным объектам добавляется флаг `,c.jsx(n.code,{children:`__wrap: true`}),`, указывающий на их служебный характер.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивное слияние`}),`: Полученная «ветка» объединяется с основным объектом `,c.jsx(n.code,{children:`data`}),` через `,c.jsx(n.code,{children:`replaceRecursive`}),`, что позволяет нескольким свойствам с одной базой (например, `,c.jsx(n.code,{children:`blue.50`}),` и `,c.jsx(n.code,{children:`blue.100`}),`) корректно собраться в одном объекте `,c.jsx(n.code,{children:`blue`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`группировка-цветов-палитры`,children:`Группировка цветов палитры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const flatPalette = {
  'blue.50': { value: '#eef' },
  'blue.100': { value: '#ccf' }
}

const tree = PropertiesSeparator.to(flatPalette)
// Свойства теперь сгруппированы в объекте tree.blue.value
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};