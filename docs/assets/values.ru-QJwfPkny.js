import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/properties/4. Значения`}),`
`,c.jsx(n.h1,{id:`работа-со-значениями-value`,children:`Работа со значениями (Value)`}),`
`,c.jsxs(n.p,{children:[`Поле `,c.jsx(n.code,{children:`value`}),` в `,c.jsx(n.code,{children:`properties.json`}),` определяет конечное содержимое свойства (цвет, размер, путь и т.д.). Содержимое `,c.jsx(n.code,{children:`value`}),` может быть представлено литералами, динамическими ссылками на другие токены или системными маркерами.`]}),`
`,c.jsx(n.h3,{id:`литералы-и-типы-данных`,children:`Литералы и Типы данных`}),`
`,c.jsx(n.p,{children:`Система поддерживает стандартные типы данных JSON:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Строки`}),`: `,c.jsx(n.code,{children:`"12px"`}),`, `,c.jsx(n.code,{children:`"relative"`}),`, `,c.jsx(n.code,{children:`"none"`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Числа`}),`: `,c.jsx(n.code,{children:`24`}),`, `,c.jsx(n.code,{children:`0.5`}),` (автоматически преобразуются в строки при сборке).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Цвета`}),`: Поддерживаются HEX-форматы:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`#FFF`}),` / `,c.jsx(n.code,{children:`#FFFFFF`}),` — стандартный цвет.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`#FFFFFF80`}),` — цвет с альфа-каналом (8 символов).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`ссылки-и-системные-маркеры-`,children:[`Ссылки и системные маркеры (`,c.jsx(n.code,{children:`{...}`}),`)`]}),`
`,c.jsx(n.p,{children:`Вы можете заимствовать значения других свойств, используя фигурные скобки. Это позволяет создавать зависимости между токенами.`}),`
`,c.jsx(n.h4,{id:`правила-разрешения-путей`,children:`Правила разрешения путей:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Абсолютный путь`}),`: `,c.jsx(n.code,{children:`{design.component.property}`}),` — полное указание от корня.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Относительный путь (Авто-дизайн)`}),`: `,c.jsx(n.code,{children:`{primary-color}`}),`. Если первый сегмент пути не является названием зарегистрированного дизайна, система автоматически подставляет имя текущего дизайна (`,c.jsx(n.code,{children:`{current-design.primary-color}`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Вложенность`}),`: Поддерживается неограниченная вложенность через точку: `,c.jsx(n.code,{children:`{base.spacing.small}`}),`.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`специальные-метки-шорткаты`,children:`Специальные метки (Шорткаты):`}),`
`,c.jsx(n.p,{children:`Для сокращения путей внутри ссылок используются специальные символы-подстановки:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`?`}),` — заменяется на `,c.jsx(n.code,{children:`[текущий_дизайн].`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`??`}),` — заменяется на `,c.jsx(n.code,{children:`[текущий_дизайн].[текущий_компонент].`}),`.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "color": "{?primary}",          // Развернется в {d1.primary}
    "padding": "{??base-padding}"   // Развернется в {d1.button.base-padding}
  }
}
`})}),`
`,c.jsx(n.p,{children:`Эти метки позволяют писать переносимый код, который не сломается при переименовании дизайна или компонента.`}),`
`,c.jsx(n.h4,{id:`выражения-и-смешанный-контент`,children:`Выражения и смешанный контент:`}),`
`,c.jsxs(n.p,{children:[`Поле `,c.jsx(n.code,{children:`value`}),` может содержать произвольный текст, внутри которого находятся одна или несколько ссылок `,c.jsx(n.code,{children:`{...}`}),`. Система найдет и развернет каждую ссылку, сохранив остальной текст нетронутым.`]}),`
`,c.jsxs(n.p,{children:[`Это позволяет использовать ссылки внутри функций CSS (например, `,c.jsx(n.code,{children:`calc()`}),`) или комбинировать их с нативными CSS-переменными.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "padding": "var(--sys-height) * {sys.spacing.adaptive.md}"
  }
}
`})}),`
`,c.jsxs(n.h3,{id:`маркер-полного-значения-`,children:[`Маркер «Полного значения» (`,c.jsx(n.code,{children:`=`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Если значение начинается с символа `,c.jsx(n.code,{children:`=`}),`, компилятор считает его «завершенным» (full value). Значение передается в SCSS «как есть» без какой-либо дальнейшей обработки.`]}),`
`,c.jsx(n.p,{children:`Это полезно для сложных функций CSS или когда нужно передать сырой путь.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример использования:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "button": {
    "color": "{?primary}",           // Ссылка через метку дизайна
    "padding": "{??base-padding}",   // Ссылка через метку компонента
    "width": "=calc(100% - 20px)",   // Полное значение (без обработки)
    "border": "1px solid #00000030"  // HEX с прозрачностью
  }
}
`})}),`
`,c.jsx(n.h3,{id:`дополнительные-параметры`,children:`Дополнительные параметры`}),`
`,c.jsxs(n.p,{children:[`Для более точной настройки обработки и вывода значения можно использовать специальные служебные флаги (начинающиеся с `,c.jsx(n.code,{children:`_`}),`):`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_important: boolean`}),` — добавляет спецификатор `,c.jsx(n.code,{children:`!important`}),` к значению свойства в CSS.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_fullValue: boolean`}),` — программный аналог маркера `,c.jsx(n.code,{children:`=`}),`. Отключает автоматическое добавление единиц измерения (`,c.jsx(n.code,{children:`px`}),`) и разрешение ссылок `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_replace: object`}),` — позволяет выполнить замену текста в финальном значении через регулярное выражение. Принимает объект `,c.jsx(n.code,{children:`{ pattern, flags, replace }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_modification: boolean`}),` — управляет возможностью модификации свойства в SCSS (по умолчанию `,c.jsx(n.code,{children:`true`}),`). При значении `,c.jsx(n.code,{children:`false`}),` свойство считается статичным.`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Пример использования:`})}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};