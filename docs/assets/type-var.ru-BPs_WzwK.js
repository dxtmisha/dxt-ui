import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/properties/types/Переменные (var)`}),`
`,c.jsx(n.h1,{id:`переменные-var`,children:`Переменные (var)`}),`
`,c.jsxs(n.p,{children:[`Система генерации свойств предлагает два механизма работы с пользовательскими CSS-переменными (Custom Properties): явное объявление узла как переменной с помощью системного типа `,c.jsx(n.code,{children:`var`}),` и комбинированную генерацию свойств и переменных с помощью флага `,c.jsx(n.code,{children:`_var: true`}),`.`]}),`
`,c.jsxs(n.h2,{id:`декларативное-объявление-тип-var`,children:[`Декларативное объявление (Тип `,c.jsx(n.code,{children:`var`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Тип `,c.jsx(n.code,{children:`var`}),` (или его алиас `,c.jsx(n.code,{children:`$`}),`) предписывает компилятору отказаться от создания обычного CSS-свойства. Узел компилируется исключительно как CSS-переменная и становится доступен в области видимости (scope) текущего компонента.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Каскадное наследование:`}),` Тип `,c.jsx(n.code,{children:`var`}),` обладает свойством структурного нисхождения. Если родительский узел объявлен как `,c.jsx(n.code,{children:`var`}),` (или через алиас `,c.jsx(n.code,{children:`$`}),`), все его вложенные дочерние узлы автоматически унаследуют этот же тип. Вам не нужно дублировать объявление `,c.jsx(n.code,{children:`var`}),` для каждого потомка.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Входная конфигурация (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "card": {
    "padding": {
      "_type": "var",
      "value": "16px"
    }
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsxs(n.em,{children:[`(Использование алиаса `,c.jsx(n.code,{children:`$padding: "16px"`}),` приведет к абсолютно идентичному результату).`]})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ожидаемый результат генерации (SCSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.card {
  --card-padding: 16px;
}
`})}),`
`,c.jsxs(n.h2,{id:`комбинированная-генерация-флаг-_var`,children:[`Комбинированная генерация (Флаг `,c.jsx(n.code,{children:`_var`}),`)`]}),`
`,c.jsx(n.p,{children:`Часто возникает архитектурная потребность сгенерировать классическое физическое CSS-свойство, но при этом "запитать" его от изменяемой CSS-переменной (например, для динамической смены тем или состояний во Vue-компоненте).`}),`
`,c.jsxs(n.p,{children:[`Для этого используется конфигурационный флаг `,c.jsx(n.code,{children:`_var: true`}),`. Он позволяет узлу сохранить свой изначальный тип (по умолчанию `,c.jsx(n.code,{children:`property`}),`), но заставляет компилятор выполнить сразу два действия:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsx(n.li,{children:`Сгенерировать CSS-переменную со значением свойства.`}),`
`,c.jsxs(n.li,{children:[`Присвоить самому CSS-свойству значение через функцию `,c.jsx(n.code,{children:`var()`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[`Входная конфигурация (`,c.jsx(n.code,{children:`properties.json`}),`):`]})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "background": {
      "_var": true,
      "value": "blue"
    }
  }
}
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Ожидаемый результат компиляции (SCSS/CSS):`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-scss`,children:`.button {
  --button-background: blue;
  background: var(--button-background);
}
`})}),`
`,c.jsxs(n.p,{children:[`Таким образом, использование мульти-флага `,c.jsx(n.code,{children:`_var: true`}),` полностью устраняет необходимость писать дублирующийся код рутинной привязки переменных к свойствам.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};