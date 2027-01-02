import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Functions/convectorShadow - Преобразование теней в CSS`}),`
`,c.jsx(t.h1,{id:`convectorshadow`,children:c.jsx(t.code,{children:`convectorShadow`})}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`convectorShadow`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Функция преобразует необработанные конфигурации теней или массивы теней в строковые значения CSS `,c.jsx(t.code,{children:`box-shadow`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: PropertyItemInput`}),` — элемент свойства токена дизайна для преобразования.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`void`}),` — функция напрямую изменяет свойство `,c.jsx(t.code,{children:`value`}),` переданного объекта `,c.jsx(t.code,{children:`item`}),`.`]}),`
`,c.jsx(t.h2,{id:`принцип-работы`,children:`Принцип работы`}),`
`,c.jsxs(t.p,{children:[`Функция проверяет, является ли `,c.jsx(t.code,{children:`item.value`}),` объектом. Если да, она обходит элементы конфигурации теней (при необходимости преобразуя одиночный объект в массив). Для каждой тени:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Сопоставляет тип `,c.jsx(t.code,{children:`innerShadow`}),` со значением `,c.jsx(t.code,{children:`inset`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Разбирает смещения и размеры (`,c.jsx(t.code,{children:`x`}),`, `,c.jsx(t.code,{children:`y`}),`, `,c.jsx(t.code,{children:`blur`}),`, `,c.jsx(t.code,{children:`spread`}),`), добавляя суффикс `,c.jsx(t.code,{children:`px`}),` к чисто числовым строкам.`]}),`
`,c.jsxs(t.li,{children:[`Если параметр цвета содержит фигурные скобки интерполяции `,c.jsx(t.code,{children:`{`}),`, он оборачивает цвет в формат `,c.jsx(t.code,{children:`@ui.toCustomVarRgb(...)`}),`.`]}),`
`,c.jsx(t.li,{children:`Соединяет все разобранные параметры через пробел, а несколько описаний теней объединяет через запятую.`}),`
`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const item = {
  value: {
    type: 'innerShadow',
    color: '{sys.color.primary}',
    x: '0',
    y: '4',
    blur: '10',
    spread: '2'
  }
}
convectorShadow(item)

console.log(item.value) // "inset 0px 4px 10px 2px @ui.toCustomVarRgb({sys.color.primary})"
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};