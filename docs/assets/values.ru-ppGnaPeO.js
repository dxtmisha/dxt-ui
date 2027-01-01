import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/properties/4. Значения`}),`
`,c.jsx(t.h1,{id:`работа-со-значениями-value`,children:`Работа со значениями (Value)`}),`
`,c.jsxs(t.p,{children:[`Поле `,c.jsx(t.code,{children:`value`}),` в `,c.jsx(t.code,{children:`properties.json`}),` определяет конечное содержимое свойства (цвет, размер, путь и т.д.). Содержимое `,c.jsx(t.code,{children:`value`}),` может быть представлено литералами, динамическими ссылками на другие токены или системными маркерами.`]}),`
`,c.jsx(t.h3,{id:`литералы-и-типы-данных`,children:`Литералы и Типы данных`}),`
`,c.jsx(t.p,{children:`Система поддерживает стандартные типы данных JSON:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Строки`}),`: `,c.jsx(t.code,{children:`"12px"`}),`, `,c.jsx(t.code,{children:`"relative"`}),`, `,c.jsx(t.code,{children:`"none"`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Числа`}),`: `,c.jsx(t.code,{children:`24`}),`, `,c.jsx(t.code,{children:`0.5`}),` (автоматически преобразуются в строки при сборке).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Цвета`}),`: Поддерживаются HEX-форматы:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`#FFF`}),` / `,c.jsx(t.code,{children:`#FFFFFF`}),` — стандартный цвет.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`#FFFFFF80`}),` — цвет с альфа-каналом (8 символов).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`ссылки-и-системные-маркеры-`,children:[`Ссылки и системные маркеры (`,c.jsx(t.code,{children:`{...}`}),`)`]}),`
`,c.jsx(t.p,{children:`Вы можете заимствовать значения других свойств, используя фигурные скобки. Это позволяет создавать зависимости между токенами.`}),`
`,c.jsx(t.h4,{id:`правила-разрешения-путей`,children:`Правила разрешения путей:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Абсолютный путь`}),`: `,c.jsx(t.code,{children:`{design.component.property}`}),` — полное указание от корня.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Относительный путь (Авто-дизайн)`}),`: `,c.jsx(t.code,{children:`{primary-color}`}),`. Если первый сегмент пути не является названием зарегистрированного дизайна, система автоматически подставляет имя текущего дизайна (`,c.jsx(t.code,{children:`{current-design.primary-color}`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Вложенность`}),`: Поддерживается неограниченная вложенность через точку: `,c.jsx(t.code,{children:`{base.spacing.small}`}),`.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`специальные-метки-шорткаты`,children:`Специальные метки (Шорткаты):`}),`
`,c.jsx(t.p,{children:`Для сокращения путей внутри ссылок используются специальные символы-подстановки:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`?`}),` — заменяется на `,c.jsx(t.code,{children:`[текущий_дизайн].`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`??`}),` — заменяется на `,c.jsx(t.code,{children:`[текущий_дизайн].[текущий_компонент].`}),`.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "color": "{?primary}",          // Развернется в {d1.primary}
    "padding": "{??base-padding}"   // Развернется в {d1.button.base-padding}
  }
}
`})}),`
`,c.jsx(t.p,{children:`Эти метки позволяют писать переносимый код, который не сломается при переименовании дизайна или компонента.`}),`
`,c.jsx(t.h4,{id:`выражения-и-смешанный-контент`,children:`Выражения и смешанный контент:`}),`
`,c.jsxs(t.p,{children:[`Поле `,c.jsx(t.code,{children:`value`}),` может содержать произвольный текст, внутри которого находятся одна или несколько ссылок `,c.jsx(t.code,{children:`{...}`}),`. Система найдет и развернет каждую ссылку, сохранив остальной текст нетронутым.`]}),`
`,c.jsxs(t.p,{children:[`Это позволяет использовать ссылки внутри функций CSS (например, `,c.jsx(t.code,{children:`calc()`}),`) или комбинировать их с нативными CSS-переменными.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "padding": "var(--sys-height) * {sys.spacing.adaptive.md}"
  }
}
`})}),`
`,c.jsxs(t.h3,{id:`маркер-полного-значения-`,children:[`Маркер «Полного значения» (`,c.jsx(t.code,{children:`=`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Если значение начинается с символа `,c.jsx(t.code,{children:`=`}),`, компилятор считает его «завершенным» (full value). Значение передается в SCSS «как есть» без какой-либо дальнейшей обработки.`]}),`
`,c.jsx(t.p,{children:`Это полезно для сложных функций CSS или когда нужно передать сырой путь.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример использования:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "color": "{?primary}",           // Ссылка через метку дизайна
    "padding": "{??base-padding}",   // Ссылка через метку компонента
    "width": "=calc(100% - 20px)",   // Полное значение (без обработки)
    "border": "1px solid #00000030"  // HEX с прозрачностью
  }
}
`})}),`
`,c.jsx(t.h3,{id:`дополнительные-параметры`,children:`Дополнительные параметры`}),`
`,c.jsxs(t.p,{children:[`Для более точной настройки обработки и вывода значения можно использовать специальные служебные флаги (начинающиеся с `,c.jsx(t.code,{children:`_`}),`):`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_important: boolean`}),` — добавляет спецификатор `,c.jsx(t.code,{children:`!important`}),` к значению свойства в CSS.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_fullValue: boolean`}),` — программный аналог маркера `,c.jsx(t.code,{children:`=`}),`. Отключает автоматическое добавление единиц измерения (`,c.jsx(t.code,{children:`px`}),`) и разрешение ссылок `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_replace: object`}),` — позволяет выполнить замену текста в финальном значении через регулярное выражение. Принимает объект `,c.jsx(t.code,{children:`{ pattern, flags, replace }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_modification: boolean`}),` — управляет возможностью модификации свойства в SCSS (по умолчанию `,c.jsx(t.code,{children:`true`}),`). При значении `,c.jsx(t.code,{children:`false`}),` свойство считается статичным.`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Пример использования:`})}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "button": {
    "width": { 
      "value": "100%", 
      "_important": true      // Результат: width: 100% !important;
    },
    "padding": { 
      "value": "16px", 
      "_replace": {           // Результат: padding: 16rem;
        "pattern": "px", 
        "replace": "rem", 
        "flags": "g" 
      }
    },
    "height": { 
      "value": "calc(100vh - 20px)", 
      "_fullValue": true      // Результат: height: calc(100vh - 20px);
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};