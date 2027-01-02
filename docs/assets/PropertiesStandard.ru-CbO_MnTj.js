import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesStandard - Стандартизация свойств`}),`
`,c.jsx(t.h1,{id:`класс-propertiesstandard`,children:`Класс PropertiesStandard`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesStandard`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesStandard`}),` является центральным механизмом нормализации данных в дизайн-системе. Его основная задача — преобразовывать «сырые» входные данные токенов (которые могут быть представлены строками, числами или упрощенными объектами) в строго типизированную структуру `,c.jsx(t.code,{children:`PropertyItem`}),`, с которой могут работать остальные инструменты системы.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация данных`}),` — гарантирует, что каждое свойство имеет стандартизированный набор полей (`,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`type`}),`, `,c.jsx(t.code,{children:`index`}),` и др.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рекурсивная обработка`}),` — автоматически стандартизирует вложенные структуры объектов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое определение типов`}),` — пытается определить тип свойства на основе его имени (через `,c.jsx(t.code,{children:`PropertiesTypes`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеллектуальный парсинг`}),` — различает обычные значения и специальные мета-свойства (начинающиеся с `,c.jsx(t.code,{children:`__`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Слияние данных`}),` — корректно объединяет новые данные с существующими, сохраняя целостность структуры.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Класс предоставляет статические методы, поэтому его не нужно инициализировать через `,c.jsx(t.code,{children:`new`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Вызов статического метода
const standardized = PropertiesStandard.to(rawInput)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`to`,children:c.jsx(t.code,{children:`to`})}),`
`,c.jsxs(t.p,{children:[`Статический метод, принимающий сырые данные или список свойств и возвращающий полностью нормализованный `,c.jsx(t.code,{children:`PropertyList`}),`. Метод выполняет обход всех элементов, определяет их ключи, типы и значения, а также рекурсивно обрабатывает вложенные объекты.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties: PropertyListOrData`}),` — входные данные свойств в любом поддерживаемом формате.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`PropertyList`}),` — объект, в котором каждый элемент приведен к стандарту `,c.jsx(t.code,{children:`PropertyItem`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const result = PropertiesStandard.to({
  'primary-color': '#007bff',
  'padding': { value: 16, type: 'size' }
});

/* Результат:
{
  'primary-color': { 
    value: '#007bff', 
    type: 'color', 
    index: 'primary-color' 
  },
  'padding': { 
    value: '16px', 
    type: 'size', 
    index: 'padding' 
  }
}
*/
`})}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`алгоритм-стандартизации-getitem`,children:`Алгоритм стандартизации (getItem)`}),`
`,c.jsx(t.p,{children:`При обработке каждого элемента выполняются следующие шаги:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Преобразование в объект`}),`: Метод `,c.jsx(t.code,{children:`toItem`}),` проверяет тип входного значения. Если это строка или массив, они оборачиваются в объект `,c.jsx(t.code,{children:`{ value: ... }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разделение мета-данных`}),`: Метод `,c.jsx(t.code,{children:`getValueAndSpecial`}),` отделяет полезное значение (`,c.jsx(t.code,{children:`value`}),`) от специальных ключей управления (например, `,c.jsx(t.code,{children:`__custom`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Определение типа`}),`: Если тип не указан явно, метод `,c.jsx(t.code,{children:`addType`}),` пытается вычислить его по имени ключа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка на финальность`}),`: Метод `,c.jsx(t.code,{children:`addFull`}),` добавляет метки `,c.jsx(t.code,{children:`fullName`}),` или `,c.jsx(t.code,{children:`fullValue`}),`, если данные не требуют дальнейшей обработки (например, для уже разрешенных ссылок).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Преобразование значений`}),`: Через `,c.jsx(t.code,{children:`addValue`}),` все числовые значения переводятся в строки с добавлением единиц измерения там, где это необходимо.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Регистрация индекса`}),`: Каждому элементу присваивается очищенный `,c.jsx(t.code,{children:`index`}),` для быстрой обратной связи.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`стандартизация-сложной-структуры`,children:`Стандартизация сложной структуры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const data = {
  header: {
    height: 60,
    background: '{color.white}'
  }
}

const standardData = PropertiesStandard.to(data)
// Теперь все поля в standardData.header.value имеют правильную структуру PropertyItem
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};