import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesStandard - Стандартизация свойств`}),`
`,c.jsx(n.h1,{id:`класс-propertiesstandard`,children:`Класс PropertiesStandard`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesStandard`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesStandard`}),` является центральным механизмом нормализации данных в дизайн-системе. Его основная задача — преобразовывать «сырые» входные данные токенов (которые могут быть представлены строками, числами или упрощенными объектами) в строго типизированную структуру `,c.jsx(n.code,{children:`PropertyItem`}),`, с которой могут работать остальные инструменты системы.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация данных`}),` — гарантирует, что каждое свойство имеет стандартизированный набор полей (`,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`type`}),`, `,c.jsx(n.code,{children:`index`}),` и др.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивная обработка`}),` — автоматически стандартизирует вложенные структуры объектов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое определение типов`}),` — пытается определить тип свойства на основе его имени (через `,c.jsx(n.code,{children:`PropertiesTypes`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеллектуальный парсинг`}),` — различает обычные значения и специальные мета-свойства (начинающиеся с `,c.jsx(n.code,{children:`__`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Слияние данных`}),` — корректно объединяет новые данные с существующими, сохраняя целостность структуры.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Класс предоставляет статические методы, поэтому его не нужно инициализировать через `,c.jsx(n.code,{children:`new`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Вызов статического метода
const standardized = PropertiesStandard.to(rawInput)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`to`,children:c.jsx(n.code,{children:`to`})}),`
`,c.jsxs(n.p,{children:[`Статический метод, принимающий сырые данные или список свойств и возвращающий полностью нормализованный `,c.jsx(n.code,{children:`PropertyList`}),`. Метод выполняет обход всех элементов, определяет их ключи, типы и значения, а также рекурсивно обрабатывает вложенные объекты.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties: PropertyListOrData`}),` — входные данные свойств в любом поддерживаемом формате.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`PropertyList`}),` — объект, в котором каждый элемент приведен к стандарту `,c.jsx(n.code,{children:`PropertyItem`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = PropertiesStandard.to({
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
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`алгоритм-стандартизации-getitem`,children:`Алгоритм стандартизации (getItem)`}),`
`,c.jsx(n.p,{children:`При обработке каждого элемента выполняются следующие шаги:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Преобразование в объект`}),`: Метод `,c.jsx(n.code,{children:`toItem`}),` проверяет тип входного значения. Если это строка или массив, они оборачиваются в объект `,c.jsx(n.code,{children:`{ value: ... }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Разделение мета-данных`}),`: Метод `,c.jsx(n.code,{children:`getValueAndSpecial`}),` отделяет полезное значение (`,c.jsx(n.code,{children:`value`}),`) от специальных ключей управления (например, `,c.jsx(n.code,{children:`__custom`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Определение типа`}),`: Если тип не указан явно, метод `,c.jsx(n.code,{children:`addType`}),` пытается вычислить его по имени ключа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка на финальность`}),`: Метод `,c.jsx(n.code,{children:`addFull`}),` добавляет метки `,c.jsx(n.code,{children:`fullName`}),` или `,c.jsx(n.code,{children:`fullValue`}),`, если данные не требуют дальнейшей обработки (например, для уже разрешенных ссылок).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Преобразование значений`}),`: Через `,c.jsx(n.code,{children:`addValue`}),` все числовые значения переводятся в строки с добавлением единиц измерения там, где это необходимо.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Регистрация индекса`}),`: Каждому элементу присваивается очищенный `,c.jsx(n.code,{children:`index`}),` для быстрой обратной связи.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`стандартизация-сложной-структуры`,children:`Стандартизация сложной структуры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const data = {
  header: {
    height: 60,
    background: '{color.white}'
  }
}

const standardData = PropertiesStandard.to(data)
// Теперь все поля в standardData.header.value имеют правильную структуру PropertyItem
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};