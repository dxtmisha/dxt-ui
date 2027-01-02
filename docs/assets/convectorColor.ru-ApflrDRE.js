import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Functions/convectorColor - Конвертация цвета`}),`
`,c.jsx(t.h1,{id:`функция-convectorcolor`,children:`Функция convectorColor`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`convectorColor`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Функция `,c.jsx(t.code,{children:`convectorColor`}),` является частью системы конвекторов для обработки токенов свойств. Её основная роль — извлечение специфических метаданных цвета из расширений 'studio.tokens' и их применение к объекту свойства. На данный момент функция специализируется на обработке модификаций прозрачности (alpha).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеграция со Studio Tokens`}),` — работает с расширениями `,c.jsx(t.code,{children:`$extensions['studio.tokens']`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Модификация прозрачности`}),` — извлекает значение `,c.jsx(t.code,{children:`alpha`}),` из параметров модификации и сохраняет его в системном ключе `,c.jsx(t.code,{children:`cssColorOpacity`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматизация`}),` — вызывается в процессе стандартизации свойств при обнаружении соответствующих метаданных.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`параметры`,children:`Параметры`}),`
`,c.jsx(t.p,{children:`Функция принимает один аргумент:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: PropertyItemInput`}),` — объект входных данных свойства, который будет мутирован в процессе выполнения.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`обработка-модификации-прозрачности`,children:`Обработка модификации прозрачности`}),`
`,c.jsxs(t.p,{children:[`Если токен содержит информацию о модификации цвета, `,c.jsx(t.code,{children:`convectorColor`}),` извлечет её:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PropertyKey } from '@dxtmisha/scripts'

const item = {
  value: '#ff0000',
  $extensions: {
    'studio.tokens': {
      modify: {
        type: 'alpha',
        value: '0.5'
      }
    }
  }
};

convectorColor(item);

console.log(item[PropertyKey.cssColorOpacity]); // '0.5'
`})}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`механизм-обработки`,children:`Механизм обработки`}),`
`,c.jsxs(t.p,{children:[`Процесс обработки данных в `,c.jsx(t.code,{children:`convectorColor`}),` включает следующие шаги:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поиск расширений`}),`: Функция ищет путь `,c.jsx(t.code,{children:`$extensions['studio.tokens'].modify`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Определение типа`}),`: Если тип модификации установлен в `,c.jsx(t.code,{children:`alpha`}),`, функция приступает к обработке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение данных`}),`: Значение прозрачности (`,c.jsx(t.code,{children:`value`}),`) записывается в свойство объекта `,c.jsx(t.code,{children:`item`}),` по ключу `,c.jsx(t.code,{children:`_o`}),` (хранится в `,c.jsx(t.code,{children:`PropertyKey.cssColorOpacity`}),`). Если значение не указано, по умолчанию используется `,c.jsx(t.code,{children:`'1'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`область-применения`,children:`Область применения`}),`
`,c.jsxs(t.p,{children:[`Функция используется внутри классов обработки свойств (например, `,c.jsx(t.code,{children:`PropertiesStandard`}),`) для обогащения данных токенов информацией о прозрачности, полученной из инструментов дизайна.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};