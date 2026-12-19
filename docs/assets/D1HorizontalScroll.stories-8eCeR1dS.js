import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{i as p,n as m,r as h,t as g}from"./D1HorizontalScroll-CIrQeuvu.js";var _,v,y,b;function x(){return(x=e((()=>{f(),p(),_=[{name:`align`,type:`string`,option:[`block`,`center`,`left`,`right`]},{name:`bleed`,type:`boolean`},{name:`tag`,type:`string`}],v=[{name:`default`,description:`Slot for default horizontal scroll content / Слот для основного содержимого горизонтальной прокрутки`,properties:[{name:`props`,type:`((props: HorizontalScrollControlItem) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],y=[],b={component:`HorizontalScroll`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{c(),u(),x(),S=new s(b.component,b.props,b.defaults,b.wikiDesign,d,o)})))()}var w=t({HorizontalScroll:()=>A,HorizontalScrollBasic:()=>j,HorizontalScrollTestAlignAndBleed:()=>N,HorizontalScrollTestTagsAndExpose:()=>M,__namedExportsOrder:()=>P,default:()=>k}),T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{i(),m(),C(),r(),a(),{expect:T,within:E,userEvent:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k={title:`Ui/HorizontalScroll`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},A={render:e=>({components:{D1HorizontalScroll:g},setup:()=>({args:e}),template:`
      <D1HorizontalScroll v-bind="args">
      <template #default="{ classItem }">
        <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.94 0.06 25);">Item 1</div>
        <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.95 0.06 50);">Item 2</div>
        <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.96 0.07 70);">Item 3</div>
        <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.97 0.08 85);">Item 4</div>
        <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.96 0.08 110);">Item 5</div>
        <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.95 0.07 140);">Item 6</div>
        <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.95 0.06 160);">Item 7</div>
        <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.94 0.05 175);">Item 8</div>
      </template>
    </D1HorizontalScroll>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-horizontalScroll`);await T(t).toBeInTheDocument();let n=e.querySelectorAll(`.d1-horizontalScroll__item`);await T(n.length).toBe(8)}},j={name:`Базовое использование`,render:()=>({components:{D1HorizontalScroll:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1HorizontalScroll>
            <template #default="{ classItem }">
              <div class="wiki-storybook-flex-center" :class="classItem" style="height: 128px; background: oklch(0.93 0.08 305);">Item 1</div>
              <div class="wiki-storybook-flex-center" :class="classItem" style="height: 128px; background: oklch(0.93 0.08 325);">Item 2</div>
              <div class="wiki-storybook-flex-center" :class="classItem" style="height: 128px; background: oklch(0.93 0.08 345);">Item 3</div>
            </template>
          </D1HorizontalScroll>

          <D1HorizontalScroll>
            <template #default="{ classItem, classItemSelected }">
              <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.94 0.06 25);">Item 1</div>
              <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.95 0.06 50);">Item 2</div>
              <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.96 0.07 70);">Item 3</div>
              <div class="wiki-storybook-flex-center" :class="[classItem, classItemSelected]" style="width: 256px; height: 128px; background: oklch(0.97 0.08 85);">Item 4</div>
              <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.96 0.08 110);">Item 5</div>
              <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.95 0.07 140);">Item 6</div>
            </template>
          </D1HorizontalScroll>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-horizontalScroll`);await T(t.length).toBe(2);let n=e.querySelector(`.d1-horizontalScroll__item--selected`);await T(n).toBeInTheDocument(),await T(n).toHaveTextContent(`Item 4`)}},M={name:`Тест: Теги, привязки слота и expose API`,render:()=>({components:{D1HorizontalScroll:g},setup(){let e=n(null),t=n(``);return{scrollReference:e,elementTag:t,inspectScroll:()=>{e.value?.toSelected(),t.value=e.value?.getElement()?.tagName??``}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="inspectScroll">
              Inspect and Scroll
            </button>
            <span data-testid="hs-expose-tag">{{ elementTag }}</span>
          </div>

          <D1HorizontalScroll
            ref="scrollReference"
            tag="nav"
            aria-label="Test scroll navigation"
            data-testid="hs-test-nav"
          >
            <template #default="{ binds, classItemSelected }">
              <div v-bind="binds" style="min-width: 240px;">First</div>
              <div v-bind="binds" :class="classItemSelected" style="min-width: 240px;">Selected</div>
            </template>
          </D1HorizontalScroll>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=E(e),r=e.querySelector(`[data-testid="hs-test-nav"]`);await T(r?.tagName).toBe(`NAV`),await T(r).toHaveAttribute(`aria-label`,`Test scroll navigation`),await T(r?.querySelectorAll(`.d1-horizontalScroll__item`).length).toBe(2),await t(`Call expose toSelected and getElement via button`,async()=>{await D.click(n.getByRole(`button`,{name:`Inspect and Scroll`})),await O(async()=>{await T(n.getByTestId(`hs-expose-tag`)).toHaveTextContent(`NAV`)})})}},N={name:`Тест: Варианты align и состояния bleed`,render:()=>({components:{D1HorizontalScroll:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1HorizontalScroll align="left" :bleed="true" data-testid="hs-test-align-left">
            <template #default="{ classItem }">
              <div :class="classItem">Left</div>
            </template>
          </D1HorizontalScroll>
          <D1HorizontalScroll align="center" :bleed="false" data-testid="hs-test-align-center">
            <template #default="{ classItem }">
              <div :class="classItem">Center</div>
            </template>
          </D1HorizontalScroll>
          <D1HorizontalScroll align="right" data-testid="hs-test-align-right">
            <template #default="{ classItem }">
              <div :class="classItem">Right</div>
            </template>
          </D1HorizontalScroll>
          <D1HorizontalScroll align="block" data-testid="hs-test-align-block">
            <template #default="{ classItem }">
              <div :class="classItem">Block</div>
            </template>
          </D1HorizontalScroll>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="hs-test-align-left"]`),n=e.querySelector(`[data-testid="hs-test-align-center"]`),r=e.querySelector(`[data-testid="hs-test-align-right"]`),i=e.querySelector(`[data-testid="hs-test-align-block"]`);await T(t).toHaveClass(`d1-horizontalScroll--align--left`),await T(t).toHaveClass(`d1-horizontalScroll--bleed`),await T(n).toHaveClass(`d1-horizontalScroll--align--center`),await T(n).not.toHaveClass(`d1-horizontalScroll--bleed`),await T(r).toHaveClass(`d1-horizontalScroll--align--right`),await T(i).toHaveClass(`d1-horizontalScroll--align--block`)}},P=[`HorizontalScroll`,`HorizontalScrollBasic`,`HorizontalScrollTestTagsAndExpose`,`HorizontalScrollTestAlignAndBleed`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1HorizontalScroll },
    setup: () => ({ args }),
    template: \`
      <D1HorizontalScroll v-bind="args">
      <template #default="{ classItem }">
        <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.94 0.06 25);">Item 1</div>
        <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.95 0.06 50);">Item 2</div>
        <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.96 0.07 70);">Item 3</div>
        <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.97 0.08 85);">Item 4</div>
        <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.96 0.08 110);">Item 5</div>
        <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.95 0.07 140);">Item 6</div>
        <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.95 0.06 160);">Item 7</div>
        <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.94 0.05 175);">Item 8</div>
      </template>
    </D1HorizontalScroll>
    \`
  }),
  play: async ({ canvasElement }) => {
    const container = canvasElement.querySelector('.d1-horizontalScroll')
    await expect(container).toBeInTheDocument()
    const items = canvasElement.querySelectorAll('.d1-horizontalScroll__item')
    await expect(items.length).toBe(8)
  }
  // :story-main [!] System label / Системная метка
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Базовое использование',
  render: () => ({
    components: { D1HorizontalScroll },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1HorizontalScroll>
            <template #default="{ classItem }">
              <div class="wiki-storybook-flex-center" :class="classItem" style="height: 128px; background: oklch(0.93 0.08 305);">Item 1</div>
              <div class="wiki-storybook-flex-center" :class="classItem" style="height: 128px; background: oklch(0.93 0.08 325);">Item 2</div>
              <div class="wiki-storybook-flex-center" :class="classItem" style="height: 128px; background: oklch(0.93 0.08 345);">Item 3</div>
            </template>
          </D1HorizontalScroll>

          <D1HorizontalScroll>
            <template #default="{ classItem, classItemSelected }">
              <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.94 0.06 25);">Item 1</div>
              <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.95 0.06 50);">Item 2</div>
              <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.96 0.07 70);">Item 3</div>
              <div class="wiki-storybook-flex-center" :class="[classItem, classItemSelected]" style="width: 256px; height: 128px; background: oklch(0.97 0.08 85);">Item 4</div>
              <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.96 0.08 110);">Item 5</div>
              <div class="wiki-storybook-flex-center" :class="classItem" style="width: 256px; height: 128px; background: oklch(0.95 0.07 140);">Item 6</div>
            </template>
          </D1HorizontalScroll>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const containers = canvasElement.querySelectorAll('.d1-horizontalScroll')
    await expect(containers.length).toBe(2)
    const selectedItem = canvasElement.querySelector('.d1-horizontalScroll__item--selected')
    await expect(selectedItem).toBeInTheDocument()
    await expect(selectedItem).toHaveTextContent('Item 4')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Теги, привязки слота и expose API',
  render: () => ({
    components: { D1HorizontalScroll },
    setup() {
      const scrollReference = ref<HorizontalScrollExpose | null>(null)
      const elementTag = ref<string>('')

      const inspectScroll = (): void => {
        scrollReference.value?.toSelected()
        elementTag.value = scrollReference.value?.getElement()?.tagName ?? ''
      }

      return {
        scrollReference,
        elementTag,
        inspectScroll
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="inspectScroll">
              Inspect and Scroll
            </button>
            <span data-testid="hs-expose-tag">{{ elementTag }}</span>
          </div>

          <D1HorizontalScroll
            ref="scrollReference"
            tag="nav"
            aria-label="Test scroll navigation"
            data-testid="hs-test-nav"
          >
            <template #default="{ binds, classItemSelected }">
              <div v-bind="binds" style="min-width: 240px;">First</div>
              <div v-bind="binds" :class="classItemSelected" style="min-width: 240px;">Selected</div>
            </template>
          </D1HorizontalScroll>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const navElement = canvasElement.querySelector('[data-testid="hs-test-nav"]')
    await expect(navElement?.tagName).toBe('NAV')
    await expect(navElement).toHaveAttribute('aria-label', 'Test scroll navigation')
    await expect(navElement?.querySelectorAll('.d1-horizontalScroll__item').length).toBe(2)

    await step('Call expose toSelected and getElement via button', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Inspect and Scroll' }))
      await waitFor(async () => {
        await expect(canvas.getByTestId('hs-expose-tag')).toHaveTextContent('NAV')
      })
    })
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Варианты align и состояния bleed',
  render: () => ({
    components: { D1HorizontalScroll },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1HorizontalScroll align="left" :bleed="true" data-testid="hs-test-align-left">
            <template #default="{ classItem }">
              <div :class="classItem">Left</div>
            </template>
          </D1HorizontalScroll>
          <D1HorizontalScroll align="center" :bleed="false" data-testid="hs-test-align-center">
            <template #default="{ classItem }">
              <div :class="classItem">Center</div>
            </template>
          </D1HorizontalScroll>
          <D1HorizontalScroll align="right" data-testid="hs-test-align-right">
            <template #default="{ classItem }">
              <div :class="classItem">Right</div>
            </template>
          </D1HorizontalScroll>
          <D1HorizontalScroll align="block" data-testid="hs-test-align-block">
            <template #default="{ classItem }">
              <div :class="classItem">Block</div>
            </template>
          </D1HorizontalScroll>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const leftElement = canvasElement.querySelector('[data-testid="hs-test-align-left"]')
    const centerElement = canvasElement.querySelector('[data-testid="hs-test-align-center"]')
    const rightElement = canvasElement.querySelector('[data-testid="hs-test-align-right"]')
    const blockElement = canvasElement.querySelector('[data-testid="hs-test-align-block"]')

    await expect(leftElement).toHaveClass('d1-horizontalScroll--align--left')
    await expect(leftElement).toHaveClass('d1-horizontalScroll--bleed')

    await expect(centerElement).toHaveClass('d1-horizontalScroll--align--center')
    await expect(centerElement).not.toHaveClass('d1-horizontalScroll--bleed')

    await expect(rightElement).toHaveClass('d1-horizontalScroll--align--right')
    await expect(blockElement).toHaveClass('d1-horizontalScroll--align--block')
  }
}`,...N.parameters?.docs?.source}}}})))()}export{S as a,F as i,A as n,C as o,j as r,w as t};