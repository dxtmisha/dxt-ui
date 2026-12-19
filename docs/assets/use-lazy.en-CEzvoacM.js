import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional/8. Lazy Element Loading`}),`
`,c.jsx(n.h1,{id:`element-visibility-tracking-lazy-loading`,children:`Element Visibility Tracking (Lazy Loading)`}),`
`,c.jsxs(n.p,{children:[`This family of hooks provides a highly performant wrapper around the native browser `,c.jsx(n.code,{children:`IntersectionObserver`}),` API. They are used to track when DOM elements enter the visible viewport (or a specified margin area).`]}),`
`,c.jsx(n.p,{children:`Main use cases:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy loading images`}),`: Load heavy assets only when the user scrolls close to them.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Infinite Scrolling`}),`: Fetch new data when nearing the end of a list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Scroll animations`}),`: Trigger visual effects exactly when a block becomes visible.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`features-and-which-hook-to-choose`,children:`Features and Which Hook to Choose?`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`useLazyItemByMarginRef`}),` (Recommended)`]}),`: A "smart" singleton hook. It `,c.jsx(n.strong,{children:`reuses`}),` the exact same `,c.jsx(n.code,{children:`IntersectionObserver`}),` instance for all elements that share identical `,c.jsx(n.code,{children:`rootMargin`}),` settings. This drastically reduces memory and CPU consumption. If your page has 1,000 lazy images, it creates just 1 shared observer instead of 1,000.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`useLazyRef`}),` (For complex tasks)`]}),`: The low-level base hook. It strictly creates an `,c.jsx(n.strong,{children:`individual`}),` `,c.jsx(n.code,{children:`IntersectionObserver`}),` scoped to your task. Useful when you need specific configurations (like complex `,c.jsx(n.code,{children:`threshold`}),` arrays, a custom `,c.jsx(n.code,{children:`root`}),` element) or complete manual control over the observer's lifecycle via the `,c.jsx(n.code,{children:`disconnect`}),` method.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-examples`,children:`Usage Examples`}),`
`,c.jsxs(n.h3,{id:`1-mass-element-tracking-uselazyitembymarginref`,children:[`1. Mass Element Tracking (`,c.jsx(n.code,{children:`useLazyItemByMarginRef`}),`)`]}),`
`,c.jsx(n.p,{children:`The most common approach. Pass your element ref and the desired viewport margin (when the trigger should fire). Returns a reactive visibility flag.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-vue`,children:`<script setup lang="ts">
import { ref } from 'vue'
import { useLazyItemByMarginRef } from '@dxtmisha/functional'

const imageRef = ref<HTMLElement>()

// '128px' means the status becomes true 
// when the element is 128px away from entering the viewport.
const { lazyItemStatus } = useLazyItemByMarginRef(imageRef, '128px')
<\/script>

<template>
  <!-- Render heavy content only when we get close -->
  <img 
    ref="imageRef" 
    :src="lazyItemStatus ? 'heavy-image.jpg' : 'placeholder.jpg'" 
  />
</template>
`})}),`
`,c.jsxs(n.h3,{id:`2-isolated-observer-uselazyref`,children:[`2. Isolated Observer (`,c.jsx(n.code,{children:`useLazyRef`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Used for fine-grained tasks requiring specific `,c.jsx(n.code,{children:`IntersectionObserver`}),` configurations.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { useLazyRef } from '@dxtmisha/functional'

const myContainer = ref<HTMLElement>()

// 1. Create a unique observer
const observer = useLazyRef({
  root: document.getElementById('scrollable-area'),
  rootMargin: '0px',
  threshold: [0, 0.5, 1.0] // Track every 50% visibility stage
})

// 2. Add an element to watch
const isVisible = observer.addLazyItem(myContainer)

// 3. You can extract raw IntersectionObserverEntry data:
// observer.getItem(myContainer.value)

// 4. Manual cleanup if necessary:
// observer.removeLazyItem(myContainer.value)
// observer.disconnectLazy()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};