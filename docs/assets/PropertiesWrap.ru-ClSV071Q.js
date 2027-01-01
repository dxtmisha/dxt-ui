import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesWrap - Оптимизация структуры`}),`
`,c.jsx(t.h1,{id:`класс-propertieswrap`,children:`Класс PropertiesWrap`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesWrap`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesWrap`}),` предназначен для автоматической оптимизации структуры токенов в дизайн-системе. Его основная задача — находить повторяющиеся значения свойств на одном уровне вложенности и выносить их на родительский уровень. Это позволяет существенно сократить объем JSON/JS конфигов и упростить их поддержку.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Устранение дубликатов`}),` — автоматически выносит общие свойства группы компонентов выше по иерархии.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рекурсивная оптимизация`}),` — обрабатывает дерево свойств на любую глубину.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Умное слияние`}),` — находит свойства с максимальным количеством повторений для наиболее эффективного сжатия структуры.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Прозрачность`}),` — использует системный ключ `,c.jsx(t.code,{children:`wrap`}),` для идентификации блоков, требующих оптимизации.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Класс предоставляет статические методы и не требует создания экземпляра через `,c.jsx(t.code,{children:`new`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Оптимизация структуры свойств (мутирует исходный объект)
PropertiesWrap.to(myProperties)
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`to`,children:c.jsx(t.code,{children:`to`})}),`
`,c.jsxs(t.p,{children:[`Статический метод, который запускает процесс оптимизации. Он обходит дерево свойств и, если встречает блок с флагом `,c.jsx(t.code,{children:`_wrap`}),`, анализирует его содержимое. Если внутри блока обнаружены идентичные свойства у дочерних элементов, они будут вынесены на уровень текущего блока, а дубликаты у дочерних элементов — удалены.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties: PropertyList`}),` — объект со списком свойств, который необходимо оптимизировать.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const tokens = {
  button: {
    _wrap: true,
    value: {
      primary: { value: { padding: '10px', color: 'red' } },
      secondary: { value: { padding: '10px', color: 'blue' } }
    }
  }
};

PropertiesWrap.to(tokens);

/* Результат оптимизации:
{
  button: {
    padding: '10px', // Вынесено на уровень выше
    value: {
      primary: { value: { color: 'red' } },
      secondary: { value: { color: 'blue' } }
    }
  }
}
*/
`})}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`алгоритм-оптимизации-how-it-works`,children:`Алгоритм оптимизации (How it works)`}),`
`,c.jsx(t.p,{children:`Процесс сжатия структуры проходит через следующие этапы:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поиск флага`}),`: Система ищет в объекте свойство `,c.jsx(t.code,{children:`_wrap`}),` (определено в `,c.jsx(t.code,{children:`PropertyKey.wrap`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сбор статистики (getSelectors)`}),`: Если флаг найден, класс собирает информацию о всех свойствах дочерних элементов (названия и их значения).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Анализ повторов (getMaxRepeat)`}),`: Определяется свойство, которое чаще всего встречается с одним и тем же значением.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Перенос данных`}),`: Найденное общее свойство добавляется в текущий (родительский) блок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Очистка (removeProperties)`}),`: Данное свойство удаляется из всех дочерних элементов, где оно имело идентичное значение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Завершение`}),`: Флаг `,c.jsx(t.code,{children:`_wrap`}),` удаляется из объекта.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`сжатие-конфигурации-темы`,children:`Сжатие конфигурации темы`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const designData = {
  typography: {
    _wrap: true,
    value: {
      h1: { value: { 'font-family': 'Inter', 'font-size': '32px' } },
      h2: { value: { 'font-family': 'Inter', 'font-size': '24px' } },
      p: { value: { 'font-family': 'Inter', 'font-size': '16px' } }
    }
  }
}

PropertiesWrap.to(designData)
// Результат: 'font-family': 'Inter' будет вынесен в корень объекта typography
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};