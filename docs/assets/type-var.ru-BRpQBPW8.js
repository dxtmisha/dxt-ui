import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/properties/types/Переменные (var)`}),`
`,c.jsx(t.h1,{id:`переменные-var`,children:`Переменные (var)`}),`
`,c.jsxs(t.p,{children:[`Система генерации свойств предлагает два механизма работы с пользовательскими CSS-переменными (Custom Properties): явное объявление узла как переменной с помощью системного типа `,c.jsx(t.code,{children:`var`}),` и комбинированную генерацию свойств и переменных с помощью флага `,c.jsx(t.code,{children:`_var: true`}),`.`]}),`
`,c.jsxs(t.h2,{id:`декларативное-объявление-тип-var`,children:[`Декларативное объявление (Тип `,c.jsx(t.code,{children:`var`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Тип `,c.jsx(t.code,{children:`var`}),` (или его алиас `,c.jsx(t.code,{children:`$`}),`) предписывает компилятору отказаться от создания обычного CSS-свойства. Узел компилируется исключительно как CSS-переменная и становится доступен в области видимости (scope) текущего компонента.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Каскадное наследование:`}),` Тип `,c.jsx(t.code,{children:`var`}),` обладает свойством структурного нисхождения. Если родительский узел объявлен как `,c.jsx(t.code,{children:`var`}),` (или через алиас `,c.jsx(t.code,{children:`$`}),`), все его вложенные дочерние узлы автоматически унаследуют этот же тип. Вам не нужно дублировать объявление `,c.jsx(t.code,{children:`var`}),` для каждого потомка.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Входная конфигурация (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "card": {
    "padding": {
      "_type": "var",
      "value": "16px"
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsxs(t.em,{children:[`(Использование алиаса `,c.jsx(t.code,{children:`$padding: "16px"`}),` приведет к абсолютно идентичному результату).`]})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ожидаемый результат генерации (SCSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.card {
  --card-padding: 16px;
}
`})}),`
`,c.jsxs(t.h2,{id:`комбинированная-генерация-флаг-_var`,children:[`Комбинированная генерация (Флаг `,c.jsx(t.code,{children:`_var`}),`)`]}),`
`,c.jsx(t.p,{children:`Часто возникает архитектурная потребность сгенерировать классическое физическое CSS-свойство, но при этом "запитать" его от изменяемой CSS-переменной (например, для динамической смены тем или состояний во Vue-компоненте).`}),`
`,c.jsxs(t.p,{children:[`Для этого используется конфигурационный флаг `,c.jsx(t.code,{children:`_var: true`}),`. Он позволяет узлу сохранить свой изначальный тип (по умолчанию `,c.jsx(t.code,{children:`property`}),`), но заставляет компилятор выполнить сразу два действия:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsx(t.li,{children:`Сгенерировать CSS-переменную со значением свойства.`}),`
`,c.jsxs(t.li,{children:[`Присвоить самому CSS-свойству значение через функцию `,c.jsx(t.code,{children:`var()`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsxs(t.strong,{children:[`Входная конфигурация (`,c.jsx(t.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "background": {
      "_var": true,
      "value": "blue"
    }
  }
}
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Ожидаемый результат компиляции (SCSS/CSS):`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.button {
  --button-background: blue;
  background: var(--button-background);
}
`})}),`
`,c.jsxs(t.p,{children:[`Таким образом, использование мульти-флага `,c.jsx(t.code,{children:`_var: true`}),` полностью устраняет необходимость писать дублирующийся код рутинной привязки переменных к свойствам.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};