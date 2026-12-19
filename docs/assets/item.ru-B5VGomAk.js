import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{d as i,f as a,s as o}from"./blocks-CmC3vHw6.js";function s(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return l.jsxs(l.Fragment,{children:[l.jsx(o,{title:`@dxtmisha/ru/wiki/styles/# Контейнеры элементов`}),`
`,l.jsx(n.h1,{id:`контейнеры-элементов`,children:`Контейнеры элементов`}),`
`,l.jsxs(n.p,{children:[`Класс `,l.jsx(n.code,{children:`.wiki-storybook-item`}),` — универсальный контейнер для демонстрации компонентов. Он обеспечивает стандартные скругления, рамки и управление пропорциями.`]}),`
`,l.jsx(n.h2,{id:`базовое-использование`,children:`Базовое использование`}),`
`,l.jsxs(n.p,{children:[`По умолчанию элемент имеет пропорции `,l.jsx(n.strong,{children:`1:1`}),` и максимальную ширину `,l.jsx(n.strong,{children:`1080px`}),`.`]}),`
`,l.jsx(n.pre,{children:l.jsx(n.code,{className:`language-html`,children:`<div class="wiki-storybook-item">
  <!-- Контент -->
</div>
`})}),`
`,l.jsx(i,{children:l.jsx(`div`,{class:`wiki-storybook-item`,children:l.jsx(n.p,{children:`Элемент 1:1`})})}),`
`,l.jsx(n.h2,{id:`метки`,children:`Метки`}),`
`,l.jsxs(n.p,{children:[`Внутренний элемент `,l.jsx(n.code,{children:`.wiki-storybook-item__label`}),` предназначен для подписей. По умолчанию он прижат к левому верхнему углу.`]}),`
`,l.jsx(n.h3,{id:`позиционирование-метки`,children:`Позиционирование метки:`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsx(n.li,{children:`Стандарт: Абсолютное позиционирование поверх контента.`}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-item__label--static`}),`: Статичное позиционирование (обычный текстовый блок).`]}),`
`]}),`
`,l.jsx(i,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-column`,children:[l.jsxs(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--compact`,children:[l.jsx(`div`,{class:`wiki-storybook-item__label`,children:`Overlay Label`}),l.jsx(`div`,{class:`wiki-storybook-dummy--size--sm wiki-storybook-dummy--color--blue`})]}),l.jsxs(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--compact`,children:[l.jsx(`div`,{class:`wiki-storybook-item__label wiki-storybook-item__label--static`,children:`Static Label`}),l.jsx(`div`,{class:`wiki-storybook-dummy--size--sm wiki-storybook-dummy--color--blue`})]})]})}),`
`,l.jsx(n.h2,{id:`пропорции`,children:`Пропорции`}),`
`,l.jsx(n.p,{children:`Модификаторы для изменения соотношения сторон:`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-item--auto`}),`: автоматическая высота под контент`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-item--rectangle`}),`: соотношение `,l.jsx(n.strong,{children:`16:9`})]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-item--widescreen`}),`: соотношение `,l.jsx(n.strong,{children:`32:9`})]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-item--compact`}),`: соотношение `,l.jsx(n.strong,{children:`64:9`})]}),`
`]}),`
`,l.jsx(i,{children:l.jsxs(`div`,{class:`wiki-storybook-flex-column`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--auto`,children:`Автоматическая высота`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--rectangle`,children:`Элемент 16:9`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--widescreen`,children:`Элемент 32:9`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--compact`,children:`Элемент 64:9`})]})}),`
`,l.jsx(n.h2,{id:`сетки-и-размеры`,children:`Сетки и размеры`}),`
`,l.jsxs(n.p,{children:[`Классы в формате `,l.jsx(n.code,{children:`--squared--[size]`}),` управляют шириной элемента внутри сетки `,l.jsx(n.code,{children:`.wiki-storybook-group`}),`.`]}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-item--squared--xs`}),`: Занимает 3 колонки на мобильных, 2 на десктопе.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-item--squared--sm`}),`: Занимает 6 колонок на мобильных, 2 или 4 на десктопе.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-item--squared--md`}),`: Занимает 12 колонок на мобильных, 4 или 6 на десктопе.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-item--squared--lg`}),`: Занимает 12 колонок на мобильных, 6 на десктопе.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-item--squared--max`}),`: Занимает все 12 колонок на любом устройстве.`]}),`
`]}),`
`,l.jsx(i,{children:l.jsxs(`div`,{class:`wiki-storybook-group`,children:[l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--xs`,children:`XS`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--xs`,children:`XS`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--squared--sm`,children:`SM`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--widescreen wiki-storybook-item--squared--md`,children:`MD`}),l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--padding wiki-storybook-item--widescreen wiki-storybook-item--squared--max`,children:`MAX`})]})}),`
`,l.jsx(n.h2,{id:`дополнительные-модификаторы`,children:`Дополнительные модификаторы`}),`
`,l.jsxs(n.ul,{children:[`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-item--widthAuto`}),`: Устанавливает автоматическую ширину (по умолчанию `,l.jsx(n.code,{children:`100%`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-item--overflowVisible`}),`: Позволяет контенту выходить за границы (отключает `,l.jsx(n.code,{children:`hidden`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-item--overflowAuto`}),`: Включает стандартную прокрутку браузера (`,l.jsx(n.code,{children:`overflow: auto`}),`).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-item--borderNone`}),`: Удаляет стандартную рамку (границу).`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-item--padding`}),`: Добавляет стандартный отступ `,l.jsx(n.code,{children:`16px`}),`.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-item--center`}),`: Центрирует содержимое контента.`]}),`
`,l.jsxs(n.li,{children:[l.jsx(n.code,{children:`.wiki-storybook-item--rtl`}),`: Устанавливает направление текста справа налево (для тестирования RTL).`]}),`
`]}),`
`,l.jsx(i,{children:l.jsx(`div`,{class:`wiki-storybook-item wiki-storybook-item--widthAuto wiki-storybook-item--auto wiki-storybook-item--padding wiki-storybook-item--center`,children:l.jsx(n.p,{children:`Контент с паддингом в центре (width: auto)`})})})]})}function c(e={}){let{wrapper:n}={...t(),...e.components};return n?l.jsx(n,{...e,children:l.jsx(s,{...e})}):s(e)}var l;function u(){return(u=e((()=>{l=r(),n(),a()})))()}u();export{c as default};