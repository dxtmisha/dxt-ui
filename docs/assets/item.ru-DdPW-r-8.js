import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,d as r,f as i,s,z as o}from"./blocks-C1quEkYq.js";function a(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...o(),...n.components};return l.jsxs(l.Fragment,{children:[l.jsx(s,{title:`@dxtmisha/ru/wiki/styles/# Контейнеры элементов`}),`
`,l.jsx(t.h1,{id:`контейнеры-элементов`,children:`Контейнеры элементов`}),`
`,l.jsxs(t.p,{children:[`Класс `,l.jsx(t.code,{children:`.wiki-storybook-item`}),` — универсальный контейнер для демонстрации компонентов. Он обеспечивает стандартные скругления, рамки и управление пропорциями.`]}),`
`,l.jsx(t.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,l.jsxs(t.p,{children:[`По умолчанию элемент имеет пропорции `,l.jsx(t.strong,{children:`1:1`}),` и максимальную ширину `,l.jsx(t.strong,{children:`1080px`}),`.`]}),`
`,l.jsx(t.pre,{children:l.jsx(t.code,{className:`language-html`,children:`<div class="wiki-storybook-item">
  <!-- Контент -->
</div>
`})}),`
`,l.jsx(r,{children:l.jsx(`div`,{class:`wiki-storybook-item`,children:l.jsx(t.p,{children:`Элемент 1:1`})})}),`
`,l.jsx(t.h2,{id:`метки`,children:`Метки`}),`
`,l.jsxs(t.p,{children:[`Внутренний элемент `,l.jsx(t.code,{children:`.wiki-storybook-item__label`}),` предназначен для подписей. По умолчанию он прижат к левому верхнему углу.`]}),`
`,l.jsx(t.h3,{id:`позиционирование-метки`,children:`Позиционирование метки:`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsx(t.li,{children:`Стандарт: Абсолютное позиционирование поверх контента.`}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item__label--static`}),`: Статичное позиционирование (обычный текстовый блок).`]}),`
`]}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-column`,children:[l.jsxs(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--compact`,children:[l.jsx(`div`,{class:`wiki-storybook-item__label`,children:`Overlay Label`}),l.jsx(`div`,{class:`wiki-storybook-dummy--size--sm wiki-storybook-dummy--color--blue`})]}),l.jsxs(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--compact`,children:[l.jsx(`div`,{class:`wiki-storybook-item__label wiki-storybook-item__label--static`,children:`Static Label`}),l.jsx(`div`,{class:`wiki-storybook-dummy--size--sm wiki-storybook-dummy--color--blue`})]})]})}),`
`,l.jsx(t.h2,{id:`пропорции`,children:`Пропорции`}),`
`,l.jsx(t.p,{children:`Модификаторы для изменения соотношения сторон:`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--auto`}),`: автоматическая высота под контент`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--rectangle`}),`: соотношение `,l.jsx(t.strong,{children:`16:9`})]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--widescreen`}),`: соотношение `,l.jsx(t.strong,{children:`32:9`})]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--compact`}),`: соотношение `,l.jsx(t.strong,{children:`64:9`})]}),`
`]}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-column`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto`,children:`Автоматическая высота`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--rectangle`,children:`Элемент 16:9`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--widescreen`,children:`Элемент 32:9`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--compact`,children:`Элемент 64:9`})]})}),`
`,l.jsx(t.h2,{id:`сетки-и-размеры`,children:`Сетки и размеры`}),`
`,l.jsxs(t.p,{children:[`Классы в формате `,l.jsx(t.code,{children:`--squared--[size]`}),` управляют шириной элемента внутри сетки `,l.jsx(t.code,{children:`.wiki-storybook-group`}),`.`]}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--squared--xs`}),`: Занимает 3 колонки на мобильных, 2 на десктопе.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--squared--sm`}),`: Занимает 6 колонок на мобильных, 2 или 4 на десктопе.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--squared--md`}),`: Занимает 12 колонок на мобильных, 4 или 6 на десктопе.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--squared--lg`}),`: Занимает 12 колонок на мобильных, 6 на десктопе.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--squared--max`}),`: Занимает все 12 колонок на любом устройстве.`]}),`
`]}),`
`,l.jsx(r,{children:l.jsxs(`div`,{class:`wiki-storybook-group`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--xs`,children:`XS`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--xs`,children:`XS`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--sm`,children:`SM`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--widescreen wiki-storybook-item--squared--md`,children:`MD`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--widescreen wiki-storybook-item--squared--max`,children:`MAX`})]})}),`
`,l.jsx(t.h2,{id:`дополнительные-модификаторы`,children:`Дополнительные модификаторы`}),`
`,l.jsxs(t.ul,{children:[`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--widthAuto`}),`: Устанавливает автоматическую ширину (по умолчанию `,l.jsx(t.code,{children:`100%`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--overflowVisible`}),`: Позволяет контенту выходить за границы (отключает `,l.jsx(t.code,{children:`hidden`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--overflowAuto`}),`: Включает стандартную прокрутку браузера (`,l.jsx(t.code,{children:`overflow: auto`}),`).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--borderNone`}),`: Удаляет стандартную рамку (границу).`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--padding`}),`: Добавляет стандартный отступ `,l.jsx(t.code,{children:`16px`}),`.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--center`}),`: Центрирует содержимое контента.`]}),`
`,l.jsxs(t.li,{children:[l.jsx(t.code,{children:`.wiki-storybook-item--rtl`}),`: Устанавливает направление текста справа налево (для тестирования RTL).`]}),`
`]}),`
`,l.jsx(r,{children:l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--center`,children:l.jsx(t.p,{children:`Контент с паддингом в центре (width: auto)`})})})]})}function c(n={}){let{wrapper:t}={...o(),...n.components};return t?l.jsx(t,{...n,children:l.jsx(a,{...n})}):a(n)}var l;function u(){return(u=n((()=>{l=e(),t(),i()})))()}u();export{c as default};