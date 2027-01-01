import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as u,Vn as v,vi as g,yi as a}from"./iframe-iCmjGDZ9.js";import{t as c}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,l,n,o,s,t as p}from"./wiki-DYkaeY2K.js";import{n as m,t as h}from"./D1Skeleton-Th4b0LdO.js";import{i,n as _,r,t as y}from"./D1CarouselItem-BDBDBqVa.js";var b,x,S,C;function w(){return(w=e((()=>{p(),i(),b=[{name:`ariaLabel`,type:`string`},{name:`click`,type:`boolean`},{name:`detail`,type:`Record<string, any>`},{name:`hideUnselected`,type:`boolean`},{name:`href`,type:`string`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`index`,type:`string | number`},{name:`isSkeleton`,type:`boolean`},{name:`role`,type:`string`},{name:`selected`,type:`boolean`},{name:`slide`,type:`string | number`},{name:`snap`,type:`string`,option:[`start`,`center`,`end`,`none`]},{name:`tag`,type:`string`},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`total`,type:`string | number`},{name:`value`,type:`EventClickValue['value']`}],x=[{name:`default`,description:`Default slot for slide content / Слот по умолчанию для содержимого слайда`,properties:[{name:`props`,type:`(CarouselItemSlotDefault) | undefined`}]}],S=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`load`,description:`Event for the loaded source, including browser-selected responsive candidates / Событие загрузки источника, включая выбранные браузером адаптивные варианты`,properties:[{name:`image`,type:`ImageEventData`}]}],C={component:`CarouselItem`,props:b,slots:x,events:S,defaults:r,wikiDesign:n}})))()}var T;function E(){return(E=e((()=>{f(),o(),w(),T=new d(C.component,C.props,C.defaults,C.wikiDesign,s,c)})))()}var D=t({CarouselItem:()=>M,CarouselItemSkeleton:()=>P,CarouselItemSlot:()=>N,CarouselItemTestEventsAndExpose:()=>I,CarouselItemTestLinksAndVisibility:()=>L,CarouselItemTestSnapAndImage:()=>F,__namedExportsOrder:()=>R,default:()=>j}),O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{g(),_(),E(),m(),v(),o(),a(),{expect:O,within:k,userEvent:A}=__STORYBOOK_MODULE_TEST__,j={title:`Ui/CarouselItem`,component:y,parameters:{design:`d1`,docs:{description:{component:T.getDescription()}}},argTypes:T.getWiki(),args:T.getValues()},M={render:e=>({components:{D1CarouselItem:y},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--widescreen">
      <D1CarouselItem v-bind="args" />
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-carouselItem`);await O(t).toBeInTheDocument(),await O(t).toHaveAttribute(`role`,`group`),await O(t).toHaveAttribute(`aria-roledescription`,`slide`)}},N={name:`Использование слотов`,render:()=>({components:{D1CarouselItem:y},template:`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen">
          <D1CarouselItem data-testid="ci-slot" :slide="1" :total="3" selected>
            <template #default="{ selected, slide }">
              <span>Slide {{ slide }} ({{ selected ? 'active' : 'inactive' }})</span>
            </template>
          </D1CarouselItem>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="ci-slot"]`);await O(t).toBeInTheDocument(),await O(t).toHaveTextContent(`Slide 1 (active)`),await O(t).toHaveAttribute(`aria-label`,`1 / 3`)}},P={name:`Состояние скелетона`,render:()=>({components:{D1CarouselItem:y,D1Skeleton:h},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1CarouselItem data-testid="ci-skeleton" isSkeleton />
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="ci-skeleton"]`);await O(t).toBeInTheDocument()}},F={name:`Тест: Выравнивание snap, изображение, кастомный тег и ARIA`,render:()=>({components:{D1CarouselItem:y},setup(){return{image1:l}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="ci-snap-start"]`),u=e.querySelector(`[data-testid="ci-snap-center"]`),v=e.querySelector(`[data-testid="ci-snap-end"]`),g=e.querySelector(`[data-testid="ci-snap-none"]`);await O(t).toHaveClass(`d1-carouselItem--selected`),await O(t).toHaveClass(`d1-carouselItem--snap--start`),await O(t).toHaveAttribute(`aria-label`,`0 / 4`),await O(t).toHaveAttribute(`data-value`,`0`),await O(t?.querySelector(`.d1-carouselItem__image`)).toBeInTheDocument(),await O(u?.tagName).toBe(`ARTICLE`),await O(u).toHaveClass(`d1-carouselItem--snap--center`),await O(u).toHaveAttribute(`role`,`listitem`),await O(u).toHaveAttribute(`aria-label`,`Custom slide`),await O(v).toHaveClass(`d1-carouselItem--snap--end`),await O(g).toHaveClass(`d1-carouselItem--snap--none`)}},I={name:`Тест: События клика и публичный API (expose)`,render:()=>({components:{D1CarouselItem:y},setup(){let e=u(),t=u(!1),v=u(0),g=u(`none`),a=u(``);return{itemRef:e,eventsEnabled:t,clickCount:v,clickedValue:g,exposeResult:a,onClickLite:e=>{g.value=e?.value},readExpose:()=>{e.value&&(a.value=JSON.stringify({selected:e.value.isSelected(),slide:e.value.getSlide(),value:e.value.getValue?.(),detail:e.value.getDetail?.()}))}}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=k(e),u=t.getByTestId(`ci-events`);await A.click(u),await O(t.getByTestId(`ci-click-count`)).toHaveTextContent(`0`),await O(t.getByTestId(`ci-clicked-value`)).toHaveTextContent(`none`),await A.click(t.getByRole(`button`,{name:`Enable events`})),await A.click(u),await A.keyboard(`{Enter}`),await O(t.getByTestId(`ci-click-count`)).toHaveTextContent(`2`),await O(t.getByTestId(`ci-clicked-value`)).toHaveTextContent(`slide-three`),await A.click(t.getByRole(`button`,{name:`Read Expose`})),await O(t.getByTestId(`ci-expose-result`)).toHaveTextContent(`{"selected":true,"slide":3,"value":"slide-three","detail":{"source":"test"}}`)}},L={name:`Тест: Нативные ссылки и видимость`,render:()=>({components:{D1CarouselItem:y},setup(){return{selected:u(!1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1CarouselItem href="#carousel-details" aria-label="Carousel details" :index="2">
            <span>Read details</span>
          </D1CarouselItem>
          <D1CarouselItem href="#carousel-slotted-link" :slide="1" :total="5">
            <span>Promo slide link</span>
          </D1CarouselItem>
          <D1CarouselItem tag="a" :slide="5" :total="5" data-testid="ci-anchor-placeholder">Pending destination</D1CarouselItem>
          <D1CarouselItem :selected="selected" hide-unselected tabindex="0" data-testid="ci-hidden-slide">
            <button type="button">Slide action</button>
          </D1CarouselItem>
          <button type="button" @click="selected = !selected">Toggle selection</button>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=k(e),u=t.getByRole(`link`,{name:`Carousel details`});await O(u).toHaveAttribute(`href`,`#carousel-details`),await O(u).not.toHaveAttribute(`role`),await O(u).not.toHaveAttribute(`aria-roledescription`);let v=t.getByRole(`link`,{name:`Promo slide link`});await O(v).not.toHaveAttribute(`aria-label`);let g=t.getByTestId(`ci-anchor-placeholder`);await O(g.tagName).toBe(`A`),await O(g).not.toHaveAttribute(`href`),await O(g).not.toHaveAttribute(`role`),await O(g).not.toHaveAttribute(`aria-label`),await O(g).not.toHaveAttribute(`aria-roledescription`);let a=t.getByTestId(`ci-hidden-slide`),c=t.getByRole(`button`,{name:`Toggle selection`});await O(a).toHaveAttribute(`aria-hidden`,`true`),await O(a).toHaveAttribute(`inert`),await O(a).toHaveAttribute(`tabindex`,`-1`),await A.click(c),await O(a).not.toHaveAttribute(`aria-hidden`),await O(a).not.toHaveAttribute(`inert`),await O(a).toHaveAttribute(`tabindex`,`0`),await O(t.getByRole(`button`,{name:`Slide action`})).toBeInTheDocument()}},R=[`CarouselItem`,`CarouselItemSlot`,`CarouselItemSkeleton`,`CarouselItemTestSnapAndImage`,`CarouselItemTestEventsAndExpose`,`CarouselItemTestLinksAndVisibility`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
          <D1CarouselItem href="#carousel-slotted-link" :slide="1" :total="5">
            <span>Promo slide link</span>
          </D1CarouselItem>
          <D1CarouselItem tag="a" :slide="5" :total="5" data-testid="ci-anchor-placeholder">Pending destination</D1CarouselItem>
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

    const slottedLink = canvas.getByRole('link', { name: 'Promo slide link' })
    await expect(slottedLink).not.toHaveAttribute('aria-label')

    const placeholder = canvas.getByTestId('ci-anchor-placeholder')
    await expect(placeholder.tagName).toBe('A')
    await expect(placeholder).not.toHaveAttribute('href')
    await expect(placeholder).not.toHaveAttribute('role')
    await expect(placeholder).not.toHaveAttribute('aria-label')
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
}`,...L.parameters?.docs?.source}}}})))()}export{z as a,D as i,P as n,T as o,N as r,E as s,M as t};