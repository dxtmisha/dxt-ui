import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as s,Vn as c,bi as p,yi as a}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t}from"./wiki-_4Is9OVk.js";import{i,n as m,r as h,t as g}from"./D1ScrollSticky-DmADb3JC.js";var _,v,y,b;function x(){return(x=e((()=>{t(),i(),_=[{name:`visible`,type:`boolean`}],v=[{name:`context`,description:`Slot for context element replacement / Слот для замены элемента контекста`,properties:[{name:`props`,type:`(ScrollStickyBindItem) | undefined`}]},{name:`default`,description:`Slot for default ScrollSticky content / Слот для основного содержимого ScrollSticky`,properties:[{name:`props`,type:`((props: { onResize(): void; }) => any) | undefined`}]},{name:`scroll`,description:`Slot for scroll element replacement / Слот для замены элемента прокрутки`,properties:[{name:`props`,type:`(ScrollStickyBindItem) | undefined`}]}],y=[],b={component:`ScrollSticky`,props:_,slots:v,events:y,defaults:h,wikiDesign:u}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,n)})))()}var w=r({ScrollSticky:()=>A,ScrollStickySlots:()=>M,ScrollStickyTestVisibilityAndSlots:()=>N,ScrollStickyVisible:()=>j,__namedExportsOrder:()=>P,default:()=>k}),T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{a(),m(),C(),c(),p(),{expect:T,within:E,userEvent:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k={title:`Ui/ScrollSticky`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},A={render:e=>({components:{D1ScrollSticky:g},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowAuto wiki-storybook-item--padding">
        <div style="height: 320px;"/>
        <D1ScrollSticky v-bind="args" style="max-width: 400px;">
          <div style="width: 1024px;">
            <h3>ScrollSticky Component Demo</h3>
            <p>This is a visualization demonstration of the scroll synchronization helper. The width of this area is set to 1024px to trigger horizontal scrolling. Scroll down to observe the sticky horizontal scrollbar sync in real time at the bottom of the viewport.</p>

            <h4>Understanding Scroll Synchronization</h4>
            <p>Scroll synchronization is a design pattern used when layout requirements force content to be wider than the available screen area. Typically, this occurs in complex data tables, comparative dashboards, or multi-column kanban boards. In these scenarios, the default browser scrollbar is only visible at the very bottom of the entire element.</p>

            <p>The ScrollSticky component addresses this usability issue by rendering a secondary horizontal scrollbar that adheres to the bottom of the viewport or scroll container. Scrolling either element updates the other in lockstep without snapback.</p>

            <h4>Technical Implementation Details</h4>
            <p>Under the hood, ScrollSticky coordinates reactive refs for the context container and sticky scrollbar via ResizeObserver and rAF-throttled scroll synchronization, maintaining native scroll smoothness and keyboard navigation.</p>
          </div>
        </D1ScrollSticky>
        <div style="height: 320px;"/>
      </div>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-scrollSticky`);await T(r).toBeInTheDocument(),await T(r?.querySelector(`.d1-scrollSticky__context`)).toBeInTheDocument(),await T(r?.querySelector(`.d1-scrollSticky__scroll`)).toBeInTheDocument()}},j={name:`Управление видимостью и пересчёт ширины`,render:()=>({components:{D1ScrollSticky:g},setup(){let e=s(!0),r=s(900);return{visible:e,contentWidth:r,toggleVisible:()=>{e.value=!e.value},toggleWidth:()=>{r.value=r.value===900?1400:900}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="toggleVisible">
              {{ visible ? 'Hide Scrollbar' : 'Show Scrollbar' }}
            </button>
            <button type="button" class="wiki-storybook-button" @click="toggleWidth">
              Toggle Width ({{ contentWidth }}px)
            </button>
          </div>
          <D1ScrollSticky
            data-testid="scroll-sticky-visible"
            :visible="visible"
            style="max-width: 320px;"
          >
            <template #default="{ onResize }">
              <div :style="{ width: contentWidth + 'px', height: '64px' }">
                <span>Wide content ({{ contentWidth }}px)</span>
                <button type="button" class="wiki-storybook-button" @click="onResize">Recalculate</button>
              </div>
            </template>
          </D1ScrollSticky>
        </div>
      
    `}),play:async({canvasElement:e,step:r})=>{let s=E(e),c=s.getByTestId(`scroll-sticky-visible`);await T(c.querySelector(`.d1-scrollSticky__scroll`)).toBeInTheDocument(),await r(`Toggle visibility off and back on`,async()=>{await D.click(s.getByRole(`button`,{name:`Hide Scrollbar`})),await O(()=>{T(c.querySelector(`.d1-scrollSticky__scroll`)).toBeNull()}),await D.click(s.getByRole(`button`,{name:`Show Scrollbar`})),await O(()=>{T(c.querySelector(`.d1-scrollSticky__scroll`)).toBeInTheDocument()})}),await r(`Resize content width and invoke slot onResize`,async()=>{await D.click(s.getByRole(`button`,{name:/Toggle Width/}));let e=c.querySelector(`.d1-scrollSticky__context`);e&&e.scrollWidth===0&&Object.defineProperty(e,"scrollWidth",{value:1400,configurable:!0}),await D.click(s.getByRole(`button`,{name:`Recalculate`})),await O(()=>{let e=c.querySelector(`.d1-scrollSticky__scroll`);T(e?.style.getPropertyValue(`--d1-scrollSticky-sys-width`)).toBe(`1400px`)})})}},M={name:`Кастомные слоты #context и #scroll`,render:()=>({components:{D1ScrollSticky:g},template:`
        
        <D1ScrollSticky data-testid="scroll-sticky-slots" style="max-width: 320px;">
          <template #context="{ bindsContext }">
            <section
              v-bind="bindsContext"
              data-testid="scroll-sticky-custom-context"
              tabindex="0"
              role="region"
              aria-label="Custom scrollable region"
            >
              <div style="width: 840px; height: 48px;">Custom context wrapper content</div>
            </section>
          </template>
          <template #scroll="{ bindsScroll }">
            <div v-bind="bindsScroll" data-testid="scroll-sticky-custom-scroll"/>
          </template>
        </D1ScrollSticky>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`[data-testid="scroll-sticky-custom-context"]`),s=e.querySelector(`[data-testid="scroll-sticky-custom-scroll"]`);await T(r).toBeInTheDocument(),await T(s).toBeInTheDocument(),await T(r).toHaveAttribute(`role`,`region`),await T(r).toHaveClass(`d1-scrollSticky__context`),await T(s).toHaveClass(`d1-scrollSticky__scroll`),r&&s&&(r.scrollLeft=100,r.dispatchEvent(new Event(`scroll`)),await O(()=>{T(s.scrollLeft).toBe(100)}))}},N={name:`Тест: Двусторонняя синхронизация, видимость и кастомные слоты`,render:()=>({components:{D1ScrollSticky:g},setup(){let e=s(!0);return{visible:e,toggleVisible:()=>{e.value=!e.value}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="toggleVisible">Toggle Scrollbar</button>
          </div>
          <D1ScrollSticky
            data-testid="scroll-sticky-reactive"
            :visible="visible"
            style="max-width: 320px;"
          >
            <div style="width: 900px; height: 60px;">Wide scrollable content</div>
          </D1ScrollSticky>
          <D1ScrollSticky
            data-testid="scroll-sticky-hidden-initial"
            :visible="false"
            style="max-width: 320px;"
          >
            <div style="width: 900px; height: 40px;">Initially hidden scrollbar</div>
          </D1ScrollSticky>
        </div>
      
    `}),play:async({canvasElement:e,step:r})=>{let s=E(e),c=s.getByTestId(`scroll-sticky-reactive`),p=s.getByTestId(`scroll-sticky-hidden-initial`);await T(c.querySelector(`.d1-scrollSticky__scroll`)).toBeInTheDocument(),await T(p.querySelector(`.d1-scrollSticky__scroll`)).toBeNull();let a=c.querySelector(`.d1-scrollSticky__context`),n=c.querySelector(`.d1-scrollSticky__scroll`);a&&n&&(await r(`Synchronize context -> scroll`,async()=>{a.scrollLeft=120,a.dispatchEvent(new Event(`scroll`)),await O(()=>{T(n.scrollLeft).toBe(120)})}),await r(`Synchronize scroll -> context`,async()=>{n.scrollLeft=220,n.dispatchEvent(new Event(`scroll`)),await O(()=>{T(a.scrollLeft).toBe(220)})})),await r(`Hide and restore sticky scrollbar`,async()=>{await D.click(s.getByRole(`button`,{name:`Toggle Scrollbar`})),await O(()=>{T(c.querySelector(`.d1-scrollSticky__scroll`)).toBeNull()}),await D.click(s.getByRole(`button`,{name:`Toggle Scrollbar`})),await O(()=>{let e=c.querySelector(`.d1-scrollSticky__scroll`);T(e).toBeInTheDocument(),T(e?.scrollLeft).toBe(220)})})}},P=[`ScrollSticky`,`ScrollStickyVisible`,`ScrollStickySlots`,`ScrollStickyTestVisibilityAndSlots`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ScrollSticky },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--overflowAuto wiki-storybook-item--padding">
        <div style="height: 320px;"/>
        <D1ScrollSticky v-bind="args" style="max-width: 400px;">
          <div style="width: 1024px;">
            <h3>ScrollSticky Component Demo</h3>
            <p>This is a visualization demonstration of the scroll synchronization helper. The width of this area is set to 1024px to trigger horizontal scrolling. Scroll down to observe the sticky horizontal scrollbar sync in real time at the bottom of the viewport.</p>

            <h4>Understanding Scroll Synchronization</h4>
            <p>Scroll synchronization is a design pattern used when layout requirements force content to be wider than the available screen area. Typically, this occurs in complex data tables, comparative dashboards, or multi-column kanban boards. In these scenarios, the default browser scrollbar is only visible at the very bottom of the entire element.</p>

            <p>The ScrollSticky component addresses this usability issue by rendering a secondary horizontal scrollbar that adheres to the bottom of the viewport or scroll container. Scrolling either element updates the other in lockstep without snapback.</p>

            <h4>Technical Implementation Details</h4>
            <p>Under the hood, ScrollSticky coordinates reactive refs for the context container and sticky scrollbar via ResizeObserver and rAF-throttled scroll synchronization, maintaining native scroll smoothness and keyboard navigation.</p>
          </div>
        </D1ScrollSticky>
        <div style="height: 320px;"/>
      </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-scrollSticky')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelector('.d1-scrollSticky__context')).toBeInTheDocument()
    await expect(component?.querySelector('.d1-scrollSticky__scroll')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Управление видимостью и пересчёт ширины',
  render: () => ({
    components: { D1ScrollSticky },
    setup() {
      const visible = ref(true)
      const contentWidth = ref(900)

      const toggleVisible = () => {
        visible.value = !visible.value
      }

      const toggleWidth = () => {
        contentWidth.value = contentWidth.value === 900 ? 1400 : 900
      }

      return {
        visible,
        contentWidth,
        toggleVisible,
        toggleWidth
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="toggleVisible">
              {{ visible ? 'Hide Scrollbar' : 'Show Scrollbar' }}
            </button>
            <button type="button" class="wiki-storybook-button" @click="toggleWidth">
              Toggle Width ({{ contentWidth }}px)
            </button>
          </div>
          <D1ScrollSticky
            data-testid="scroll-sticky-visible"
            :visible="visible"
            style="max-width: 320px;"
          >
            <template #default="{ onResize }">
              <div :style="{ width: contentWidth + 'px', height: '64px' }">
                <span>Wide content ({{ contentWidth }}px)</span>
                <button type="button" class="wiki-storybook-button" @click="onResize">Recalculate</button>
              </div>
            </template>
          </D1ScrollSticky>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const component = canvas.getByTestId('scroll-sticky-visible')

    await expect(component.querySelector('.d1-scrollSticky__scroll')).toBeInTheDocument()

    await step('Toggle visibility off and back on', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Hide Scrollbar' }))
      await waitFor(() => {
        expect(component.querySelector('.d1-scrollSticky__scroll')).toBeNull()
      })

      await userEvent.click(canvas.getByRole('button', { name: 'Show Scrollbar' }))
      await waitFor(() => {
        expect(component.querySelector('.d1-scrollSticky__scroll')).toBeInTheDocument()
      })
    })

    await step('Resize content width and invoke slot onResize', async () => {
      await userEvent.click(canvas.getByRole('button', { name: /Toggle Width/ }))

      const contextElement = component.querySelector<HTMLElement>('.d1-scrollSticky__context')
      if (contextElement && contextElement.scrollWidth === 0) {
        Object.defineProperty(contextElement, 'scrollWidth', { value: 1400, configurable: true })
      }

      await userEvent.click(canvas.getByRole('button', { name: 'Recalculate' }))
      await waitFor(() => {
        const scrollElement = component.querySelector<HTMLElement>('.d1-scrollSticky__scroll')
        expect(scrollElement?.style.getPropertyValue('--d1-scrollSticky-sys-width')).toBe('1400px')
      })
    })
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Кастомные слоты #context и #scroll',
  render: () => ({
    components: { D1ScrollSticky },
    template: \`
        
        <D1ScrollSticky data-testid="scroll-sticky-slots" style="max-width: 320px;">
          <template #context="{ bindsContext }">
            <section
              v-bind="bindsContext"
              data-testid="scroll-sticky-custom-context"
              tabindex="0"
              role="region"
              aria-label="Custom scrollable region"
            >
              <div style="width: 840px; height: 48px;">Custom context wrapper content</div>
            </section>
          </template>
          <template #scroll="{ bindsScroll }">
            <div v-bind="bindsScroll" data-testid="scroll-sticky-custom-scroll"/>
          </template>
        </D1ScrollSticky>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const customContext = canvasElement.querySelector<HTMLElement>('[data-testid="scroll-sticky-custom-context"]')
    const customScroll = canvasElement.querySelector<HTMLElement>('[data-testid="scroll-sticky-custom-scroll"]')

    await expect(customContext).toBeInTheDocument()
    await expect(customScroll).toBeInTheDocument()
    await expect(customContext).toHaveAttribute('role', 'region')
    await expect(customContext).toHaveClass('d1-scrollSticky__context')
    await expect(customScroll).toHaveClass('d1-scrollSticky__scroll')

    if (customContext && customScroll) {
      customContext.scrollLeft = 100
      customContext.dispatchEvent(new Event('scroll'))
      await waitFor(() => {
        expect(customScroll.scrollLeft).toBe(100)
      })
    }
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Двусторонняя синхронизация, видимость и кастомные слоты',
  render: () => ({
    components: { D1ScrollSticky },
    setup() {
      const visible = ref(true)
      const toggleVisible = () => {
        visible.value = !visible.value
      }
      return { visible, toggleVisible }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="toggleVisible">Toggle Scrollbar</button>
          </div>
          <D1ScrollSticky
            data-testid="scroll-sticky-reactive"
            :visible="visible"
            style="max-width: 320px;"
          >
            <div style="width: 900px; height: 60px;">Wide scrollable content</div>
          </D1ScrollSticky>
          <D1ScrollSticky
            data-testid="scroll-sticky-hidden-initial"
            :visible="false"
            style="max-width: 320px;"
          >
            <div style="width: 900px; height: 40px;">Initially hidden scrollbar</div>
          </D1ScrollSticky>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const reactiveElement = canvas.getByTestId('scroll-sticky-reactive')
    const hiddenInitialElement = canvas.getByTestId('scroll-sticky-hidden-initial')

    await expect(reactiveElement.querySelector('.d1-scrollSticky__scroll')).toBeInTheDocument()
    await expect(hiddenInitialElement.querySelector('.d1-scrollSticky__scroll')).toBeNull()

    const contextElement = reactiveElement.querySelector<HTMLElement>('.d1-scrollSticky__context')
    const scrollElement = reactiveElement.querySelector<HTMLElement>('.d1-scrollSticky__scroll')

    if (contextElement && scrollElement) {
      await step('Synchronize context -> scroll', async () => {
        contextElement.scrollLeft = 120
        contextElement.dispatchEvent(new Event('scroll'))
        await waitFor(() => {
          expect(scrollElement.scrollLeft).toBe(120)
        })
      })

      await step('Synchronize scroll -> context', async () => {
        scrollElement.scrollLeft = 220
        scrollElement.dispatchEvent(new Event('scroll'))
        await waitFor(() => {
          expect(contextElement.scrollLeft).toBe(220)
        })
      })
    }

    await step('Hide and restore sticky scrollbar', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Toggle Scrollbar' }))
      await waitFor(() => {
        expect(reactiveElement.querySelector('.d1-scrollSticky__scroll')).toBeNull()
      })

      await userEvent.click(canvas.getByRole('button', { name: 'Toggle Scrollbar' }))
      await waitFor(() => {
        const restoredScroll = reactiveElement.querySelector<HTMLElement>('.d1-scrollSticky__scroll')
        expect(restoredScroll).toBeInTheDocument()
        expect(restoredScroll?.scrollLeft).toBe(220)
      })
    })
  }
}`,...N.parameters?.docs?.source}}}})))()}export{F as a,j as i,A as n,S as o,M as r,C as s,w as t};