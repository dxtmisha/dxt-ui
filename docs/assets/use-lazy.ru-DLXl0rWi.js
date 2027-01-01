import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional/8. Ленивая загрузка элементов`}),`
`,c.jsx(t.h1,{id:`отслеживание-видимости-элементов-ленивая-загрузка`,children:`Отслеживание видимости элементов (Ленивая загрузка)`}),`
`,c.jsxs(t.p,{children:[`Это семейство хуков предоставляет производительную обертку над нативным браузерным API `,c.jsx(t.code,{children:`IntersectionObserver`}),`. Они используются для отслеживания появления DOM-элементов в зоне видимости экрана (или с заданным отступом).`]}),`
`,c.jsx(t.p,{children:`Главные сценарии применения:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ленивая загрузка изображений`}),`: загружать картинки только тогда, когда пользователь почти доскроллил до них.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Бесконечная лента (Infinite Scroll)`}),`: подгружать новые данные при приближении к концу списка.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Анимации при прокрутке`}),`: запускать эффекты только тогда, когда блок реально виден глазам пользователя.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`особенности-и-какой-хук-выбрать`,children:`Особенности и какой хук выбрать?`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`useLazyItemByMarginRef`}),` (Рекомендуемый)`]}),`: "Умный" синглтон-хук. Он `,c.jsx(t.strong,{children:`переиспользует`}),` один и тот же `,c.jsx(t.code,{children:`IntersectionObserver`}),` для всех элементов, у которых совпадает настройка `,c.jsx(t.code,{children:`rootMargin`}),`. Это кардинально экономит потребление памяти и CPU. Если у вас список из 1000 ленивых картинок, будет создан только 1 обсервер, а не 1000.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`useLazyRef`}),` (Для сложных задач)`]}),`: Низкоуровневый базовый хук. Создает строго `,c.jsx(t.strong,{children:`индивидуальный`}),` `,c.jsx(t.code,{children:`IntersectionObserver`}),` для конкретной задачи. Полезен, когда вам нужны специфические настройки (например, сложный массив `,c.jsx(t.code,{children:`threshold`}),`, кастомный `,c.jsx(t.code,{children:`root`}),` элемент) или полный ручной контроль над жизнью обсервера через метод `,c.jsx(t.code,{children:`disconnect`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsxs(t.h3,{id:`1-массовое-отслеживание-uselazyitembymarginref`,children:[`1. Массовое отслеживание (`,c.jsx(t.code,{children:`useLazyItemByMarginRef`}),`)`]}),`
`,c.jsx(t.p,{children:`Самый частый способ работы. Указываете элемент и желаемый отступ (на каком расстоянии до экрана сработает триггер). Возвращает реактивный флаг видимости.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-vue`,children:`<script setup lang="ts">
import { ref } from 'vue'
import { useLazyItemByMarginRef } from '@dxtmisha/functional'

const imageRef = ref<HTMLElement>()

// Параметр '128px' означает, что статус станет true, 
// когда до элемента останется 128px скролла.
const { lazyItemStatus } = useLazyItemByMarginRef(imageRef, '128px')
<\/script>

<template>
  <!-- Рендерим тяжелый контент только если мы к нему приблизились -->
  <img 
    ref="imageRef" 
    :src="lazyItemStatus ? 'heavy-image.jpg' : 'placeholder.jpg'" 
  />
</template>
`})}),`
`,c.jsxs(t.h3,{id:`2-индивидуальный-обсервер-uselazyref`,children:[`2. Индивидуальный обсервер (`,c.jsx(t.code,{children:`useLazyRef`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Используется для точечных задач со специфическими настройками API `,c.jsx(t.code,{children:`IntersectionObserver`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useLazyRef } from '@dxtmisha/functional'

const myContainer = ref<HTMLElement>()

// 1. Создаем уникальный обсервер
const observer = useLazyRef({
  root: document.getElementById('scrollable-area'),
  rootMargin: '0px',
  threshold: [0, 0.5, 1.0] // Отслеживаем каждые 50% видимости
})

// 2. Добавляем элемент для слежения
const isVisible = observer.addLazyItem(myContainer)

// 3. Вы можете получить сырые данные IntersectionObserverEntry:
// observer.getItem(myContainer.value)

// 4. Ручная очистка при необходимости:
// observer.removeLazyItem(myContainer.value)
// observer.disconnectLazy()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};