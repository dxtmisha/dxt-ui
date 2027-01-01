import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as h,vi as p,yi as a}from"./iframe-iCmjGDZ9.js";import{t as u}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as c}from"./wiki-DYkaeY2K.js";import{i,n as m,r,t as g}from"./D1Carousel-CcSsS_M9.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`align`,type:`string`,option:[`start`,`center`,`end`,`stretch`]},{name:`ariaLabel`,type:`string`},{name:`arrowsPosition`,type:`string`,option:[`inside`,`outside`,`bottom`,`top`]},{name:`autoplay`,type:`number | boolean`},{name:`autoplayDelay`,type:`number`},{name:`autoplayDirection`,type:`string`,option:[`next`,`previous`]},{name:`autoplayOnHover`,type:`boolean`},{name:`bleed`,type:`boolean`},{name:`buttonAutoplayAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonNextAttrs`,type:`ConstrBind<ButtonProps>`},{name:`buttonPreviousAttrs`,type:`ConstrBind<ButtonProps>`},{name:`carouselItemAttrs`,type:`ConstrBind<CarouselItemProps>`},{name:`carouselPaginationAttrs`,type:`ConstrBind<CarouselPaginationProps>`},{name:`control`,type:`boolean`},{name:`drag`,type:`boolean`},{name:`hideArrowsIfFit`,type:`boolean`},{name:`hideDisabledArrows`,type:`boolean`},{name:`hideUnselected`,type:`boolean`},{name:`iconArrowDown`,type:`IconValue<IconProps>`},{name:`iconArrowLeft`,type:`IconValue<IconProps>`},{name:`iconArrowRight`,type:`IconValue<IconProps>`},{name:`iconArrowUp`,type:`IconValue<IconProps>`},{name:`iconPause`,type:`IconValue<IconProps>`},{name:`iconPlay`,type:`IconValue<IconProps>`},{name:`list`,type:`readonly CarouselItemListItem[]`},{name:`loop`,type:`boolean`},{name:`modelSelected`,type:`string | number`},{name:`onUpdate:modelSelected`,type:`ModelUpdateHandler<number>`},{name:`onUpdate:selected`,type:`ModelUpdateHandler<number>`},{name:`paginationPosition`,type:`string`,option:[`inside`,`outside`,`top`]},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`pauseOnFocus`,type:`boolean`},{name:`pauseOnHover`,type:`boolean`},{name:`pauseOnInteraction`,type:`boolean`},{name:`selected`,type:`string | number`},{name:`showArrows`,type:`boolean`},{name:`showAutoplayControl`,type:`boolean`},{name:`showPagination`,type:`boolean`},{name:`smooth`,type:`boolean`},{name:`snap`,type:`string`,option:[`mandatory`,`proximity`,`none`]},{name:`snapAlign`,type:`string`,option:[`none`,`start`,`center`,`end`]},{name:`snapStop`,type:`string`,option:[`normal`,`always`]},{name:`tag`,type:`string`},{name:`textCarousel`,type:`TextValue`},{name:`textNext`,type:`TextValue`},{name:`textPagination`,type:`TextValue`},{name:`textPause`,type:`TextValue`},{name:`textPlay`,type:`TextValue`},{name:`textPrevious`,type:`TextValue`},{name:`textSlide`,type:`TextValue`},{name:`vertical`,type:`boolean`},{name:`wheel`,type:`boolean`}],v=[{name:`autoplay`,description:`Slot for custom autoplay toggle button / Слот для пользовательской кнопки автовоспроизведения`,properties:[{name:`props`,type:`(CarouselSlotAutoplay) | undefined`}]},{name:`default`,description:`Default slot for slide content / Слот по умолчанию для содержимого слайдов`,properties:[{name:`props`,type:`(CarouselSlotDefault) | undefined`}]},{name:`item`,description:`Slot for customizing each slide rendered from list / Слот для кастомизации каждого слайда из list`,properties:[{name:`props`,type:`(CarouselSlotItem) | undefined`}]},{name:`next`,description:`Slot for custom next control button / Слот для пользовательской кнопки «Вперёд»`,properties:[{name:`props`,type:`(CarouselSlotControl) | undefined`}]},{name:`pagination`,description:`Slot for custom pagination component / Слот для пользовательской пагинации`,properties:[{name:`props`,type:`(CarouselSlotPagination) | undefined`}]},{name:`previous`,description:`Slot for custom previous control button / Слот для пользовательской кнопки «Назад»`,properties:[{name:`props`,type:`(CarouselSlotControl) | undefined`}]}],y=[{name:`autoplayChange`,description:`Emitted when autoplay playing state changes / Вызывается при изменении состояния автовоспроизведения`,properties:[{name:`playing`,type:`boolean`}]},{name:`change`,description:`Emitted when the active slide changes / Вызывается при смене активного слайда`,properties:[{name:`selected`,type:`number`},{name:`detail`,type:`CarouselChangeDetail`}]},{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`reachEnd`,description:`Emitted when scrolling reaches the end edge / Вызывается при достижении конечного края`},{name:`reachStart`,description:`Emitted when scrolling reaches the start edge / Вызывается при достижении начального края`},{name:`scroll`,description:`Emitted on track scroll updates / Вызывается при прокрутке дорожки`,properties:[{name:`detail`,type:`CarouselScrollDetail`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`number`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`number`}]}],b={component:`Carousel`,props:_,slots:v,events:y,defaults:r,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,u)})))()}var w=t({Carousel:()=>O,CarouselAutoplay:()=>M,CarouselBasic:()=>k,CarouselExposeApi:()=>P,CarouselLayout:()=>j,CarouselSlots:()=>N,CarouselTestControlsAndVisibility:()=>I,CarouselTestEventsAndDefaultSlot:()=>R,CarouselTestInteractionAndModes:()=>L,CarouselTestSnapAndAlign:()=>F,CarouselVModel:()=>A,__namedExportsOrder:()=>z,default:()=>D}),T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{p(),m(),C(),h(),a(),{expect:T,userEvent:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/Carousel`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:e=>({components:{D1Carousel:g},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
      <D1Carousel v-bind="args" style="width: 100%; height: 360px;" />
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-carousel`);t&&(await T(t).toBeInTheDocument(),await T(t).toHaveAttribute(`role`,`region`),await T(t).toHaveAttribute(`aria-roledescription`,`carousel`))}},k={name:`Базовое использование`,render:()=>({components:{D1Carousel:g},setup(){return{slides:[{image:`https://picsum.photos/1200/700?random=1`,imageAttrs:{alt:`Slide 1`}},{image:`https://picsum.photos/1200/700?random=2`,imageAttrs:{alt:`Slide 2`}},{image:`https://picsum.photos/1200/700?random=3`,imageAttrs:{alt:`Slide 3`}},{image:`https://picsum.photos/1200/700?random=4`,imageAttrs:{alt:`Slide 4`}},{image:`https://picsum.photos/1200/700?random=5`,imageAttrs:{alt:`Slide 5`}},{image:`https://picsum.photos/1200/700?random=6`,imageAttrs:{alt:`Slide 6`}}]}},template:`
        
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <D1Carousel data-testid="carousel-basic" :list="slides" style="width: 100%; height: 360px;" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="carousel-basic"]`);await T(t).toBeInTheDocument(),await T(t).toHaveAttribute(`role`,`region`);let n=t?.querySelectorAll(`.d1-carousel__item`)??[];await T(n.length).toBe(6);let h=t?.querySelector(`.d1-carousel__next`);await T(h).toBeInTheDocument()}},A={name:`Двусторонняя привязка (v-model:selected)`,render:()=>({components:{D1Carousel:g},setup(){return{selected:n(1),slides:[{image:`https://picsum.photos/1200/700?random=11`,imageAttrs:{alt:`Slide 1`}},{image:`https://picsum.photos/1200/700?random=12`,imageAttrs:{alt:`Slide 2`}},{image:`https://picsum.photos/1200/700?random=13`,imageAttrs:{alt:`Slide 3`}},{image:`https://picsum.photos/1200/700?random=14`,imageAttrs:{alt:`Slide 4`}},{image:`https://picsum.photos/1200/700?random=15`,imageAttrs:{alt:`Slide 5`}}]}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="carousel-vmodel-value">Selected: <strong>{{ selected }}</strong></span>
            <button data-testid="carousel-go-1" class="wiki-storybook-button" @click="selected = 1">Slide 1</button>
            <button data-testid="carousel-go-2" class="wiki-storybook-button" @click="selected = 2">Slide 2</button>
            <button data-testid="carousel-go-3" class="wiki-storybook-button" @click="selected = 3">Slide 3</button>
            <button data-testid="carousel-go-4" class="wiki-storybook-button" @click="selected = 4">Slide 4</button>
            <button data-testid="carousel-go-5" class="wiki-storybook-button" @click="selected = 5">Slide 5</button>
          </div>
          <D1Carousel data-testid="carousel-vmodel" v-model:selected="selected" :list="slides" style="width: 100%; height: 340px;" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="carousel-go-2"]`);t&&await E.click(t),await T(e.querySelector(`[data-testid="carousel-vmodel-value"]`)).toHaveTextContent(`Selected: 2`);let n=e.querySelector(`[data-testid="carousel-vmodel"] .d1-carousel__next`);n&&await E.click(n),await T(e.querySelector(`[data-testid="carousel-vmodel-value"]`)).toHaveTextContent(`Selected: 3`)}},j={name:`Ориентация и расположение элементов управления`,render:()=>({components:{D1Carousel:g},setup(){return{slides:[{image:`https://picsum.photos/1200/700?random=21`,imageAttrs:{alt:`Layout 1`}},{image:`https://picsum.photos/1200/700?random=22`,imageAttrs:{alt:`Layout 2`}},{image:`https://picsum.photos/1200/700?random=23`,imageAttrs:{alt:`Layout 3`}},{image:`https://picsum.photos/1200/700?random=24`,imageAttrs:{alt:`Layout 4`}},{image:`https://picsum.photos/1200/700?random=25`,imageAttrs:{alt:`Layout 5`}}]}},template:`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX2">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">arrows: top, pagination: inside</div>
            <D1Carousel
              data-testid="carousel-layout-top"
              :list="slides"
              arrows-position="top"
              pagination-position="inside"
              style="width: 100%; height: 320px;"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">vertical</div>
            <D1Carousel
              data-testid="carousel-layout-vertical"
              :list="slides"
              vertical
              pagination-position="inside"
              style="width: 100%; height: 320px;"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await T(e.querySelector(`[data-testid="carousel-layout-top"]`)).toHaveClass(`d1-carousel--arrowsPosition--top`),await T(e.querySelector(`[data-testid="carousel-layout-top"]`)).toHaveClass(`d1-carousel--paginationPosition--inside`),await T(e.querySelector(`[data-testid="carousel-layout-vertical"]`)).toHaveClass(`d1-carousel--vertical`)}},M={name:`Автовоспроизведение и зацикливание`,render:()=>({components:{D1Carousel:g},setup(){let e=n(!1);return{isPlayingState:e,slides:[{image:`https://picsum.photos/1200/700?random=31`,imageAttrs:{alt:`Auto 1`}},{image:`https://picsum.photos/1200/700?random=32`,imageAttrs:{alt:`Auto 2`}},{image:`https://picsum.photos/1200/700?random=33`,imageAttrs:{alt:`Auto 3`}},{image:`https://picsum.photos/1200/700?random=34`,imageAttrs:{alt:`Auto 4`}},{image:`https://picsum.photos/1200/700?random=35`,imageAttrs:{alt:`Auto 5`}}],onAutoplayChange:t=>{e.value=t}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <output data-testid="carousel-autoplay-state">Playing: {{ isPlayingState }}</output>
          <D1Carousel
            data-testid="carousel-autoplay"
            :list="slides"
            :autoplay="4000"
            loop
            show-autoplay-control
            @autoplay-change="onAutoplayChange"
            style="width: 100%; height: 340px;"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="carousel-autoplay"] .d1-carousel__autoplay`);await T(t).toBeInTheDocument(),t&&await E.click(t),await T(e.querySelector(`[data-testid="carousel-autoplay-state"]`)).toHaveTextContent(`Playing:`)}},N={name:`Кастомные слоты`,render:()=>({components:{D1Carousel:g},setup(){return{slides:[{value:`alpha`},{value:`beta`},{value:`gamma`}]}},template:`
        
        <D1Carousel
          data-testid="carousel-slots"
          :list="slides"
          arrows-position="bottom"
          style="width: 100%;"
        >
          <template #item="{ item, index, selected }">
            <div class="wiki-storybook-card" style="box-sizing: border-box; width: 100%; padding: 24px;">
              Slide {{ index + 1 }}: {{ item.value }} ({{ selected ? 'active' : 'idle' }})
            </div>
          </template>
          <template #previous="{ disabled, onClick }">
            <button data-testid="carousel-slot-prev" class="wiki-storybook-button" :disabled="disabled" @click="onClick">Prev</button>
          </template>
          <template #next="{ disabled, onClick }">
            <button data-testid="carousel-slot-next" class="wiki-storybook-button" :disabled="disabled" @click="onClick">Next</button>
          </template>
          <template #pagination="{ selected, count, set }">
            <div data-testid="carousel-slot-pagination" class="wiki-storybook-flex-align-center">
              <span>{{ selected }} / {{ count }}</span>
              <button v-for="page in count" :key="page" class="wiki-storybook-button" @click="set(page)">{{ page }}</button>
            </div>
          </template>
        </D1Carousel>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="carousel-slot-next"]`);await T(e.querySelector(`[data-testid="carousel-slot-pagination"]`)).toHaveTextContent(`1 / 3`),t&&await E.click(t),await T(e.querySelector(`[data-testid="carousel-slot-pagination"]`)).toHaveTextContent(`2 / 3`)}},P={name:`Публичное API (expose)`,render:()=>({components:{D1Carousel:g},setup(){let e=n(),t=n(``),h=[{image:`https://picsum.photos/1200/700?random=41`,imageAttrs:{alt:`Expose 1`}},{image:`https://picsum.photos/1200/700?random=42`,imageAttrs:{alt:`Expose 2`}},{image:`https://picsum.photos/1200/700?random=43`,imageAttrs:{alt:`Expose 3`}},{image:`https://picsum.photos/1200/700?random=44`,imageAttrs:{alt:`Expose 4`}},{image:`https://picsum.photos/1200/700?random=45`,imageAttrs:{alt:`Expose 5`}}],p=()=>{e.value&&(t.value=e.value.getSelected()+`/`+e.value.getCount()+`:`+e.value.getVisibleCount())};return{carouselReference:e,exposeStatus:t,slides:h,readStatus:p,goNext:()=>{e.value?.next(),p()},goLast:()=>{e.value?.last(),p()},goFirst:()=>{e.value?.first(),p()},goSecond:()=>{e.value?.set(2,`auto`),p()}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Carousel
            ref="carouselReference"
            data-testid="carousel-expose"
            :list="slides"
            style="width: 100%; height: 340px;"
          />
          <div class="wiki-storybook-flex">
            <button data-testid="carousel-expose-next" class="wiki-storybook-button" @click="goNext">Next</button>
            <button data-testid="carousel-expose-last" class="wiki-storybook-button" @click="goLast">Last</button>
            <button data-testid="carousel-expose-first" class="wiki-storybook-button" @click="goFirst">First</button>
            <button data-testid="carousel-expose-set2" class="wiki-storybook-button" @click="goSecond">Set 2</button>
          </div>
          <output data-testid="carousel-expose-output">{{ exposeStatus }}</output>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="carousel-expose-next"]`),n=e.querySelector(`[data-testid="carousel-expose-last"]`),h=e.querySelector(`[data-testid="carousel-expose-first"]`),p=e.querySelector(`[data-testid="carousel-expose-set2"]`);t&&await E.click(t),await T(e.querySelector(`[data-testid="carousel-expose-output"]`)).toHaveTextContent(`2/5:1`),n&&await E.click(n),await T(e.querySelector(`[data-testid="carousel-expose-output"]`)).toHaveTextContent(`5/5:1`),h&&await E.click(h),await T(e.querySelector(`[data-testid="carousel-expose-output"]`)).toHaveTextContent(`1/5:1`),p&&await E.click(p),await T(e.querySelector(`[data-testid="carousel-expose-output"]`)).toHaveTextContent(`2/5:1`)}},F={name:`Тест: Режимы snap, выравнивание, bleed и smooth`,render:()=>({components:{D1Carousel:g},setup(){return{slides:[{value:`a`},{value:`b`}]}},template:`
        
        <div class="wiki-storybook-group">
          <D1Carousel data-testid="carousel-snap-proximity" :list="slides" snap="proximity" snap-align="center" snap-stop="always" align="center" bleed :smooth="false" />
          <D1Carousel data-testid="carousel-snap-none" :list="slides" snap="none" snap-align="end" align="start" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="carousel-snap-proximity"]`),n=e.querySelector(`[data-testid="carousel-snap-none"]`);await T(t).toHaveClass(`d1-carousel--snap--proximity`),await T(t).toHaveClass(`d1-carousel--snapAlign--center`),await T(t).toHaveClass(`d1-carousel--snapStop--always`),await T(t).toHaveClass(`d1-carousel--align--center`),await T(t).toHaveClass(`d1-carousel--bleed`),await T(n).toHaveClass(`d1-carousel--snap--none`),await T(n).toHaveClass(`d1-carousel--snapAlign--end`),await T(n).toHaveClass(`d1-carousel--align--start`)}},I={name:`Тест: Видимость контролов, позиции и проброс атрибутов`,render:()=>({components:{D1Carousel:g},setup(){return{singleSlide:[{value:`only`}],multipleSlides:[{value:`1`},{value:`2`}]}},template:`
        
        <div class="wiki-storybook-group">
          <D1Carousel
            data-testid="carousel-hidden-controls"
            :list="multipleSlides"
            :show-arrows="false"
            :show-pagination="false"
            autoplay
            :show-autoplay-control="false"
          />
          <D1Carousel
            data-testid="carousel-hide-disabled"
            :list="multipleSlides"
            arrows-position="outside"
            pagination-position="top"
            hide-disabled-arrows
            :button-previous-attrs="{ 'data-custom': 'prev' }"
            :button-next-attrs="{ 'data-custom': 'next' }"
            :button-autoplay-attrs="{ 'data-custom': 'auto' }"
            :carousel-pagination-attrs="{ type: 'fraction' }"
            :carousel-item-attrs="{ 'data-item': 'custom' }"
            autoplay
          />
          <D1Carousel
            data-testid="carousel-single-fit"
            :list="singleSlide"
            :hide-arrows-if-fit="true"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="carousel-hidden-controls"]`);await T(t?.querySelector(`.d1-carousel__previous`)).toBeNull(),await T(t?.querySelector(`.d1-carousel__next`)).toBeNull(),await T(t?.querySelector(`.d1-carousel__pagination`)).toBeNull(),await T(t?.querySelector(`.d1-carousel__autoplay`)).toBeNull();let n=e.querySelector(`[data-testid="carousel-hide-disabled"]`);await T(n).toHaveClass(`d1-carousel--arrowsPosition--outside`),await T(n).toHaveClass(`d1-carousel--paginationPosition--top`),await T(n?.querySelector(`.d1-carousel__previous`)).toBeNull(),await T(n?.querySelector(`[data-custom="next"]`)).toBeInTheDocument(),await T(n?.querySelector(`[data-custom="auto"]`)).toBeInTheDocument(),await T(n?.querySelector(`[data-item="custom"]`)).toBeInTheDocument();let h=e.querySelector(`[data-testid="carousel-single-fit"]`);await T(h?.querySelector(`.d1-carousel__next`)).toBeNull()}},L={name:`Тест: Loop, drag, wheel, control=false, hideUnselected, tag, тексты ARIA и параметры autoplay`,render:()=>({components:{D1Carousel:g},setup(){return{slides:[{value:`1`},{value:`2`},{value:`3`}]}},template:`
        
        <D1Carousel
          data-testid="carousel-modes"
          :list="slides"
          tag="section"
          aria-label="Custom gallery"
          text-carousel="Gallery"
          text-previous="Back"
          text-next="Forward"
          text-pause="Hold"
          text-play="Run"
          text-pagination="Slides"
          text-slide="Item [index]"
          loop
          drag
          wheel
          :control="false"
          hide-unselected
          :autoplay="true"
          :autoplay-delay="6000"
          autoplay-direction="previous"
          :pause-on-hover="false"
          :pause-on-focus="false"
          pause-on-interaction
          icon-arrow-left="arrow_back"
          icon-arrow-right="arrow_forward"
          icon-arrow-up="arrow_upward"
          icon-arrow-down="arrow_downward"
          icon-play="play_circle"
          icon-pause="pause_circle"
        />
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="carousel-modes"]`);await T(t?.tagName).toBe(`SECTION`),await T(t).toHaveAttribute(`aria-label`,`Custom gallery`),await T(t).toHaveClass(`d1-carousel--drag`);let n=t?.querySelector(`.d1-carousel__previous`),h=t?.querySelector(`.d1-carousel__next`);await T(n).toHaveAttribute(`aria-label`,`Back`),await T(h).toHaveAttribute(`aria-label`,`Forward`);let p=t?.querySelectorAll(`.d1-carousel__item`)??[];await T(p[1]).toHaveAttribute(`aria-hidden`,`true`),await T(p[1]).toHaveAttribute(`inert`)}},R={name:`Тест: Данные событий и режим слота default`,render:()=>({components:{D1Carousel:g},setup(){let e=n(``),t=n(``);return{lastChange:e,lastScroll:t,onChange:(t,n)=>{e.value=t+`:`+n.previous+`:`+n.total},onScroll:e=>{t.value=String(e.isStart)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Carousel
            data-testid="carousel-events"
            :selected="2"
            @change="onChange"
            @scroll="onScroll"
          >
            <div class="wiki-storybook-card">Custom A</div>
            <div class="wiki-storybook-card">Custom B</div>
            <div class="wiki-storybook-card">Custom C</div>
          </D1Carousel>
          <output data-testid="carousel-change-output">{{ lastChange }}</output>
          <output data-testid="carousel-scroll-output">{{ lastScroll }}</output>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="carousel-events"]`)?.querySelector(`.d1-carousel__next`);t&&await E.click(t),await T(e.querySelector(`[data-testid="carousel-change-output"]`)).toHaveTextContent(`3:2:3`)}},z=[`Carousel`,`CarouselBasic`,`CarouselVModel`,`CarouselLayout`,`CarouselAutoplay`,`CarouselSlots`,`CarouselExposeApi`,`CarouselTestSnapAndAlign`,`CarouselTestControlsAndVisibility`,`CarouselTestInteractionAndModes`,`CarouselTestEventsAndDefaultSlot`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Carousel },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
      <D1Carousel v-bind="args" style="width: 100%; height: 360px;" />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const carouselElement = canvasElement.querySelector('.d1-carousel')
    if (carouselElement) {
      await expect(carouselElement).toBeInTheDocument()
      await expect(carouselElement).toHaveAttribute('role', 'region')
      await expect(carouselElement).toHaveAttribute('aria-roledescription', 'carousel')
    }
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Базовое использование',
  render: () => ({
    components: { D1Carousel },
    setup() {
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=1', imageAttrs: { alt: 'Slide 1' } },
        { image: 'https://picsum.photos/1200/700?random=2', imageAttrs: { alt: 'Slide 2' } },
        { image: 'https://picsum.photos/1200/700?random=3', imageAttrs: { alt: 'Slide 3' } },
        { image: 'https://picsum.photos/1200/700?random=4', imageAttrs: { alt: 'Slide 4' } },
        { image: 'https://picsum.photos/1200/700?random=5', imageAttrs: { alt: 'Slide 5' } },
        { image: 'https://picsum.photos/1200/700?random=6', imageAttrs: { alt: 'Slide 6' } }
      ]
      return { slides }
    },
    template: \`
        
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <D1Carousel data-testid="carousel-basic" :list="slides" style="width: 100%; height: 360px;" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const carouselElement = canvasElement.querySelector('[data-testid="carousel-basic"]')
    await expect(carouselElement).toBeInTheDocument()
    await expect(carouselElement).toHaveAttribute('role', 'region')
    const slides = carouselElement?.querySelectorAll('.d1-carousel__item') ?? []
    await expect(slides.length).toBe(6)
    const nextButton = carouselElement?.querySelector('.d1-carousel__next')
    await expect(nextButton).toBeInTheDocument()
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model:selected)',
  render: () => ({
    components: { D1Carousel },
    setup() {
      const selected = ref(1)
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=11', imageAttrs: { alt: 'Slide 1' } },
        { image: 'https://picsum.photos/1200/700?random=12', imageAttrs: { alt: 'Slide 2' } },
        { image: 'https://picsum.photos/1200/700?random=13', imageAttrs: { alt: 'Slide 3' } },
        { image: 'https://picsum.photos/1200/700?random=14', imageAttrs: { alt: 'Slide 4' } },
        { image: 'https://picsum.photos/1200/700?random=15', imageAttrs: { alt: 'Slide 5' } }
      ]
      return { selected, slides }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="carousel-vmodel-value">Selected: <strong>{{ selected }}</strong></span>
            <button data-testid="carousel-go-1" class="wiki-storybook-button" @click="selected = 1">Slide 1</button>
            <button data-testid="carousel-go-2" class="wiki-storybook-button" @click="selected = 2">Slide 2</button>
            <button data-testid="carousel-go-3" class="wiki-storybook-button" @click="selected = 3">Slide 3</button>
            <button data-testid="carousel-go-4" class="wiki-storybook-button" @click="selected = 4">Slide 4</button>
            <button data-testid="carousel-go-5" class="wiki-storybook-button" @click="selected = 5">Slide 5</button>
          </div>
          <D1Carousel data-testid="carousel-vmodel" v-model:selected="selected" :list="slides" style="width: 100%; height: 340px;" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const slideTwoButton = canvasElement.querySelector('[data-testid="carousel-go-2"]')
    if (slideTwoButton) {
      await userEvent.click(slideTwoButton)
    }
    await expect(canvasElement.querySelector('[data-testid="carousel-vmodel-value"]')).toHaveTextContent('Selected: 2')
    const nextButton = canvasElement.querySelector('[data-testid="carousel-vmodel"] .d1-carousel__next')
    if (nextButton) {
      await userEvent.click(nextButton)
    }
    await expect(canvasElement.querySelector('[data-testid="carousel-vmodel-value"]')).toHaveTextContent('Selected: 3')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Ориентация и расположение элементов управления',
  render: () => ({
    components: { D1Carousel },
    setup() {
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=21', imageAttrs: { alt: 'Layout 1' } },
        { image: 'https://picsum.photos/1200/700?random=22', imageAttrs: { alt: 'Layout 2' } },
        { image: 'https://picsum.photos/1200/700?random=23', imageAttrs: { alt: 'Layout 3' } },
        { image: 'https://picsum.photos/1200/700?random=24', imageAttrs: { alt: 'Layout 4' } },
        { image: 'https://picsum.photos/1200/700?random=25', imageAttrs: { alt: 'Layout 5' } }
      ]
      return { slides }
    },
    template: \`
        
        <div class="wiki-storybook-group wiki-storybook-group--gapX2">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">arrows: top, pagination: inside</div>
            <D1Carousel
              data-testid="carousel-layout-top"
              :list="slides"
              arrows-position="top"
              pagination-position="inside"
              style="width: 100%; height: 320px;"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">vertical</div>
            <D1Carousel
              data-testid="carousel-layout-vertical"
              :list="slides"
              vertical
              pagination-position="inside"
              style="width: 100%; height: 320px;"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="carousel-layout-top"]')).toHaveClass('d1-carousel--arrowsPosition--top')
    await expect(canvasElement.querySelector('[data-testid="carousel-layout-top"]')).toHaveClass('d1-carousel--paginationPosition--inside')
    await expect(canvasElement.querySelector('[data-testid="carousel-layout-vertical"]')).toHaveClass('d1-carousel--vertical')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Автовоспроизведение и зацикливание',
  render: () => ({
    components: { D1Carousel },
    setup() {
      const isPlayingState = ref<boolean>(false)
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=31', imageAttrs: { alt: 'Auto 1' } },
        { image: 'https://picsum.photos/1200/700?random=32', imageAttrs: { alt: 'Auto 2' } },
        { image: 'https://picsum.photos/1200/700?random=33', imageAttrs: { alt: 'Auto 3' } },
        { image: 'https://picsum.photos/1200/700?random=34', imageAttrs: { alt: 'Auto 4' } },
        { image: 'https://picsum.photos/1200/700?random=35', imageAttrs: { alt: 'Auto 5' } }
      ]
      const onAutoplayChange = (playing: boolean) => {
        isPlayingState.value = playing
      }
      return { isPlayingState, slides, onAutoplayChange }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <output data-testid="carousel-autoplay-state">Playing: {{ isPlayingState }}</output>
          <D1Carousel
            data-testid="carousel-autoplay"
            :list="slides"
            :autoplay="4000"
            loop
            show-autoplay-control
            @autoplay-change="onAutoplayChange"
            style="width: 100%; height: 340px;"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const autoplayButton = canvasElement.querySelector('[data-testid="carousel-autoplay"] .d1-carousel__autoplay')
    await expect(autoplayButton).toBeInTheDocument()
    if (autoplayButton) {
      await userEvent.click(autoplayButton)
    }
    await expect(canvasElement.querySelector('[data-testid="carousel-autoplay-state"]')).toHaveTextContent('Playing:')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Кастомные слоты',
  render: () => ({
    components: { D1Carousel },
    setup() {
      const slides = [
        { value: 'alpha' },
        { value: 'beta' },
        { value: 'gamma' }
      ]
      return { slides }
    },
    template: \`
        
        <D1Carousel
          data-testid="carousel-slots"
          :list="slides"
          arrows-position="bottom"
          style="width: 100%;"
        >
          <template #item="{ item, index, selected }">
            <div class="wiki-storybook-card" style="box-sizing: border-box; width: 100%; padding: 24px;">
              Slide {{ index + 1 }}: {{ item.value }} ({{ selected ? 'active' : 'idle' }})
            </div>
          </template>
          <template #previous="{ disabled, onClick }">
            <button data-testid="carousel-slot-prev" class="wiki-storybook-button" :disabled="disabled" @click="onClick">Prev</button>
          </template>
          <template #next="{ disabled, onClick }">
            <button data-testid="carousel-slot-next" class="wiki-storybook-button" :disabled="disabled" @click="onClick">Next</button>
          </template>
          <template #pagination="{ selected, count, set }">
            <div data-testid="carousel-slot-pagination" class="wiki-storybook-flex-align-center">
              <span>{{ selected }} / {{ count }}</span>
              <button v-for="page in count" :key="page" class="wiki-storybook-button" @click="set(page)">{{ page }}</button>
            </div>
          </template>
        </D1Carousel>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const nextButton = canvasElement.querySelector('[data-testid="carousel-slot-next"]')
    await expect(canvasElement.querySelector('[data-testid="carousel-slot-pagination"]')).toHaveTextContent('1 / 3')
    if (nextButton) {
      await userEvent.click(nextButton)
    }
    await expect(canvasElement.querySelector('[data-testid="carousel-slot-pagination"]')).toHaveTextContent('2 / 3')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Публичное API (expose)',
  render: () => ({
    components: { D1Carousel },
    setup() {
      const carouselReference = ref<CarouselExpose>()
      const exposeStatus = ref<string>('')
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=41', imageAttrs: { alt: 'Expose 1' } },
        { image: 'https://picsum.photos/1200/700?random=42', imageAttrs: { alt: 'Expose 2' } },
        { image: 'https://picsum.photos/1200/700?random=43', imageAttrs: { alt: 'Expose 3' } },
        { image: 'https://picsum.photos/1200/700?random=44', imageAttrs: { alt: 'Expose 4' } },
        { image: 'https://picsum.photos/1200/700?random=45', imageAttrs: { alt: 'Expose 5' } }
      ]
      const readStatus = () => {
        if (!carouselReference.value) {
          return
        }
        exposeStatus.value = carouselReference.value.getSelected() + '/' + carouselReference.value.getCount() + ':' + carouselReference.value.getVisibleCount()
      }
      const goNext = () => {
        carouselReference.value?.next()
        readStatus()
      }
      const goLast = () => {
        carouselReference.value?.last()
        readStatus()
      }
      const goFirst = () => {
        carouselReference.value?.first()
        readStatus()
      }
      const goSecond = () => {
        carouselReference.value?.set(2, 'auto')
        readStatus()
      }
      return { carouselReference, exposeStatus, slides, readStatus, goNext, goLast, goFirst, goSecond }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Carousel
            ref="carouselReference"
            data-testid="carousel-expose"
            :list="slides"
            style="width: 100%; height: 340px;"
          />
          <div class="wiki-storybook-flex">
            <button data-testid="carousel-expose-next" class="wiki-storybook-button" @click="goNext">Next</button>
            <button data-testid="carousel-expose-last" class="wiki-storybook-button" @click="goLast">Last</button>
            <button data-testid="carousel-expose-first" class="wiki-storybook-button" @click="goFirst">First</button>
            <button data-testid="carousel-expose-set2" class="wiki-storybook-button" @click="goSecond">Set 2</button>
          </div>
          <output data-testid="carousel-expose-output">{{ exposeStatus }}</output>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const nextButton = canvasElement.querySelector('[data-testid="carousel-expose-next"]')
    const lastButton = canvasElement.querySelector('[data-testid="carousel-expose-last"]')
    const firstButton = canvasElement.querySelector('[data-testid="carousel-expose-first"]')
    const setTwoButton = canvasElement.querySelector('[data-testid="carousel-expose-set2"]')
    if (nextButton) {
      await userEvent.click(nextButton)
    }
    await expect(canvasElement.querySelector('[data-testid="carousel-expose-output"]')).toHaveTextContent('2/5:1')
    if (lastButton) {
      await userEvent.click(lastButton)
    }
    await expect(canvasElement.querySelector('[data-testid="carousel-expose-output"]')).toHaveTextContent('5/5:1')
    if (firstButton) {
      await userEvent.click(firstButton)
    }
    await expect(canvasElement.querySelector('[data-testid="carousel-expose-output"]')).toHaveTextContent('1/5:1')
    if (setTwoButton) {
      await userEvent.click(setTwoButton)
    }
    await expect(canvasElement.querySelector('[data-testid="carousel-expose-output"]')).toHaveTextContent('2/5:1')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Режимы snap, выравнивание, bleed и smooth',
  render: () => ({
    components: { D1Carousel },
    setup() {
      const slides = [
        { value: 'a' },
        { value: 'b' }
      ]
      return { slides }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1Carousel data-testid="carousel-snap-proximity" :list="slides" snap="proximity" snap-align="center" snap-stop="always" align="center" bleed :smooth="false" />
          <D1Carousel data-testid="carousel-snap-none" :list="slides" snap="none" snap-align="end" align="start" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const proximityElement = canvasElement.querySelector('[data-testid="carousel-snap-proximity"]')
    const noneElement = canvasElement.querySelector('[data-testid="carousel-snap-none"]')
    await expect(proximityElement).toHaveClass('d1-carousel--snap--proximity')
    await expect(proximityElement).toHaveClass('d1-carousel--snapAlign--center')
    await expect(proximityElement).toHaveClass('d1-carousel--snapStop--always')
    await expect(proximityElement).toHaveClass('d1-carousel--align--center')
    await expect(proximityElement).toHaveClass('d1-carousel--bleed')
    await expect(noneElement).toHaveClass('d1-carousel--snap--none')
    await expect(noneElement).toHaveClass('d1-carousel--snapAlign--end')
    await expect(noneElement).toHaveClass('d1-carousel--align--start')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Видимость контролов, позиции и проброс атрибутов',
  render: () => ({
    components: { D1Carousel },
    setup() {
      const singleSlide = [{ value: 'only' }]
      const multipleSlides = [{ value: '1' }, { value: '2' }]
      return { singleSlide, multipleSlides }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1Carousel
            data-testid="carousel-hidden-controls"
            :list="multipleSlides"
            :show-arrows="false"
            :show-pagination="false"
            autoplay
            :show-autoplay-control="false"
          />
          <D1Carousel
            data-testid="carousel-hide-disabled"
            :list="multipleSlides"
            arrows-position="outside"
            pagination-position="top"
            hide-disabled-arrows
            :button-previous-attrs="{ 'data-custom': 'prev' }"
            :button-next-attrs="{ 'data-custom': 'next' }"
            :button-autoplay-attrs="{ 'data-custom': 'auto' }"
            :carousel-pagination-attrs="{ type: 'fraction' }"
            :carousel-item-attrs="{ 'data-item': 'custom' }"
            autoplay
          />
          <D1Carousel
            data-testid="carousel-single-fit"
            :list="singleSlide"
            :hide-arrows-if-fit="true"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const hiddenElement = canvasElement.querySelector('[data-testid="carousel-hidden-controls"]')
    await expect(hiddenElement?.querySelector('.d1-carousel__previous')).toBeNull()
    await expect(hiddenElement?.querySelector('.d1-carousel__next')).toBeNull()
    await expect(hiddenElement?.querySelector('.d1-carousel__pagination')).toBeNull()
    await expect(hiddenElement?.querySelector('.d1-carousel__autoplay')).toBeNull()

    const disabledElement = canvasElement.querySelector('[data-testid="carousel-hide-disabled"]')
    await expect(disabledElement).toHaveClass('d1-carousel--arrowsPosition--outside')
    await expect(disabledElement).toHaveClass('d1-carousel--paginationPosition--top')
    await expect(disabledElement?.querySelector('.d1-carousel__previous')).toBeNull()
    await expect(disabledElement?.querySelector('[data-custom="next"]')).toBeInTheDocument()
    await expect(disabledElement?.querySelector('[data-custom="auto"]')).toBeInTheDocument()
    await expect(disabledElement?.querySelector('[data-item="custom"]')).toBeInTheDocument()

    const singleElement = canvasElement.querySelector('[data-testid="carousel-single-fit"]')
    await expect(singleElement?.querySelector('.d1-carousel__next')).toBeNull()
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Loop, drag, wheel, control=false, hideUnselected, tag, тексты ARIA и параметры autoplay',
  render: () => ({
    components: { D1Carousel },
    setup() {
      const slides = [{ value: '1' }, { value: '2' }, { value: '3' }]
      return { slides }
    },
    template: \`
        
        <D1Carousel
          data-testid="carousel-modes"
          :list="slides"
          tag="section"
          aria-label="Custom gallery"
          text-carousel="Gallery"
          text-previous="Back"
          text-next="Forward"
          text-pause="Hold"
          text-play="Run"
          text-pagination="Slides"
          text-slide="Item [index]"
          loop
          drag
          wheel
          :control="false"
          hide-unselected
          :autoplay="true"
          :autoplay-delay="6000"
          autoplay-direction="previous"
          :pause-on-hover="false"
          :pause-on-focus="false"
          pause-on-interaction
          icon-arrow-left="arrow_back"
          icon-arrow-right="arrow_forward"
          icon-arrow-up="arrow_upward"
          icon-arrow-down="arrow_downward"
          icon-play="play_circle"
          icon-pause="pause_circle"
        />
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const modesElement = canvasElement.querySelector('[data-testid="carousel-modes"]')
    await expect(modesElement?.tagName).toBe('SECTION')
    await expect(modesElement).toHaveAttribute('aria-label', 'Custom gallery')
    await expect(modesElement).toHaveClass('d1-carousel--drag')
    const previousButton = modesElement?.querySelector('.d1-carousel__previous')
    const nextButton = modesElement?.querySelector('.d1-carousel__next')
    await expect(previousButton).toHaveAttribute('aria-label', 'Back')
    await expect(nextButton).toHaveAttribute('aria-label', 'Forward')
    const slideItems = modesElement?.querySelectorAll('.d1-carousel__item') ?? []
    await expect(slideItems[1]).toHaveAttribute('aria-hidden', 'true')
    await expect(slideItems[1]).toHaveAttribute('inert')
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Данные событий и режим слота default',
  render: () => ({
    components: { D1Carousel },
    setup() {
      const lastChange = ref<string>('')
      const lastScroll = ref<string>('')
      const onChange = (selected: number, detail: CarouselChangeDetail) => {
        lastChange.value = selected + ':' + detail.previous + ':' + detail.total
      }
      const onScroll = (detail: CarouselScrollDetail) => {
        lastScroll.value = String(detail.isStart)
      }
      return { lastChange, lastScroll, onChange, onScroll }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Carousel
            data-testid="carousel-events"
            :selected="2"
            @change="onChange"
            @scroll="onScroll"
          >
            <div class="wiki-storybook-card">Custom A</div>
            <div class="wiki-storybook-card">Custom B</div>
            <div class="wiki-storybook-card">Custom C</div>
          </D1Carousel>
          <output data-testid="carousel-change-output">{{ lastChange }}</output>
          <output data-testid="carousel-scroll-output">{{ lastScroll }}</output>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const carouselElement = canvasElement.querySelector('[data-testid="carousel-events"]')
    const nextButton = carouselElement?.querySelector('.d1-carousel__next')
    if (nextButton) {
      await userEvent.click(nextButton)
    }
    await expect(canvasElement.querySelector('[data-testid="carousel-change-output"]')).toHaveTextContent('3:2:3')
  }
}`,...R.parameters?.docs?.source}}}})))()}export{j as a,w as c,C as d,P as i,B as l,M as n,N as o,k as r,A as s,O as t,S as u};