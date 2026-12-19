import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{A as n,En as r,Rn as i,Tn as a,at as o,bn as s,f as c,gn as l,mn as u,s as d,vn as f,vr as ee,y as te,yr as ne}from"./iframe-DVSrIVEG.js";import{t as p}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{n as m,t as re}from"./AriaStaticInclude-D7s6W4Gc-Cjrwkz9r.js";import{n as ie,t as h}from"./SkeletonInclude-CZnE6LyT-CzNBgJUs.js";import{n as ae,t as oe}from"./EventClickInclude-BsREgudw-DqHsrNYl.js";import{a as g,o as se}from"./D1Image-BLp3Hu1M.js";import{n as ce,t as le}from"./Image-D-vSlNal.js";import{d as _,f as v,l as y,n as ue,o as b,s as x,t as S}from"./wiki-DjMatuzr.js";import{n as de,t as et}from"./D1Skeleton-F1XB6x8C.js";var C,w,T,E;function D(){return(D=e((()=>{c(),re(),ae(),se(),ie(),u(),C=class{props;constructor(e){this.props=e}get aria(){let e=this.role,t={...m.role(e),...m.label(this.label)};return e&&e!==`link`&&Object.assign(t,m.roledescription(`slide`)),this.isHidden()&&Object.assign(t,m.hidden()),t}get label(){let{ariaLabel:e,slide:t,total:n}=this.props;if(e?.trim())return e;if(!(o(t)||String(t).trim()===``))return!o(n)&&String(n).trim()!==``?`${t} / ${n}`:String(t)}get role(){if(this.props.role)return this.props.role;if(this.tag!==`a`)return`group`}get slide(){return this.props.slide}get tag(){return this.props.tag?this.props.tag:this.props.to||this.props.href?`a`:`div`}isHidden(){return!(!this.props.hideUnselected||this.isSelected())}isSelected(){return!!this.props.selected}},w=class extends te{constructorItems={data:{item:C,parameters:()=>[this.props]},event:{item:oe,parameters:()=>[this.props,void 0,this.emits]},image:{item:g,canCreate:()=>g.is(this.props),parameters:()=>[this.props,this.naming,this.components,this.emits]},skeleton:{item:h,canCreate:()=>h.is(this.props),parameters:()=>[this.props,this.naming,[`classBackground`]]}};get binds(){let e=this.i(`event`),t=this.i(`data`),n={...this.props.click?e.binds:e.href,...t.aria};return t.isHidden()&&(n.tabindex=-1,n.inert=!0),this.props.value!==void 0&&(n[`data-value`]=this.props.value),n}get classes(){return this.callInstance(`skeleton`,e=>e.classes,{})}get slotData(){let e=this.i(`data`);return{selected:e.isSelected(),slide:e.slide}}},T=class extends d{item;constructor(e,t,n,r=w){super(e,t,n),this.item=new r(this.props,this.element,this.naming,this.components,this.slots,this.emits)}initExpose(){return{isSelected:()=>this.item.i(`data`).isSelected(),getSlide:()=>this.item.i(`data`).slide,...this.item.i(`event`).expose}}initClasses(){return{main:this.item.classes,body:this.naming.getSubClass(`body`),image:this.naming.getSubClass(`image`)}}initStyles(){return{}}initRender(){let e=[...this.item.callInstance(`image`,e=>e.render(),[])];return this.initSlot(`default`,e,this.item.slotData),s(this.item.i(`data`).tag,r(this.getAttrs(),this.item.binds,{ref:this.element,class:this.classes?.value.main,style:this.styles?.value}),e)}},E={snap:`start`}})))()}var O,k;function A(){return(A=e((()=>{D(),O={snap:[`start`,`center`,`end`,`none`]},k={...E,snap:`start`}})))()}var j;function M(){return(M=e((()=>{u(),c(),D(),ce(),A(),j=f({name:`D1CarouselItem`,inheritAttrs:!1,__name:`D1CarouselItem`,props:a({image:{},imageAttrs:{},to:{},href:{},value:{},detail:{},index:{},isSkeleton:{type:Boolean},ariaLabel:{},role:{},slide:{},total:{},hideUnselected:{type:Boolean},click:{type:Boolean},tag:{},selected:{type:Boolean},snap:{}},k),emits:[`load`,`click`,`clickLite`],setup(e,{expose:t,emit:r}){let i=r,a=e,o=l(()=>({main:{"d1-carouselItem":!0,"d1-carouselItem--selected":a.selected,[`d1-carouselItem--snap--${a.snap}`]:n(O.snap,a.snap)}})),s=l(()=>({})),c=new T(`d1.carouselItem`,a,{emits:i,classes:o,styles:s,components:{image:le}}),u=c.render();return t(c.expose()),u}})})))()}var N;function P(){return(P=e((()=>{M(),N=j})))()}var F,I,L,R;function z(){return(z=e((()=>{S(),A(),F=[{name:`ariaLabel`,type:`string`},{name:`click`,type:`boolean`},{name:`detail`,type:`Record<string, any>`},{name:`hideUnselected`,type:`boolean`},{name:`href`,type:`string`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`index`,type:`string | number`},{name:`isSkeleton`,type:`boolean`},{name:`role`,type:`string`},{name:`selected`,type:`boolean`},{name:`slide`,type:`string | number`},{name:`snap`,type:`string`,option:[`start`,`center`,`end`,`none`]},{name:`tag`,type:`string`},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`total`,type:`string | number`},{name:`value`,type:`EventClickValue['value']`}],I=[{name:`default`,description:`Default slot for slide content / Слот по умолчанию для содержимого слайда`,properties:[{name:`props`,type:`((props: CarouselItemSlotDefault) => VNode<RendererNode, RendererElement, { [key: string]: any; }>[]) | undefined`}]}],L=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`load`,description:`Event for the loaded source, including browser-selected responsive candidates / Событие загрузки источника, включая выбранные браузером адаптивные варианты`,properties:[{name:`image`,type:`ImageEventData`}]}],R={component:`CarouselItem`,props:F,slots:I,events:L,defaults:k,wikiDesign:ue}})))()}var B;function V(){return(V=e((()=>{v(),b(),z(),B=new _(R.component,R.props,R.defaults,R.wikiDesign,x,p)})))()}var tt=t({CarouselItem:()=>K,CarouselItemSkeleton:()=>J,CarouselItemSlot:()=>q,CarouselItemTestEventsAndExpose:()=>X,CarouselItemTestLinksAndVisibility:()=>Z,CarouselItemTestSnapAndImage:()=>Y,__namedExportsOrder:()=>Q,default:()=>G}),H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{ee(),P(),V(),de(),u(),b(),ne(),{expect:H,within:U,userEvent:W}=__STORYBOOK_MODULE_TEST__,G={title:`Ui/CarouselItem`,component:N,parameters:{design:`d1`,docs:{description:{component:B.getDescription()}}},argTypes:B.getWiki(),args:B.getValues()},K={render:e=>({components:{D1CarouselItem:N},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--widescreen">
      <D1CarouselItem v-bind="args" />
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-carouselItem`);await H(t).toBeInTheDocument(),await H(t).toHaveAttribute(`role`,`group`),await H(t).toHaveAttribute(`aria-roledescription`,`slide`)}},q={name:`Использование слотов`,render:()=>({components:{D1CarouselItem:N},template:`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen">
          <D1CarouselItem data-testid="ci-slot" :slide="1" :total="3" selected>
            <template #default="{ selected, slide }">
              <span>Slide {{ slide }} ({{ selected ? 'active' : 'inactive' }})</span>
            </template>
          </D1CarouselItem>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="ci-slot"]`);await H(t).toBeInTheDocument(),await H(t).toHaveTextContent(`Slide 1 (active)`),await H(t).toHaveAttribute(`aria-label`,`1 / 3`)}},J={name:`Состояние скелетона`,render:()=>({components:{D1CarouselItem:N,D1Skeleton:et},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1CarouselItem data-testid="ci-skeleton" isSkeleton />
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="ci-skeleton"]`);await H(t).toBeInTheDocument()}},Y={name:`Тест: Выравнивание snap, изображение, кастомный тег и ARIA`,render:()=>({components:{D1CarouselItem:N},setup(){return{image1:y}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <D1CarouselItem data-testid="ci-snap-start" snap="start" selected :image="image1" :image-attrs="{ alt: 'Hero image' }" :slide="0" :total="4" :value="0" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <D1CarouselItem data-testid="ci-snap-center" snap="center" tag="article" role="listitem" aria-label="Custom slide" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <D1CarouselItem data-testid="ci-snap-end" snap="end" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <D1CarouselItem data-testid="ci-snap-none" snap="none" />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="ci-snap-start"]`),n=e.querySelector(`[data-testid="ci-snap-center"]`),r=e.querySelector(`[data-testid="ci-snap-end"]`),i=e.querySelector(`[data-testid="ci-snap-none"]`);await H(t).toHaveClass(`d1-carouselItem--selected`),await H(t).toHaveClass(`d1-carouselItem--snap--start`),await H(t).toHaveAttribute(`aria-label`,`0 / 4`),await H(t).toHaveAttribute(`data-value`,`0`),await H(t?.querySelector(`.d1-carouselItem__image`)).toBeInTheDocument(),await H(n?.tagName).toBe(`ARTICLE`),await H(n).toHaveClass(`d1-carouselItem--snap--center`),await H(n).toHaveAttribute(`role`,`listitem`),await H(n).toHaveAttribute(`aria-label`,`Custom slide`),await H(r).toHaveClass(`d1-carouselItem--snap--end`),await H(i).toHaveClass(`d1-carouselItem--snap--none`)}},X={name:`Тест: События клика и публичный API (expose)`,render:()=>({components:{D1CarouselItem:N},setup(){let e=i(),t=i(!1),n=i(0),r=i(`none`),a=i(``);return{itemRef:e,eventsEnabled:t,clickCount:n,clickedValue:r,exposeResult:a,onClickLite:e=>{r.value=e?.value},readExpose:()=>{e.value&&(a.value=JSON.stringify({selected:e.value.isSelected(),slide:e.value.getSlide(),value:e.value.getValue?.(),detail:e.value.getDetail?.()}))}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1CarouselItem
              ref="itemRef"
              data-testid="ci-events"
              :slide="3"
              :total="6"
              selected
              :click="eventsEnabled"
              tabindex="0"
              value="slide-three"
              :detail="{ source: 'test' }"
              @click="clickCount++"
              @click-lite="onClickLite"
            >
              <span>Clickable slide</span>
            </D1CarouselItem>
          </div>
          <button data-testid="ci-enable-events" class="wiki-storybook-button" @click="eventsEnabled = true">Enable events</button>
          <button data-testid="ci-read-expose" class="wiki-storybook-button" @click="readExpose">Read Expose</button>
          <output data-testid="ci-click-count">{{ clickCount }}</output>
          <output data-testid="ci-clicked-value">{{ String(clickedValue) }}</output>
          <output data-testid="ci-expose-result">{{ exposeResult }}</output>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e),n=t.getByTestId(`ci-events`);await W.click(n),await H(t.getByTestId(`ci-click-count`)).toHaveTextContent(`0`),await H(t.getByTestId(`ci-clicked-value`)).toHaveTextContent(`none`),await W.click(t.getByRole(`button`,{name:`Enable events`})),await W.click(n),await W.keyboard(`{Enter}`),await H(t.getByTestId(`ci-click-count`)).toHaveTextContent(`2`),await H(t.getByTestId(`ci-clicked-value`)).toHaveTextContent(`slide-three`),await W.click(t.getByRole(`button`,{name:`Read Expose`})),await H(t.getByTestId(`ci-expose-result`)).toHaveTextContent(`{"selected":true,"slide":3,"value":"slide-three","detail":{"source":"test"}}`)}},Z={name:`Тест: Нативные ссылки и видимость`,render:()=>({components:{D1CarouselItem:N},setup(){return{selected:i(!1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1CarouselItem href="#carousel-details" aria-label="Carousel details" :index="2">
            <span>Read details</span>
          </D1CarouselItem>
          <D1CarouselItem tag="a" data-testid="ci-anchor-placeholder">Pending destination</D1CarouselItem>
          <D1CarouselItem :selected="selected" hide-unselected tabindex="0" data-testid="ci-hidden-slide">
            <button type="button">Slide action</button>
          </D1CarouselItem>
          <button type="button" @click="selected = !selected">Toggle selection</button>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=U(e),n=t.getByRole(`link`,{name:`Carousel details`});await H(n).toHaveAttribute(`href`,`#carousel-details`),await H(n).not.toHaveAttribute(`role`),await H(n).not.toHaveAttribute(`aria-roledescription`);let r=t.getByTestId(`ci-anchor-placeholder`);await H(r.tagName).toBe(`A`),await H(r).not.toHaveAttribute(`href`),await H(r).not.toHaveAttribute(`role`),await H(r).not.toHaveAttribute(`aria-roledescription`);let i=t.getByTestId(`ci-hidden-slide`),a=t.getByRole(`button`,{name:`Toggle selection`});await H(i).toHaveAttribute(`aria-hidden`,`true`),await H(i).toHaveAttribute(`inert`),await H(i).toHaveAttribute(`tabindex`,`-1`),await W.click(a),await H(i).not.toHaveAttribute(`aria-hidden`),await H(i).not.toHaveAttribute(`inert`),await H(i).toHaveAttribute(`tabindex`,`0`),await H(t.getByRole(`button`,{name:`Slide action`})).toBeInTheDocument()}},Q=[`CarouselItem`,`CarouselItemSlot`,`CarouselItemSkeleton`,`CarouselItemTestSnapAndImage`,`CarouselItemTestEventsAndExpose`,`CarouselItemTestLinksAndVisibility`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CarouselItem },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-item wiki-storybook-item--widescreen">
      <D1CarouselItem v-bind="args" />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const slideElement = canvasElement.querySelector('.d1-carouselItem')
    await expect(slideElement).toBeInTheDocument()
    await expect(slideElement).toHaveAttribute('role', 'group')
    await expect(slideElement).toHaveAttribute('aria-roledescription', 'slide')
  }
  // :story-main [!] System label / Системная метка
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1CarouselItem },
    template: \`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen">
          <D1CarouselItem data-testid="ci-slot" :slide="1" :total="3" selected>
            <template #default="{ selected, slide }">
              <span>Slide {{ slide }} ({{ selected ? 'active' : 'inactive' }})</span>
            </template>
          </D1CarouselItem>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const slideElement = canvasElement.querySelector('[data-testid="ci-slot"]')
    await expect(slideElement).toBeInTheDocument()
    await expect(slideElement).toHaveTextContent('Slide 1 (active)')
    await expect(slideElement).toHaveAttribute('aria-label', '1 / 3')
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Состояние скелетона',
  render: () => ({
    components: { D1CarouselItem, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1CarouselItem data-testid="ci-skeleton" isSkeleton />
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const slideElement = canvasElement.querySelector('[data-testid="ci-skeleton"]')
    await expect(slideElement).toBeInTheDocument()
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Выравнивание snap, изображение, кастомный тег и ARIA',
  render: () => ({
    components: { D1CarouselItem },
    setup() {
      return { image1 }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <D1CarouselItem data-testid="ci-snap-start" snap="start" selected :image="image1" :image-attrs="{ alt: 'Hero image' }" :slide="0" :total="4" :value="0" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <D1CarouselItem data-testid="ci-snap-center" snap="center" tag="article" role="listitem" aria-label="Custom slide" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <D1CarouselItem data-testid="ci-snap-end" snap="end" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <D1CarouselItem data-testid="ci-snap-none" snap="none" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const startElement = canvasElement.querySelector('[data-testid="ci-snap-start"]')
    const centerElement = canvasElement.querySelector('[data-testid="ci-snap-center"]')
    const endElement = canvasElement.querySelector('[data-testid="ci-snap-end"]')
    const noneElement = canvasElement.querySelector('[data-testid="ci-snap-none"]')

    await expect(startElement).toHaveClass('d1-carouselItem--selected')
    await expect(startElement).toHaveClass('d1-carouselItem--snap--start')
    await expect(startElement).toHaveAttribute('aria-label', '0 / 4')
    await expect(startElement).toHaveAttribute('data-value', '0')
    await expect(startElement?.querySelector('.d1-carouselItem__image')).toBeInTheDocument()

    await expect(centerElement?.tagName).toBe('ARTICLE')
    await expect(centerElement).toHaveClass('d1-carouselItem--snap--center')
    await expect(centerElement).toHaveAttribute('role', 'listitem')
    await expect(centerElement).toHaveAttribute('aria-label', 'Custom slide')

    await expect(endElement).toHaveClass('d1-carouselItem--snap--end')
    await expect(noneElement).toHaveClass('d1-carouselItem--snap--none')
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: События клика и публичный API (expose)',
  render: () => ({
    components: { D1CarouselItem },
    setup() {
      const itemRef = ref<CarouselItemExpose>()
      const eventsEnabled = ref(false)
      const clickCount = ref(0)
      const clickedValue = ref<unknown>('none')
      const exposeResult = ref<string>('')
      const onClickLite = (payload: { value?: unknown }) => {
        clickedValue.value = payload?.value
      }
      const readExpose = () => {
        if (!itemRef.value) {
          return
        }
        exposeResult.value = JSON.stringify({
          selected: itemRef.value.isSelected(),
          slide: itemRef.value.getSlide(),
          value: itemRef.value.getValue?.(),
          detail: itemRef.value.getDetail?.()
        })
      }
      return { itemRef, eventsEnabled, clickCount, clickedValue, exposeResult, onClickLite, readExpose }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1CarouselItem
              ref="itemRef"
              data-testid="ci-events"
              :slide="3"
              :total="6"
              selected
              :click="eventsEnabled"
              tabindex="0"
              value="slide-three"
              :detail="{ source: 'test' }"
              @click="clickCount++"
              @click-lite="onClickLite"
            >
              <span>Clickable slide</span>
            </D1CarouselItem>
          </div>
          <button data-testid="ci-enable-events" class="wiki-storybook-button" @click="eventsEnabled = true">Enable events</button>
          <button data-testid="ci-read-expose" class="wiki-storybook-button" @click="readExpose">Read Expose</button>
          <output data-testid="ci-click-count">{{ clickCount }}</output>
          <output data-testid="ci-clicked-value">{{ String(clickedValue) }}</output>
          <output data-testid="ci-expose-result">{{ exposeResult }}</output>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const slideElement = canvas.getByTestId('ci-events')
    await userEvent.click(slideElement)
    await expect(canvas.getByTestId('ci-click-count')).toHaveTextContent('0')
    await expect(canvas.getByTestId('ci-clicked-value')).toHaveTextContent('none')
    await userEvent.click(canvas.getByRole('button', { name: 'Enable events' }))
    await userEvent.click(slideElement)
    await userEvent.keyboard('{Enter}')
    await expect(canvas.getByTestId('ci-click-count')).toHaveTextContent('2')
    await expect(canvas.getByTestId('ci-clicked-value')).toHaveTextContent('slide-three')
    await userEvent.click(canvas.getByRole('button', { name: 'Read Expose' }))
    await expect(canvas.getByTestId('ci-expose-result')).toHaveTextContent('{"selected":true,"slide":3,"value":"slide-three","detail":{"source":"test"}}')
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Нативные ссылки и видимость',
  render: () => ({
    components: { D1CarouselItem },
    setup() {
      const selected = ref(false)
      return { selected }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1CarouselItem href="#carousel-details" aria-label="Carousel details" :index="2">
            <span>Read details</span>
          </D1CarouselItem>
          <D1CarouselItem tag="a" data-testid="ci-anchor-placeholder">Pending destination</D1CarouselItem>
          <D1CarouselItem :selected="selected" hide-unselected tabindex="0" data-testid="ci-hidden-slide">
            <button type="button">Slide action</button>
          </D1CarouselItem>
          <button type="button" @click="selected = !selected">Toggle selection</button>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const link = canvas.getByRole('link', { name: 'Carousel details' })
    await expect(link).toHaveAttribute('href', '#carousel-details')
    await expect(link).not.toHaveAttribute('role')
    await expect(link).not.toHaveAttribute('aria-roledescription')

    const placeholder = canvas.getByTestId('ci-anchor-placeholder')
    await expect(placeholder.tagName).toBe('A')
    await expect(placeholder).not.toHaveAttribute('href')
    await expect(placeholder).not.toHaveAttribute('role')
    await expect(placeholder).not.toHaveAttribute('aria-roledescription')

    const slideElement = canvas.getByTestId('ci-hidden-slide')
    const toggle = canvas.getByRole('button', { name: 'Toggle selection' })
    await expect(slideElement).toHaveAttribute('aria-hidden', 'true')
    await expect(slideElement).toHaveAttribute('inert')
    await expect(slideElement).toHaveAttribute('tabindex', '-1')
    await userEvent.click(toggle)
    await expect(slideElement).not.toHaveAttribute('aria-hidden')
    await expect(slideElement).not.toHaveAttribute('inert')
    await expect(slideElement).toHaveAttribute('tabindex', '0')
    await expect(canvas.getByRole('button', { name: 'Slide action' })).toBeInTheDocument()
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,tt as i,J as n,B as o,q as r,V as s,K as t};