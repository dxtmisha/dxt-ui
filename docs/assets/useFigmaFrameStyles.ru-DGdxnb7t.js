import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/figma-ref/Composables/useFigmaFrameStyles - Управление стилями фреймов`}),`
`,c.jsx(t.h1,{id:`usefigmaframestyles`,children:c.jsx(t.code,{children:`useFigmaFrameStyles`})}),`
`,c.jsx(t.p,{children:`Композабл для управления и наблюдения за стилями фреймов из Figma.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Возвращает:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`styles: ComputedRef<UiFigmaFrameStylesMessengerResponse>`}),` — Реактивный список стилей фреймов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`send(attributes: UiFigmaFrameStylesMessengerAttributes): void`}),` — Метод для отправки запроса на получение или обновление стилей конкретных узлов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-vue`,children:`<script setup lang="ts">
import { useFigmaFrameStyles } from '@dxtmisha/figma-ref'

const { styles, send } = useFigmaFrameStyles()

// Запрос стилей для конкретных нод
const updateStyles = () => {
  send({ ids: ['1:10', '1:20'], children: true })
}
<\/script>

<template>
  <div>
    <button @click="updateStyles">Обновить стили</button>
    <pre>{{ styles }}</pre>
  </div>
</template>
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};