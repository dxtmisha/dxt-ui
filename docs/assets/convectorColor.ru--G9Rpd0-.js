import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Functions/convectorColor - Конвертация цвета`}),`
`,c.jsx(n.h1,{id:`функция-convectorcolor`,children:`Функция convectorColor`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`convectorColor`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Функция `,c.jsx(n.code,{children:`convectorColor`}),` является частью системы конвекторов для обработки токенов свойств. Её основная роль — извлечение специфических метаданных цвета из расширений 'studio.tokens' и их применение к объекту свойства. На данный момент функция специализируется на обработке модификаций прозрачности (alpha).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция со Studio Tokens`}),` — работает с расширениями `,c.jsx(n.code,{children:`$extensions['studio.tokens']`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Модификация прозрачности`}),` — извлекает значение `,c.jsx(n.code,{children:`alpha`}),` из параметров модификации и сохраняет его в системном ключе `,c.jsx(n.code,{children:`cssColorOpacity`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматизация`}),` — вызывается в процессе стандартизации свойств при обнаружении соответствующих метаданных.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`параметры`,children:`Параметры`}),`
`,c.jsx(n.p,{children:`Функция принимает один аргумент:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: PropertyItemInput`}),` — объект входных данных свойства, который будет мутирован в процессе выполнения.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`обработка-модификации-прозрачности`,children:`Обработка модификации прозрачности`}),`
`,c.jsxs(n.p,{children:[`Если токен содержит информацию о модификации цвета, `,c.jsx(n.code,{children:`convectorColor`}),` извлечет её:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { PropertyKey } from '@dxtmisha/scripts'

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
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`механизм-обработки`,children:`Механизм обработки`}),`
`,c.jsxs(n.p,{children:[`Процесс обработки данных в `,c.jsx(n.code,{children:`convectorColor`}),` включает следующие шаги:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поиск расширений`}),`: Функция ищет путь `,c.jsx(n.code,{children:`$extensions['studio.tokens'].modify`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Определение типа`}),`: Если тип модификации установлен в `,c.jsx(n.code,{children:`alpha`}),`, функция приступает к обработке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение данных`}),`: Значение прозрачности (`,c.jsx(n.code,{children:`value`}),`) записывается в свойство объекта `,c.jsx(n.code,{children:`item`}),` по ключу `,c.jsx(n.code,{children:`_o`}),` (хранится в `,c.jsx(n.code,{children:`PropertyKey.cssColorOpacity`}),`). Если значение не указано, по умолчанию используется `,c.jsx(n.code,{children:`'1'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`область-применения`,children:`Область применения`}),`
`,c.jsxs(n.p,{children:[`Функция используется внутри классов обработки свойств (например, `,c.jsx(n.code,{children:`PropertiesStandard`}),`) для обогащения данных токенов информацией о прозрачности, полученной из инструментов дизайна.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};