import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/8. Ленивая загрузка элементов`}),`
`,c.jsx(n.h1,{id:`отслеживание-видимости-элементов-ленивая-загрузка`,children:`Отслеживание видимости элементов (Ленивая загрузка)`}),`
`,c.jsxs(n.p,{children:[`Это семейство хуков предоставляет производительную обертку над нативным браузерным API `,c.jsx(n.code,{children:`IntersectionObserver`}),`. Они используются для отслеживания появления DOM-элементов в зоне видимости экрана (или с заданным отступом).`]}),`
`,c.jsx(n.p,{children:`Главные сценарии применения:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ленивая загрузка изображений`}),`: загружать картинки только тогда, когда пользователь почти доскроллил до них.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Бесконечная лента (Infinite Scroll)`}),`: подгружать новые данные при приближении к концу списка.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Анимации при прокрутке`}),`: запускать эффекты только тогда, когда блок реально виден глазам пользователя.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`особенности-и-какой-хук-выбрать`,children:`Особенности и какой хук выбрать?`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`useLazyItemByMarginRef`}),` (Рекомендуемый)`]}),`: "Умный" синглтон-хук. Он `,c.jsx(n.strong,{children:`переиспользует`}),` один и тот же `,c.jsx(n.code,{children:`IntersectionObserver`}),` для всех элементов, у которых совпадает настройка `,c.jsx(n.code,{children:`rootMargin`}),`. Это кардинально экономит потребление памяти и CPU. Если у вас список из 1000 ленивых картинок, будет создан только 1 обсервер, а не 1000.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`useLazyRef`}),` (Для сложных задач)`]}),`: Низкоуровневый базовый хук. Создает строго `,c.jsx(n.strong,{children:`индивидуальный`}),` `,c.jsx(n.code,{children:`IntersectionObserver`}),` для конкретной задачи. Полезен, когда вам нужны специфические настройки (например, сложный массив `,c.jsx(n.code,{children:`threshold`}),`, кастомный `,c.jsx(n.code,{children:`root`}),` элемент) или полный ручной контроль над жизнью обсервера через метод `,c.jsx(n.code,{children:`disconnect`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры-использования`,children:`Примеры использования`}),`
`,c.jsxs(n.h3,{id:`1-массовое-отслеживание-uselazyitembymarginref`,children:[`1. Массовое отслеживание (`,c.jsx(n.code,{children:`useLazyItemByMarginRef`}),`)`]}),`
`,c.jsx(n.p,{children:`Самый частый способ работы. Указываете элемент и желаемый отступ (на каком расстоянии до экрана сработает триггер). Возвращает реактивный флаг видимости.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-vue`,children:`<script setup lang="ts">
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
`,c.jsxs(n.h3,{id:`2-индивидуальный-обсервер-uselazyref`,children:[`2. Индивидуальный обсервер (`,c.jsx(n.code,{children:`useLazyRef`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Используется для точечных задач со специфическими настройками API `,c.jsx(n.code,{children:`IntersectionObserver`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};