import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,En as r,Rn as i,Tn as a,bn as o,f as s,gn as c,mn as l,s as u,vn as d,vr as f,y as p,yr as m}from"./iframe-DVSrIVEG.js";import{t as h}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as g,f as _,n as v,o as y,s as b,t as x}from"./wiki-DjMatuzr.js";var S,C,w;function T(){return(T=e((()=>{s(),l(),S=class extends p{constructorItems={}},C={base:`1`},w=class extends u{item;constructor(e,t,n,r=S){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return{}}initClasses(){return{main:{}}}initStyles(){return{}}initRender(){return o(`div`,r(this.getAttrs(),{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),this.initSlot(`default`))}}})))()}var E,D;function O(){return(O=e((()=>{T(),E={base:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`],align:[`center`,`top`,`bottom`,`stretch`,`baseline`,`start`,`end`],sm:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`],md:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`],lg:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`],xl:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`],xl2:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`]},D={...C}})))()}var k;function A(){return(A=e((()=>{l(),s(),T(),O(),k=d({name:`D1GridItem`,inheritAttrs:!1,__name:`D1GridItem`,props:a({base:{},align:{},sm:{},md:{},lg:{},xl:{},xl2:{}},D),setup(e,{expose:t,emit:r}){let i=r,a=e,o=c(()=>({main:{"d1-gridItem":!0,[`d1-gridItem--base--${a.base}`]:n(E.base,a.base),[`d1-gridItem--align--${a.align}`]:n(E.align,a.align),[`d1-gridItem--sm--${a.sm}`]:n(E.sm,a.sm),[`d1-gridItem--md--${a.md}`]:n(E.md,a.md),[`d1-gridItem--lg--${a.lg}`]:n(E.lg,a.lg),[`d1-gridItem--xl--${a.xl}`]:n(E.xl,a.xl),[`d1-gridItem--xl2--${a.xl2}`]:n(E.xl2,a.xl2)}})),s=c(()=>({})),l=new w(`d1.gridItem`,a,{emits:i,classes:o,styles:s}),u=l.render();return t(l.expose()),u}})})))()}var j;function M(){return(M=e((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=e((()=>{x(),O(),N=[{name:`align`,type:`string`,option:[`center`,`top`,`bottom`,`stretch`,`baseline`,`start`,`end`]},{name:`base`,type:`string`,option:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`]},{name:`lg`,type:`string`,option:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`]},{name:`md`,type:`string`,option:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`]},{name:`sm`,type:`string`,option:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`]},{name:`xl`,type:`string`,option:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`]},{name:`xl2`,type:`string`,option:[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`]}],P=[{name:`default`,description:`Slot for default grid item content / Слот для основного содержимого элемента сетки`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],F=[],I={component:`GridItem`,props:N,slots:P,events:F,defaults:D,wikiDesign:v}})))()}var R;function z(){return(z=e((()=>{_(),y(),L(),R=new g(I.component,I.props,I.defaults,I.wikiDesign,b,h)})))()}var B=t({GridItem:()=>G,GridItemBasic:()=>K,GridItemTestAlign:()=>J,GridItemTestBase:()=>q,GridItemTestInteractiveAndAttrs:()=>Y,__namedExportsOrder:()=>X,default:()=>W}),V,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{f(),M(),z(),l(),m(),{expect:V,within:H,userEvent:U}=__STORYBOOK_MODULE_TEST__,W={title:`Ui/GridItem`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},G={render:e=>({components:{D1GridItem:j},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-group">
      <D1GridItem v-bind="args">
        <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm"/>
      </D1GridItem>
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-gridItem`);await V(t).toBeInTheDocument(),await V(t?.tagName).toBe(`DIV`)}},K={name:`Ширина в колонках (base)`,render:()=>({components:{D1GridItem:j},template:`
        
        <div class="wiki-storybook-group">
          <D1GridItem base="6">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm">base="6"</div>
          </D1GridItem>
          <D1GridItem base="6">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm">base="6"</div>
          </D1GridItem>
          <D1GridItem base="4">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red wiki-storybook-dummy--size--sm">base="4"</div>
          </D1GridItem>
          <D1GridItem base="8">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--green wiki-storybook-dummy--size--sm">base="8"</div>
          </D1GridItem>
          <D1GridItem base="12">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--size--sm">base="12"</div>
          </D1GridItem>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-gridItem`);await V(t.length).toBe(5),await V(t[0]).toHaveClass(`d1-gridItem--base--6`),await V(t[1]).toHaveClass(`d1-gridItem--base--6`),await V(t[2]).toHaveClass(`d1-gridItem--base--4`),await V(t[3]).toHaveClass(`d1-gridItem--base--8`),await V(t[4]).toHaveClass(`d1-gridItem--base--12`)}},q={name:`Тест: Значение по умолчанию и все варианты ширины колонок base (от 1 до 12)`,render:()=>({components:{D1GridItem:j},template:`
        
        <div class="wiki-storybook-group">
          <D1GridItem data-testid="grid-item-default">
            <div class="wiki-storybook-dummy">default</div>
          </D1GridItem>
          <D1GridItem base="1">
            <div class="wiki-storybook-dummy">1</div>
          </D1GridItem>
          <D1GridItem base="2">
            <div class="wiki-storybook-dummy">2</div>
          </D1GridItem>
          <D1GridItem base="3">
            <div class="wiki-storybook-dummy">3</div>
          </D1GridItem>
          <D1GridItem base="4">
            <div class="wiki-storybook-dummy">4</div>
          </D1GridItem>
          <D1GridItem base="5">
            <div class="wiki-storybook-dummy">5</div>
          </D1GridItem>
          <D1GridItem base="6">
            <div class="wiki-storybook-dummy">6</div>
          </D1GridItem>
          <D1GridItem base="7">
            <div class="wiki-storybook-dummy">7</div>
          </D1GridItem>
          <D1GridItem base="8">
            <div class="wiki-storybook-dummy">8</div>
          </D1GridItem>
          <D1GridItem base="9">
            <div class="wiki-storybook-dummy">9</div>
          </D1GridItem>
          <D1GridItem base="10">
            <div class="wiki-storybook-dummy">10</div>
          </D1GridItem>
          <D1GridItem base="11">
            <div class="wiki-storybook-dummy">11</div>
          </D1GridItem>
          <D1GridItem base="12">
            <div class="wiki-storybook-dummy">12</div>
          </D1GridItem>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-gridItem`);await V(t.length).toBe(13),await V(t[0].tagName).toBe(`DIV`),await V(t[0]).toHaveClass(`d1-gridItem--base--1`),await V(t[0]).toHaveTextContent(`default`);let n=[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`10`,`11`,`12`];for(let e=0;e<n.length;e++){let r=n[e],i=t[e+1];await V(i.tagName).toBe(`DIV`),await V(i).toHaveClass(`d1-gridItem--base--`+r),await V(i).toHaveTextContent(r)}}},J={name:`Тест: Все варианты выравнивания align`,render:()=>({components:{D1GridItem:j},template:`
        
        <div class="wiki-storybook-group" style="grid-auto-rows: 96px;">
          <D1GridItem base="4" align="center">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue">center</div>
          </D1GridItem>
          <D1GridItem base="4" align="top">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue">top</div>
          </D1GridItem>
          <D1GridItem base="4" align="bottom">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue">bottom</div>
          </D1GridItem>
          <D1GridItem base="4" align="stretch">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red" style="height: 100%;">stretch</div>
          </D1GridItem>
          <D1GridItem base="4" align="baseline">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--green">baseline</div>
          </D1GridItem>
          <D1GridItem base="4" align="start">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--green">start</div>
          </D1GridItem>
          <D1GridItem base="4" align="end">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--green">end</div>
          </D1GridItem>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-gridItem`);await V(t.length).toBe(7);let n=[`center`,`top`,`bottom`,`stretch`,`baseline`,`start`,`end`];for(let e=0;e<n.length;e++){let r=n[e],i=t[e];await V(i).toHaveClass(`d1-gridItem--base--4`),await V(i).toHaveClass(`d1-gridItem--align--`+r),await V(i).toHaveTextContent(r)}}},Y={name:`Тест: Интерактивное переключение base и align, пустой слот и слияние атрибутов`,render:()=>({components:{D1GridItem:j},setup(){let e=i(`4`),t=i(`start`),n=i(0);return{currentBase:e,currentAlign:t,clickedCount:n,switchBase:()=>{e.value=e.value===`4`?`8`:`12`},switchAlign:()=>{t.value=t.value===`start`?`center`:`end`},clearAlign:()=>{t.value=void 0},onItemClick:()=>{n.value+=1}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="switchBase">Switch Base</button>
            <button type="button" class="wiki-storybook-button" @click="switchAlign">Switch Align</button>
            <button type="button" class="wiki-storybook-button" @click="clearAlign">Clear Align</button>
            <span data-testid="grid-item-clicks">{{ clickedCount }}</span>
          </div>
          <div class="wiki-storybook-group" style="grid-auto-rows: 96px;">
            <D1GridItem
              data-testid="grid-item-interactive"
              role="gridcell"
              aria-label="Interactive grid cell"
              class="custom-grid-item-class"
              :base="currentBase"
              :align="currentAlign"
              @click="onItemClick"
            >
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue">Interactive cell</div>
            </D1GridItem>
            <D1GridItem
              data-testid="grid-item-empty"
              base="6"
              align="baseline"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=H(e),r=n.getByTestId(`grid-item-interactive`),i=n.getByTestId(`grid-item-empty`);await V(r).toHaveClass(`d1-gridItem`),await V(r).toHaveClass(`custom-grid-item-class`),await V(r).toHaveClass(`d1-gridItem--base--4`),await V(r).toHaveClass(`d1-gridItem--align--start`),await V(r).toHaveAttribute(`role`,`gridcell`),await V(r).toHaveAttribute(`aria-label`,`Interactive grid cell`),await V(i).toHaveClass(`d1-gridItem--base--6`),await V(i).toHaveClass(`d1-gridItem--align--baseline`),await V(i.innerHTML.trim()).toBe(``),await t(`Click interactive grid item to verify forwarded click listener`,async()=>{await U.click(r),await V(n.getByTestId(`grid-item-clicks`)).toHaveTextContent(`1`)}),await t(`Switch base column span dynamically`,async()=>{await U.click(n.getByRole(`button`,{name:`Switch Base`})),await V(r).toHaveClass(`d1-gridItem--base--8`),await V(r).not.toHaveClass(`d1-gridItem--base--4`)}),await t(`Switch align variant dynamically and then clear it`,async()=>{await U.click(n.getByRole(`button`,{name:`Switch Align`})),await V(r).toHaveClass(`d1-gridItem--align--center`),await V(r).not.toHaveClass(`d1-gridItem--align--start`),await U.click(n.getByRole(`button`,{name:`Clear Align`})),await V(r).not.toHaveClass(`d1-gridItem--align--center`)})}},X=[`GridItem`,`GridItemBasic`,`GridItemTestBase`,`GridItemTestAlign`,`GridItemTestInteractiveAndAttrs`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1GridItem },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-group">
      <D1GridItem v-bind="args">
        <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm"/>
      </D1GridItem>
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-gridItem')
    await expect(component).toBeInTheDocument()
    await expect(component?.tagName).toBe('DIV')
  }
  // :story-main [!] System label / Системная метка
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Ширина в колонках (base)',
  render: () => ({
    components: { D1GridItem },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1GridItem base="6">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm">base="6"</div>
          </D1GridItem>
          <D1GridItem base="6">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue wiki-storybook-dummy--size--sm">base="6"</div>
          </D1GridItem>
          <D1GridItem base="4">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red wiki-storybook-dummy--size--sm">base="4"</div>
          </D1GridItem>
          <D1GridItem base="8">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--green wiki-storybook-dummy--size--sm">base="8"</div>
          </D1GridItem>
          <D1GridItem base="12">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--size--sm">base="12"</div>
          </D1GridItem>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-gridItem')
    await expect(items.length).toBe(5)
    await expect(items[0]).toHaveClass('d1-gridItem--base--6')
    await expect(items[1]).toHaveClass('d1-gridItem--base--6')
    await expect(items[2]).toHaveClass('d1-gridItem--base--4')
    await expect(items[3]).toHaveClass('d1-gridItem--base--8')
    await expect(items[4]).toHaveClass('d1-gridItem--base--12')
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Значение по умолчанию и все варианты ширины колонок base (от 1 до 12)',
  render: () => ({
    components: { D1GridItem },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1GridItem data-testid="grid-item-default">
            <div class="wiki-storybook-dummy">default</div>
          </D1GridItem>
          <D1GridItem base="1">
            <div class="wiki-storybook-dummy">1</div>
          </D1GridItem>
          <D1GridItem base="2">
            <div class="wiki-storybook-dummy">2</div>
          </D1GridItem>
          <D1GridItem base="3">
            <div class="wiki-storybook-dummy">3</div>
          </D1GridItem>
          <D1GridItem base="4">
            <div class="wiki-storybook-dummy">4</div>
          </D1GridItem>
          <D1GridItem base="5">
            <div class="wiki-storybook-dummy">5</div>
          </D1GridItem>
          <D1GridItem base="6">
            <div class="wiki-storybook-dummy">6</div>
          </D1GridItem>
          <D1GridItem base="7">
            <div class="wiki-storybook-dummy">7</div>
          </D1GridItem>
          <D1GridItem base="8">
            <div class="wiki-storybook-dummy">8</div>
          </D1GridItem>
          <D1GridItem base="9">
            <div class="wiki-storybook-dummy">9</div>
          </D1GridItem>
          <D1GridItem base="10">
            <div class="wiki-storybook-dummy">10</div>
          </D1GridItem>
          <D1GridItem base="11">
            <div class="wiki-storybook-dummy">11</div>
          </D1GridItem>
          <D1GridItem base="12">
            <div class="wiki-storybook-dummy">12</div>
          </D1GridItem>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-gridItem')
    await expect(items.length).toBe(13)
    await expect(items[0].tagName).toBe('DIV')
    await expect(items[0]).toHaveClass('d1-gridItem--base--1')
    await expect(items[0]).toHaveTextContent('default')

    const baseList = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']
    for (let index = 0; index < baseList.length; index++) {
      const baseValue = baseList[index]
      const itemElement = items[index + 1]
      await expect(itemElement.tagName).toBe('DIV')
      await expect(itemElement).toHaveClass('d1-gridItem--base--' + baseValue)
      await expect(itemElement).toHaveTextContent(baseValue)
    }
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Все варианты выравнивания align',
  render: () => ({
    components: { D1GridItem },
    template: \`
        
        <div class="wiki-storybook-group" style="grid-auto-rows: 96px;">
          <D1GridItem base="4" align="center">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue">center</div>
          </D1GridItem>
          <D1GridItem base="4" align="top">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue">top</div>
          </D1GridItem>
          <D1GridItem base="4" align="bottom">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue">bottom</div>
          </D1GridItem>
          <D1GridItem base="4" align="stretch">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--red" style="height: 100%;">stretch</div>
          </D1GridItem>
          <D1GridItem base="4" align="baseline">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--green">baseline</div>
          </D1GridItem>
          <D1GridItem base="4" align="start">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--green">start</div>
          </D1GridItem>
          <D1GridItem base="4" align="end">
            <div class="wiki-storybook-dummy wiki-storybook-dummy--color--green">end</div>
          </D1GridItem>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-gridItem')
    await expect(items.length).toBe(7)

    const alignList = ['center', 'top', 'bottom', 'stretch', 'baseline', 'start', 'end']
    for (let index = 0; index < alignList.length; index++) {
      const alignValue = alignList[index]
      const itemElement = items[index]
      await expect(itemElement).toHaveClass('d1-gridItem--base--4')
      await expect(itemElement).toHaveClass('d1-gridItem--align--' + alignValue)
      await expect(itemElement).toHaveTextContent(alignValue)
    }
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Интерактивное переключение base и align, пустой слот и слияние атрибутов',
  render: () => ({
    components: { D1GridItem },
    setup() {
      const currentBase = ref<'4' | '8' | '12'>('4')
      const currentAlign = ref<'start' | 'center' | 'end' | undefined>('start')
      const clickedCount = ref(0)

      const switchBase = () => {
        currentBase.value = currentBase.value === '4' ? '8' : '12'
      }
      const switchAlign = () => {
        currentAlign.value = currentAlign.value === 'start' ? 'center' : 'end'
      }
      const clearAlign = () => {
        currentAlign.value = undefined
      }
      const onItemClick = () => {
        clickedCount.value += 1
      }

      return {
        currentBase,
        currentAlign,
        clickedCount,
        switchBase,
        switchAlign,
        clearAlign,
        onItemClick
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="switchBase">Switch Base</button>
            <button type="button" class="wiki-storybook-button" @click="switchAlign">Switch Align</button>
            <button type="button" class="wiki-storybook-button" @click="clearAlign">Clear Align</button>
            <span data-testid="grid-item-clicks">{{ clickedCount }}</span>
          </div>
          <div class="wiki-storybook-group" style="grid-auto-rows: 96px;">
            <D1GridItem
              data-testid="grid-item-interactive"
              role="gridcell"
              aria-label="Interactive grid cell"
              class="custom-grid-item-class"
              :base="currentBase"
              :align="currentAlign"
              @click="onItemClick"
            >
              <div class="wiki-storybook-dummy wiki-storybook-dummy--color--blue">Interactive cell</div>
            </D1GridItem>
            <D1GridItem
              data-testid="grid-item-empty"
              base="6"
              align="baseline"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const interactiveItem = canvas.getByTestId('grid-item-interactive')
    const emptyItem = canvas.getByTestId('grid-item-empty')

    await expect(interactiveItem).toHaveClass('d1-gridItem')
    await expect(interactiveItem).toHaveClass('custom-grid-item-class')
    await expect(interactiveItem).toHaveClass('d1-gridItem--base--4')
    await expect(interactiveItem).toHaveClass('d1-gridItem--align--start')
    await expect(interactiveItem).toHaveAttribute('role', 'gridcell')
    await expect(interactiveItem).toHaveAttribute('aria-label', 'Interactive grid cell')

    await expect(emptyItem).toHaveClass('d1-gridItem--base--6')
    await expect(emptyItem).toHaveClass('d1-gridItem--align--baseline')
    await expect(emptyItem.innerHTML.trim()).toBe('')

    await step('Click interactive grid item to verify forwarded click listener', async () => {
      await userEvent.click(interactiveItem)
      await expect(canvas.getByTestId('grid-item-clicks')).toHaveTextContent('1')
    })

    await step('Switch base column span dynamically', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Switch Base' }))
      await expect(interactiveItem).toHaveClass('d1-gridItem--base--8')
      await expect(interactiveItem).not.toHaveClass('d1-gridItem--base--4')
    })

    await step('Switch align variant dynamically and then clear it', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Switch Align' }))
      await expect(interactiveItem).toHaveClass('d1-gridItem--align--center')
      await expect(interactiveItem).not.toHaveClass('d1-gridItem--align--start')

      await userEvent.click(canvas.getByRole('button', { name: 'Clear Align' }))
      await expect(interactiveItem).not.toHaveClass('d1-gridItem--align--center')
    })
  }
}`,...Y.parameters?.docs?.source}}}})))()}export{R as a,Z as i,G as n,z as o,K as r,B as t};