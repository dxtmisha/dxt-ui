import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Functions/convectorShadow - Преобразование теней в CSS`}),`
`,c.jsx(n.h1,{id:`convectorshadow`,children:c.jsx(n.code,{children:`convectorShadow`})}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`convectorShadow`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Функция преобразует необработанные конфигурации теней или массивы теней в строковые значения CSS `,c.jsx(n.code,{children:`box-shadow`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: PropertyItemInput`}),` — элемент свойства токена дизайна для преобразования.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`void`}),` — функция напрямую изменяет свойство `,c.jsx(n.code,{children:`value`}),` переданного объекта `,c.jsx(n.code,{children:`item`}),`.`]}),`
`,c.jsx(n.h2,{id:`принцип-работы`,children:`Принцип работы`}),`
`,c.jsxs(n.p,{children:[`Функция проверяет, является ли `,c.jsx(n.code,{children:`item.value`}),` объектом. Если да, она обходит элементы конфигурации теней (при необходимости преобразуя одиночный объект в массив). Для каждой тени:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Сопоставляет тип `,c.jsx(n.code,{children:`innerShadow`}),` со значением `,c.jsx(n.code,{children:`inset`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Разбирает смещения и размеры (`,c.jsx(n.code,{children:`x`}),`, `,c.jsx(n.code,{children:`y`}),`, `,c.jsx(n.code,{children:`blur`}),`, `,c.jsx(n.code,{children:`spread`}),`), добавляя суффикс `,c.jsx(n.code,{children:`px`}),` к чисто числовым строкам.`]}),`
`,c.jsxs(n.li,{children:[`Если параметр цвета содержит фигурные скобки интерполяции `,c.jsx(n.code,{children:`{`}),`, он оборачивает цвет в формат `,c.jsx(n.code,{children:`@ui.toCustomVarRgb(...)`}),`.`]}),`
`,c.jsx(n.li,{children:`Соединяет все разобранные параметры через пробел, а несколько описаний теней объединяет через запятую.`}),`
`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const item = {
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};