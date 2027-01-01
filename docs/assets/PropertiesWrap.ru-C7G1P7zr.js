import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesWrap - Оптимизация структуры`}),`
`,c.jsx(n.h1,{id:`класс-propertieswrap`,children:`Класс PropertiesWrap`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesWrap`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesWrap`}),` предназначен для автоматической оптимизации структуры токенов в дизайн-системе. Его основная задача — находить повторяющиеся значения свойств на одном уровне вложенности и выносить их на родительский уровень. Это позволяет существенно сократить объем JSON/JS конфигов и упростить их поддержку.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Устранение дубликатов`}),` — автоматически выносит общие свойства группы компонентов выше по иерархии.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивная оптимизация`}),` — обрабатывает дерево свойств на любую глубину.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Умное слияние`}),` — находит свойства с максимальным количеством повторений для наиболее эффективного сжатия структуры.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Прозрачность`}),` — использует системный ключ `,c.jsx(n.code,{children:`wrap`}),` для идентификации блоков, требующих оптимизации.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Класс предоставляет статические методы и не требует создания экземпляра через `,c.jsx(n.code,{children:`new`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Оптимизация структуры свойств (мутирует исходный объект)
PropertiesWrap.to(myProperties)
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`to`,children:c.jsx(n.code,{children:`to`})}),`
`,c.jsxs(n.p,{children:[`Статический метод, который запускает процесс оптимизации. Он обходит дерево свойств и, если встречает блок с флагом `,c.jsx(n.code,{children:`_wrap`}),`, анализирует его содержимое. Если внутри блока обнаружены идентичные свойства у дочерних элементов, они будут вынесены на уровень текущего блока, а дубликаты у дочерних элементов — удалены.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties: PropertyList`}),` — объект со списком свойств, который необходимо оптимизировать.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const tokens = {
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
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`алгоритм-оптимизации-how-it-works`,children:`Алгоритм оптимизации (How it works)`}),`
`,c.jsx(n.p,{children:`Процесс сжатия структуры проходит через следующие этапы:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поиск флага`}),`: Система ищет в объекте свойство `,c.jsx(n.code,{children:`_wrap`}),` (определено в `,c.jsx(n.code,{children:`PropertyKey.wrap`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сбор статистики (getSelectors)`}),`: Если флаг найден, класс собирает информацию о всех свойствах дочерних элементов (названия и их значения).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Анализ повторов (getMaxRepeat)`}),`: Определяется свойство, которое чаще всего встречается с одним и тем же значением.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Перенос данных`}),`: Найденное общее свойство добавляется в текущий (родительский) блок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Очистка (removeProperties)`}),`: Данное свойство удаляется из всех дочерних элементов, где оно имело идентичное значение.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Завершение`}),`: Флаг `,c.jsx(n.code,{children:`_wrap`}),` удаляется из объекта.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`сжатие-конфигурации-темы`,children:`Сжатие конфигурации темы`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const designData = {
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};