import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{i as p,n as m,r as h,t as g}from"./D1Scrollbar-DBzjTY_R.js";var _,v,y,b;function x(){return(x=e((()=>{f(),p(),_=[{name:`divider`,type:`boolean`},{name:`dividerBottom`,type:`boolean`},{name:`dividerHide`,type:`boolean`},{name:`dividerTop`,type:`boolean`},{name:`inverse`,type:`boolean`},{name:`standard`,type:`boolean`},{name:`tag`,type:`string`},{name:`visible`,type:`boolean`}],v=[{name:`default`,description:`Slot for default scrollbar content / Слот для основного содержимого скроллбара`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],y=[{name:`bottom`,description:`Event triggered when reaching the bottom / Событие при достижении низа`,properties:[{name:`isBottom`,type:`boolean`}]},{name:`edge`,description:`Event triggered when reaching any edge / Событие при достижении любого края`,properties:[{name:`isTop`,type:`boolean`},{name:`isBottom`,type:`boolean`},{name:`edge`,type:`ScrollbarEdgeType`}]},{name:`leaveBottom`,description:`Event triggered when leaving the bottom position / Событие при уходе с нижней позиции`},{name:`leaveTop`,description:`Event triggered when leaving the top position / Событие при уходе с верхней позиции`},{name:`reachBottom`,description:`Event triggered when precisely reaching the bottom position / Событие при точном достижении нижней позиции`},{name:`reachTop`,description:`Event triggered when precisely reaching the top position / Событие при точном достижении верхней позиции`},{name:`top`,description:`Event triggered when reaching the top / Событие при достижении верха`,properties:[{name:`isTop`,type:`boolean`}]}],b={component:`Scrollbar`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{c(),u(),x(),S=new s(b.component,b.props,b.defaults,b.wikiDesign,d,o)})))()}var w=t({Scrollbar:()=>A,ScrollbarTestBoundaryEvents:()=>P,ScrollbarTestEvents:()=>j,ScrollbarTestStates:()=>M,ScrollbarTestTags:()=>N,__namedExportsOrder:()=>F,default:()=>k}),T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{i(),m(),C(),r(),a(),{expect:T,within:E,userEvent:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k={title:`Ui/Scrollbar`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},A={render:e=>({components:{D1Scrollbar:g},setup:()=>({args:e}),template:`
      <D1Scrollbar
        class="wiki-storybook-item--widescreen"
        style="height: 240px;"
        v-bind="args"
      >
        <div class="wiki-storybook-scrollbar-content">
          <h3>Modern Web Interfaces and User Experience Design</h3>
          <p>In today's digital landscape, creating high-quality user interfaces has become a critical aspect of web application development. User interface components must not only be functional but also provide intuitive interaction patterns that enhance the overall user experience.</p>
          <p>Scrollbars play a particularly important role in content navigation and information architecture. They allow users to easily navigate through large volumes of information while maintaining context and orientation within the document structure.</p>
          <p>A well-designed scrollbar communicates how much content is hidden, where the user currently is, and how far the end of the document lies. Thin, unobtrusive thumbs keep the focus on the content while still offering precise control for mouse and touch users alike.</p>
          <p>Dynamic boundary dividers add another layer of feedback: a subtle line appears at the top edge once the user has scrolled away from the beginning, and another one stays at the bottom edge until the very end of the content has been reached.</p>
          <p>Accessibility remains essential. Keyboard users must be able to scroll with arrow keys, Page Up, Page Down, Home, and End, while screen readers should continue to announce the content in its natural reading order without any custom scrolling artifacts.</p>
          <p>Performance matters as well. Scroll handlers should rely on passive listeners and lightweight calculations so that long documents, large tables, and complex lists keep scrolling smoothly even on low-powered mobile devices.</p>
          <p>Finally, a custom scrollbar should always respect the platform. Users expect familiar behavior such as momentum scrolling, rubber-band effects, and consistent speed, so any visual customization must preserve the native feel of the browser.</p>
          <p>This paragraph exists to guarantee that the demo contains more than enough text to scroll through, so that you can see the thumb, the dividers, and the edge detection working together in a realistic setting.</p>
        </div>
      </D1Scrollbar>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-scrollbar`);await T(t).toBeInTheDocument()}},j={name:`Тест: События границ`,render:()=>({components:{D1Scrollbar:g},setup(){let e=n(`None`),t=n(null),r=t=>{e.value=t},i=()=>{let e=t.value;return e instanceof HTMLElement?e:e?.$el instanceof HTMLElement?e.$el:null};return{eventName:e,scrollbarRef:t,onEvent:r,scrollToTop:()=>{let e=i();e&&(e.scrollTop=0)},scrollToBottom:()=>{let e=i();e&&(e.scrollTop=e.scrollHeight)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="scrollToTop">Scroll to Top</button>
            <button class="wiki-storybook-button" @click="scrollToBottom">Scroll to Bottom</button>
            <div class="wiki-storybook-card">Last Event: {{ eventName }}</div>
          </div>

          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm">
              <D1Scrollbar
                ref="scrollbarRef"
                divider
                style="height: 140px;"
                @bottom="onEvent('bottom')"
                @edge="onEvent('edge')"
                @leaveBottom="onEvent('leaveBottom')"
                @leaveTop="onEvent('leaveTop')"
                @reachBottom="onEvent('reachBottom')"
                @reachTop="onEvent('reachTop')"
                @top="onEvent('top')"
              >
                <p>Scroll using the buttons above or mouse wheel to trigger boundary detection events.</p>
                <p>In the grand tapestry of the cosmos, our home planet is but a tiny, fragile speck of dust drifting in the vast, silent ocean of space.</p>
                <p>The observable universe spans an unimaginable ninety-three billion light-years, housing trillions of galaxies.</p>
                <p>For millennia, humanity gazed up at the night sky, weaving myths and stories about the luminous points of light.</p>
                <p>Stars are born in deep, dense clouds of interstellar gas and dust known as nebulae.</p>
              </D1Scrollbar>
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=E(e),r=n.getByRole(`button`,{name:`Scroll to Top`}),i=n.getByRole(`button`,{name:`Scroll to Bottom`}),a=e.querySelector(`.wiki-storybook-card`);await T(r).toBeInTheDocument(),await T(i).toBeInTheDocument(),await T(a).toBeInTheDocument(),await t(`Scroll to bottom programmatically`,async()=>{await D.click(i),await O(()=>{T(a?.textContent).toContain(`Last Event:`)})}),await t(`Scroll to top programmatically`,async()=>{await D.click(r),await O(()=>{T(a?.textContent).toContain(`Last Event:`)})})}},M={name:`Тест: Комбинации состояний и классы-модификаторы`,render:()=>({components:{D1Scrollbar:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">visible + divider</div>
            <D1Scrollbar visible divider style="height: 100px;">
              <p>Content for visible and divider combination testing.</p>
              <p>Extra paragraph ensuring scrollable overflow.</p>
            </D1Scrollbar>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">divider + dividerHide</div>
            <D1Scrollbar divider dividerHide style="height: 100px;">
              <p>Content for dividerHide combination testing.</p>
              <p>Extra paragraph ensuring scrollable overflow.</p>
            </D1Scrollbar>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">standard + visible</div>
            <D1Scrollbar standard visible style="height: 100px;">
              <p>Content for standard and visible combination testing.</p>
              <p>Extra paragraph ensuring scrollable overflow.</p>
            </D1Scrollbar>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">dividerTop + dividerBottom + inverse</div>
            <D1Scrollbar dividerTop dividerBottom inverse style="height: 100px;">
              <p>Content for inverse divider combination testing.</p>
              <p>Extra paragraph ensuring scrollable overflow.</p>
            </D1Scrollbar>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-scrollbar`);await T(t.length).toBe(4);let n=t[0];await T(n).toHaveClass(`d1-scrollbar--visible`),await T(n).toHaveClass(`d1-scrollbar--divider`);let r=t[1];await T(r).toHaveClass(`d1-scrollbar--divider`),await T(r).toHaveClass(`d1-scrollbar--dividerHide`);let i=t[2];await T(i).toHaveClass(`d1-scrollbar--standard`),await T(i).toHaveClass(`d1-scrollbar--visible`);let a=t[3];await T(a).toHaveClass(`d1-scrollbar--dividerTop`),await T(a).toHaveClass(`d1-scrollbar--dividerBottom`),await T(a).toHaveClass(`d1-scrollbar--inverse`)}},N={name:`Тест: Пользовательские HTML-теги контейнера`,render:()=>({components:{D1Scrollbar:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">tag: section</div>
            <D1Scrollbar tag="section" style="height: 100px;">
              <p>Rendered with section element tag.</p>
              <p>Second paragraph for scroll height.</p>
            </D1Scrollbar>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">tag: article</div>
            <D1Scrollbar tag="article" style="height: 100px;">
              <p>Rendered with article element tag.</p>
              <p>Second paragraph for scroll height.</p>
            </D1Scrollbar>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-scrollbar`);await T(t.length).toBe(2);let n=t[0];await T(n.tagName.toLowerCase()).toBe(`section`);let r=t[1];await T(r.tagName.toLowerCase()).toBe(`article`)}},P={name:`Тест: Граничные пороги и data-атрибуты`,render:()=>({components:{D1Scrollbar:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">divider boundary tracking</div>
            <D1Scrollbar divider style="height: 100px;">
              <p>Paragraph 1 for scroll tracking.</p>
              <p>Paragraph 2 for scroll tracking.</p>
              <p>Paragraph 3 for scroll tracking.</p>
              <p>Paragraph 4 for scroll tracking.</p>
            </D1Scrollbar>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-scrollbar`);await T(t.length).toBe(1);let n=t[0];await O(()=>{T(n.dataset.top).toBeDefined(),T(n.dataset.bottom).toBeDefined(),T(n.dataset.scrollbarDivider).toBeDefined()})}},F=[`Scrollbar`,`ScrollbarTestEvents`,`ScrollbarTestStates`,`ScrollbarTestTags`,`ScrollbarTestBoundaryEvents`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Scrollbar },
    setup: () => ({ args }),
    template: \`
      <D1Scrollbar
        class="wiki-storybook-item--widescreen"
        style="height: 240px;"
        v-bind="args"
      >
        <div class="wiki-storybook-scrollbar-content">
          <h3>Modern Web Interfaces and User Experience Design</h3>
          <p>In today's digital landscape, creating high-quality user interfaces has become a critical aspect of web application development. User interface components must not only be functional but also provide intuitive interaction patterns that enhance the overall user experience.</p>
          <p>Scrollbars play a particularly important role in content navigation and information architecture. They allow users to easily navigate through large volumes of information while maintaining context and orientation within the document structure.</p>
          <p>A well-designed scrollbar communicates how much content is hidden, where the user currently is, and how far the end of the document lies. Thin, unobtrusive thumbs keep the focus on the content while still offering precise control for mouse and touch users alike.</p>
          <p>Dynamic boundary dividers add another layer of feedback: a subtle line appears at the top edge once the user has scrolled away from the beginning, and another one stays at the bottom edge until the very end of the content has been reached.</p>
          <p>Accessibility remains essential. Keyboard users must be able to scroll with arrow keys, Page Up, Page Down, Home, and End, while screen readers should continue to announce the content in its natural reading order without any custom scrolling artifacts.</p>
          <p>Performance matters as well. Scroll handlers should rely on passive listeners and lightweight calculations so that long documents, large tables, and complex lists keep scrolling smoothly even on low-powered mobile devices.</p>
          <p>Finally, a custom scrollbar should always respect the platform. Users expect familiar behavior such as momentum scrolling, rubber-band effects, and consistent speed, so any visual customization must preserve the native feel of the browser.</p>
          <p>This paragraph exists to guarantee that the demo contains more than enough text to scroll through, so that you can see the thumb, the dividers, and the edge detection working together in a realistic setting.</p>
        </div>
      </D1Scrollbar>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-scrollbar')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: События границ',
  render: () => ({
    components: { D1Scrollbar },
    setup() {
      const eventName = ref('None')
      const scrollbarRef = ref<{ $el?: HTMLElement } | HTMLElement | null>(null)

      const onEvent = (name: string) => {
        eventName.value = name
      }

      const resolveScrollElement = (): HTMLElement | null => {
        const target = scrollbarRef.value
        if (target instanceof HTMLElement) {
          return target
        }
        return target?.$el instanceof HTMLElement ? target.$el : null
      }

      const scrollToTop = () => {
        const element = resolveScrollElement()
        if (element) {
          element.scrollTop = 0
        }
      }

      const scrollToBottom = () => {
        const element = resolveScrollElement()
        if (element) {
          element.scrollTop = element.scrollHeight
        }
      }

      return {
        eventName,
        scrollbarRef,
        onEvent,
        scrollToTop,
        scrollToBottom
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="scrollToTop">Scroll to Top</button>
            <button class="wiki-storybook-button" @click="scrollToBottom">Scroll to Bottom</button>
            <div class="wiki-storybook-card">Last Event: {{ eventName }}</div>
          </div>

          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm">
              <D1Scrollbar
                ref="scrollbarRef"
                divider
                style="height: 140px;"
                @bottom="onEvent('bottom')"
                @edge="onEvent('edge')"
                @leaveBottom="onEvent('leaveBottom')"
                @leaveTop="onEvent('leaveTop')"
                @reachBottom="onEvent('reachBottom')"
                @reachTop="onEvent('reachTop')"
                @top="onEvent('top')"
              >
                <p>Scroll using the buttons above or mouse wheel to trigger boundary detection events.</p>
                <p>In the grand tapestry of the cosmos, our home planet is but a tiny, fragile speck of dust drifting in the vast, silent ocean of space.</p>
                <p>The observable universe spans an unimaginable ninety-three billion light-years, housing trillions of galaxies.</p>
                <p>For millennia, humanity gazed up at the night sky, weaving myths and stories about the luminous points of light.</p>
                <p>Stars are born in deep, dense clouds of interstellar gas and dust known as nebulae.</p>
              </D1Scrollbar>
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const scrollToTopButton = canvas.getByRole('button', { name: 'Scroll to Top' })
    const scrollToBottomButton = canvas.getByRole('button', { name: 'Scroll to Bottom' })
    const cardElement = canvasElement.querySelector('.wiki-storybook-card')

    await expect(scrollToTopButton).toBeInTheDocument()
    await expect(scrollToBottomButton).toBeInTheDocument()
    await expect(cardElement).toBeInTheDocument()

    await step('Scroll to bottom programmatically', async () => {
      await userEvent.click(scrollToBottomButton)
      await waitFor(() => {
        expect(cardElement?.textContent).toContain('Last Event:')
      })
    })

    await step('Scroll to top programmatically', async () => {
      await userEvent.click(scrollToTopButton)
      await waitFor(() => {
        expect(cardElement?.textContent).toContain('Last Event:')
      })
    })
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Комбинации состояний и классы-модификаторы',
  render: () => ({
    components: { D1Scrollbar },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">visible + divider</div>
            <D1Scrollbar visible divider style="height: 100px;">
              <p>Content for visible and divider combination testing.</p>
              <p>Extra paragraph ensuring scrollable overflow.</p>
            </D1Scrollbar>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">divider + dividerHide</div>
            <D1Scrollbar divider dividerHide style="height: 100px;">
              <p>Content for dividerHide combination testing.</p>
              <p>Extra paragraph ensuring scrollable overflow.</p>
            </D1Scrollbar>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">standard + visible</div>
            <D1Scrollbar standard visible style="height: 100px;">
              <p>Content for standard and visible combination testing.</p>
              <p>Extra paragraph ensuring scrollable overflow.</p>
            </D1Scrollbar>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">dividerTop + dividerBottom + inverse</div>
            <D1Scrollbar dividerTop dividerBottom inverse style="height: 100px;">
              <p>Content for inverse divider combination testing.</p>
              <p>Extra paragraph ensuring scrollable overflow.</p>
            </D1Scrollbar>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-scrollbar')
    await expect(items.length).toBe(4)

    // 1. visible + divider
    const item1 = items[0] as HTMLElement
    await expect(item1).toHaveClass('d1-scrollbar--visible')
    await expect(item1).toHaveClass('d1-scrollbar--divider')

    // 2. divider + dividerHide
    const item2 = items[1] as HTMLElement
    await expect(item2).toHaveClass('d1-scrollbar--divider')
    await expect(item2).toHaveClass('d1-scrollbar--dividerHide')

    // 3. standard + visible
    const item3 = items[2] as HTMLElement
    await expect(item3).toHaveClass('d1-scrollbar--standard')
    await expect(item3).toHaveClass('d1-scrollbar--visible')

    // 4. dividerTop + dividerBottom + inverse
    const item4 = items[3] as HTMLElement
    await expect(item4).toHaveClass('d1-scrollbar--dividerTop')
    await expect(item4).toHaveClass('d1-scrollbar--dividerBottom')
    await expect(item4).toHaveClass('d1-scrollbar--inverse')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Пользовательские HTML-теги контейнера',
  render: () => ({
    components: { D1Scrollbar },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">tag: section</div>
            <D1Scrollbar tag="section" style="height: 100px;">
              <p>Rendered with section element tag.</p>
              <p>Second paragraph for scroll height.</p>
            </D1Scrollbar>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">tag: article</div>
            <D1Scrollbar tag="article" style="height: 100px;">
              <p>Rendered with article element tag.</p>
              <p>Second paragraph for scroll height.</p>
            </D1Scrollbar>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-scrollbar')
    await expect(items.length).toBe(2)

    const sectionElement = items[0] as HTMLElement
    await expect(sectionElement.tagName.toLowerCase()).toBe('section')

    const articleElement = items[1] as HTMLElement
    await expect(articleElement.tagName.toLowerCase()).toBe('article')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Граничные пороги и data-атрибуты',
  render: () => ({
    components: { D1Scrollbar },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">divider boundary tracking</div>
            <D1Scrollbar divider style="height: 100px;">
              <p>Paragraph 1 for scroll tracking.</p>
              <p>Paragraph 2 for scroll tracking.</p>
              <p>Paragraph 3 for scroll tracking.</p>
              <p>Paragraph 4 for scroll tracking.</p>
            </D1Scrollbar>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-scrollbar')
    await expect(items.length).toBe(1)
    const scrollbar = items[0] as HTMLElement

    await waitFor(() => {
      expect(scrollbar.dataset.top).toBeDefined()
      expect(scrollbar.dataset.bottom).toBeDefined()
      expect(scrollbar.dataset.scrollbarDivider).toBeDefined()
    })
  }
}`,...P.parameters?.docs?.source}}}})))()}export{C as a,S as i,A as n,I as r,w as t};