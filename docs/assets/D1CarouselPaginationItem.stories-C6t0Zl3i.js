import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as s,Vn as h,bi as p,yi as a}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t as c}from"./wiki-_4Is9OVk.js";import{i,n as m,r,t as g}from"./D1CarouselPaginationItem-DhHShiS9.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`ariaLabel`,type:`string`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`href`,type:`string`},{name:`index`,type:`string | number`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`scale`,type:`string`,option:[`none`,`xs`,`sm`,`md`]},{name:`selected`,type:`boolean`},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`textSlide`,type:`TextValue`},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`type`,type:`string`,option:[`bullet`,`dot`,`line`]},{name:`value`,type:`EventClickValue['value']`},{name:`vertical`,type:`boolean`}],v=[{name:`default`,description:`Default slot for custom pagination item content / Слот по умолчанию для пользовательского содержимого элемента пагинации`,properties:[{name:`props`,type:`(CarouselPaginationItemSlotDefault) | undefined`}]}],y=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]}],b={component:`CarouselPaginationItem`,props:_,slots:v,events:y,defaults:r,wikiDesign:u}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,n)})))()}var w=t({CarouselPaginationItem:()=>O,CarouselPaginationItemSlots:()=>A,CarouselPaginationItemTestCombinationsAndAria:()=>j,CarouselPaginationItemTestExpose:()=>M,CarouselPaginationItemTypes:()=>k,__namedExportsOrder:()=>N,default:()=>D}),T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{a(),m(),C(),h(),p(),{expect:T,userEvent:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/CarouselPaginationItem`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:e=>({components:{D1CarouselPaginationItem:g},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
      <D1CarouselPaginationItem v-bind="args" />
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-carouselPaginationItem`);await T(t).toBeInTheDocument(),await T(t?.tagName).toBe(`BUTTON`),await T(t).toHaveAttribute(`type`,`button`),await T(t).toHaveAttribute(`role`,`tab`)}},k={name:`Типы индикаторов и ориентация`,render:()=>({components:{D1CarouselPaginationItem:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Bullet</div>
            <div class="wiki-storybook-flex">
              <D1CarouselPaginationItem data-testid="cpi-type-bullet" :value="1" type="bullet" />
              <D1CarouselPaginationItem data-testid="cpi-type-bullet-selected" :value="2" type="bullet" selected />
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Dot</div>
            <div class="wiki-storybook-flex">
              <D1CarouselPaginationItem data-testid="cpi-type-dot" :value="1" type="dot" />
              <D1CarouselPaginationItem data-testid="cpi-type-dot-selected" :value="2" type="dot" selected />
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Line</div>
            <div class="wiki-storybook-flex">
              <D1CarouselPaginationItem data-testid="cpi-type-line" :value="1" type="line" />
              <D1CarouselPaginationItem data-testid="cpi-type-line-selected" :value="2" type="line" selected />
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Vertical</div>
            <div class="wiki-storybook-flex">
              <D1CarouselPaginationItem data-testid="cpi-vertical-bullet" :value="1" type="bullet" vertical selected />
              <D1CarouselPaginationItem data-testid="cpi-vertical-line" :value="2" type="line" vertical selected />
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await T(e.querySelector(`[data-testid="cpi-type-bullet"]`)).toHaveClass(`d1-carouselPaginationItem--type--bullet`),await T(e.querySelector(`[data-testid="cpi-type-bullet-selected"]`)).toHaveClass(`d1-carouselPaginationItem--selected`),await T(e.querySelector(`[data-testid="cpi-type-dot"]`)).toHaveClass(`d1-carouselPaginationItem--type--dot`),await T(e.querySelector(`[data-testid="cpi-type-line"]`)).toHaveClass(`d1-carouselPaginationItem--type--line`),await T(e.querySelector(`[data-testid="cpi-vertical-bullet"]`)).toHaveClass(`d1-carouselPaginationItem--vertical`),await T(e.querySelector(`[data-testid="cpi-vertical-line"]`)).toHaveClass(`d1-carouselPaginationItem--vertical`)}},A={name:`Кастомный слот по умолчанию`,render:()=>({components:{D1CarouselPaginationItem:g},setup(){let e=s(2);return{selectedSlide:e,onSelectSlide:t=>{e.value=Number(t.value)}}},template:`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
          <div role="tablist" aria-label="Numbered slides" class="wiki-storybook-flex">
            <D1CarouselPaginationItem
              v-for="slideNumber in 3"
              :key="slideNumber"
              :data-testid="'cpi-slot-' + slideNumber"
              :value="slideNumber"
              :selected="selectedSlide === slideNumber"
              style="width: auto; height: auto; padding: 4px 10px; font-size: 12px;"
              @click-lite="onSelectSlide"
            >
              <template #default="{ value, selected }">
                <span>{{ selected ? '[' + value + ']' : value }}</span>
              </template>
            </D1CarouselPaginationItem>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="cpi-slot-1"]`),s=e.querySelector(`[data-testid="cpi-slot-2"]`);await T(s).toHaveTextContent(`[2]`),await T(t).toHaveTextContent(`1`),t&&await E.click(t),await T(t).toHaveTextContent(`[1]`),await T(s).toHaveTextContent(`2`)}},j={name:`Тест: Комбинированные состояния, блокировка кликов и приоритет ARIA-меток`,render:()=>({components:{D1CarouselPaginationItem:g},setup(){let e=s(0);return{blockedClickCount:e,onBlockedClick:(t,s)=>{e.value+=1},onBlockedClickLite:t=>{e.value+=1}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">selected + disabled</div>
              <D1CarouselPaginationItem
                data-testid="cpi-selected-disabled"
                :value="1"
                selected
                disabled
                @click="onBlockedClick"
                @click-lite="onBlockedClickLite"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">selected + readonly</div>
              <D1CarouselPaginationItem
                data-testid="cpi-selected-readonly"
                :value="2"
                selected
                readonly
                @click="onBlockedClick"
                @click-lite="onBlockedClickLite"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">readonly + disabled</div>
              <D1CarouselPaginationItem
                data-testid="cpi-readonly-disabled"
                :value="3"
                readonly
                disabled
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">ariaLabel precedence</div>
              <D1CarouselPaginationItem
                data-testid="cpi-aria-override"
                :value="4"
                aria-label="Cover slide"
                text-slide="Ignored [index]"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">textSlide template</div>
              <D1CarouselPaginationItem
                data-testid="cpi-text-slide"
                :value="5"
                text-slide="Step [index]"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">value = 0</div>
              <D1CarouselPaginationItem
                data-testid="cpi-value-zero"
                :value="0"
                :index="0"
                text-slide="Slide [index]"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">empty value</div>
              <D1CarouselPaginationItem
                data-testid="cpi-value-empty"
                value=""
                href="#slide"
                to="/slide"
              />
            </div>
          </div>
          <output data-testid="cpi-blocked-count">{{ blockedClickCount }}</output>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="cpi-selected-disabled"]`),s=e.querySelector(`[data-testid="cpi-selected-readonly"]`),h=e.querySelector(`[data-testid="cpi-readonly-disabled"]`),p=e.querySelector(`[data-testid="cpi-aria-override"]`),a=e.querySelector(`[data-testid="cpi-text-slide"]`),n=e.querySelector(`[data-testid="cpi-value-zero"]`),d=e.querySelector(`[data-testid="cpi-value-empty"]`);await T(t).toHaveClass(`d1-carouselPaginationItem--selected`),await T(t).toHaveClass(`d1-carouselPaginationItem--disabled`),await T(t).toBeDisabled(),await T(t).toHaveAttribute(`aria-selected`,`true`),await T(t).toHaveAttribute(`aria-disabled`,`true`),await T(t).toHaveAttribute(`tabindex`,`-1`),await T(s).toHaveClass(`d1-carouselPaginationItem--selected`),await T(s).toHaveClass(`d1-carouselPaginationItem--readonly`),await T(s).not.toBeDisabled(),await T(s).toHaveAttribute(`aria-selected`,`true`),await T(s).toHaveAttribute(`tabindex`,`-1`),await T(h).toHaveClass(`d1-carouselPaginationItem--readonly`),await T(h).toHaveClass(`d1-carouselPaginationItem--disabled`),await T(h).toBeDisabled(),s&&await E.click(s),await T(e.querySelector(`[data-testid="cpi-blocked-count"]`)).toHaveTextContent(`0`),await T(p).toHaveAttribute(`aria-label`,`Cover slide`),await T(a).toHaveAttribute(`aria-label`,`Step 5`),await T(n).toHaveAttribute(`data-value`,`0`),await T(n).toHaveAttribute(`aria-label`,`Slide 0`),await T(d).not.toHaveAttribute(`aria-label`)}},M={name:`Тест: Методы expose (getValue, getDetail, isSelected)`,render:()=>({components:{D1CarouselPaginationItem:g},setup(){let e=s(),t=s(!1),h=s(``);return{itemReference:e,isSelectedState:t,exposedSummary:h,inspectExpose:()=>{let t=e.value?.getValue?.(),s=e.value?.getDetail?.(),p=e.value?.isSelected();h.value=String(t)+`:`+String(s?.key??``)+`:`+String(p)},toggleSelected:()=>{t.value=!t.value}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
            <D1CarouselPaginationItem
              ref="itemReference"
              data-testid="cpi-expose-item"
              :value="7"
              :detail="{ key: 'hero' }"
              :selected="isSelectedState"
            />
          </div>
          <div class="wiki-storybook-flex">
            <button data-testid="cpi-inspect" class="wiki-storybook-button" @click="inspectExpose">Inspect</button>
            <button data-testid="cpi-toggle" class="wiki-storybook-button" @click="toggleSelected">Toggle selected</button>
          </div>
          <output data-testid="cpi-expose-output">{{ exposedSummary }}</output>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="cpi-inspect"]`),s=e.querySelector(`[data-testid="cpi-toggle"]`);t&&await E.click(t),await T(e.querySelector(`[data-testid="cpi-expose-output"]`)).toHaveTextContent(`7:hero:false`),s&&await E.click(s),t&&await E.click(t),await T(e.querySelector(`[data-testid="cpi-expose-output"]`)).toHaveTextContent(`7:hero:true`)}},N=[`CarouselPaginationItem`,`CarouselPaginationItemTypes`,`CarouselPaginationItemSlots`,`CarouselPaginationItemTestCombinationsAndAria`,`CarouselPaginationItemTestExpose`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CarouselPaginationItem },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
      <D1CarouselPaginationItem v-bind="args" />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const indicatorButton = canvasElement.querySelector('.d1-carouselPaginationItem')
    await expect(indicatorButton).toBeInTheDocument()
    await expect(indicatorButton?.tagName).toBe('BUTTON')
    await expect(indicatorButton).toHaveAttribute('type', 'button')
    await expect(indicatorButton).toHaveAttribute('role', 'tab')
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Типы индикаторов и ориентация',
  render: () => ({
    components: { D1CarouselPaginationItem },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Bullet</div>
            <div class="wiki-storybook-flex">
              <D1CarouselPaginationItem data-testid="cpi-type-bullet" :value="1" type="bullet" />
              <D1CarouselPaginationItem data-testid="cpi-type-bullet-selected" :value="2" type="bullet" selected />
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Dot</div>
            <div class="wiki-storybook-flex">
              <D1CarouselPaginationItem data-testid="cpi-type-dot" :value="1" type="dot" />
              <D1CarouselPaginationItem data-testid="cpi-type-dot-selected" :value="2" type="dot" selected />
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Line</div>
            <div class="wiki-storybook-flex">
              <D1CarouselPaginationItem data-testid="cpi-type-line" :value="1" type="line" />
              <D1CarouselPaginationItem data-testid="cpi-type-line-selected" :value="2" type="line" selected />
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Vertical</div>
            <div class="wiki-storybook-flex">
              <D1CarouselPaginationItem data-testid="cpi-vertical-bullet" :value="1" type="bullet" vertical selected />
              <D1CarouselPaginationItem data-testid="cpi-vertical-line" :value="2" type="line" vertical selected />
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="cpi-type-bullet"]')).toHaveClass('d1-carouselPaginationItem--type--bullet')
    await expect(canvasElement.querySelector('[data-testid="cpi-type-bullet-selected"]')).toHaveClass('d1-carouselPaginationItem--selected')
    await expect(canvasElement.querySelector('[data-testid="cpi-type-dot"]')).toHaveClass('d1-carouselPaginationItem--type--dot')
    await expect(canvasElement.querySelector('[data-testid="cpi-type-line"]')).toHaveClass('d1-carouselPaginationItem--type--line')
    await expect(canvasElement.querySelector('[data-testid="cpi-vertical-bullet"]')).toHaveClass('d1-carouselPaginationItem--vertical')
    await expect(canvasElement.querySelector('[data-testid="cpi-vertical-line"]')).toHaveClass('d1-carouselPaginationItem--vertical')
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Кастомный слот по умолчанию',
  render: () => ({
    components: { D1CarouselPaginationItem },
    setup() {
      const selectedSlide = ref(2)
      const onSelectSlide = (payload: EventClickValue) => {
        selectedSlide.value = Number(payload.value)
      }
      return { selectedSlide, onSelectSlide }
    },
    template: \`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
          <div role="tablist" aria-label="Numbered slides" class="wiki-storybook-flex">
            <D1CarouselPaginationItem
              v-for="slideNumber in 3"
              :key="slideNumber"
              :data-testid="'cpi-slot-' + slideNumber"
              :value="slideNumber"
              :selected="selectedSlide === slideNumber"
              style="width: auto; height: auto; padding: 4px 10px; font-size: 12px;"
              @click-lite="onSelectSlide"
            >
              <template #default="{ value, selected }">
                <span>{{ selected ? '[' + value + ']' : value }}</span>
              </template>
            </D1CarouselPaginationItem>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const firstIndicator = canvasElement.querySelector('[data-testid="cpi-slot-1"]')
    const secondIndicator = canvasElement.querySelector('[data-testid="cpi-slot-2"]')

    await expect(secondIndicator).toHaveTextContent('[2]')
    await expect(firstIndicator).toHaveTextContent('1')

    if (firstIndicator) {
      await userEvent.click(firstIndicator)
    }
    await expect(firstIndicator).toHaveTextContent('[1]')
    await expect(secondIndicator).toHaveTextContent('2')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Комбинированные состояния, блокировка кликов и приоритет ARIA-меток',
  render: () => ({
    components: { D1CarouselPaginationItem },
    setup() {
      const blockedClickCount = ref(0)
      const onBlockedClick = (_event: MouseEvent, _payload: EventClickValue) => {
        blockedClickCount.value += 1
      }
      const onBlockedClickLite = (_payload: EventClickValue) => {
        blockedClickCount.value += 1
      }
      return { blockedClickCount, onBlockedClick, onBlockedClickLite }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">selected + disabled</div>
              <D1CarouselPaginationItem
                data-testid="cpi-selected-disabled"
                :value="1"
                selected
                disabled
                @click="onBlockedClick"
                @click-lite="onBlockedClickLite"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">selected + readonly</div>
              <D1CarouselPaginationItem
                data-testid="cpi-selected-readonly"
                :value="2"
                selected
                readonly
                @click="onBlockedClick"
                @click-lite="onBlockedClickLite"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">readonly + disabled</div>
              <D1CarouselPaginationItem
                data-testid="cpi-readonly-disabled"
                :value="3"
                readonly
                disabled
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">ariaLabel precedence</div>
              <D1CarouselPaginationItem
                data-testid="cpi-aria-override"
                :value="4"
                aria-label="Cover slide"
                text-slide="Ignored [index]"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">textSlide template</div>
              <D1CarouselPaginationItem
                data-testid="cpi-text-slide"
                :value="5"
                text-slide="Step [index]"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">value = 0</div>
              <D1CarouselPaginationItem
                data-testid="cpi-value-zero"
                :value="0"
                :index="0"
                text-slide="Slide [index]"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
              <div class="wiki-storybook-item__label">empty value</div>
              <D1CarouselPaginationItem
                data-testid="cpi-value-empty"
                value=""
                href="#slide"
                to="/slide"
              />
            </div>
          </div>
          <output data-testid="cpi-blocked-count">{{ blockedClickCount }}</output>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const selectedDisabled = canvasElement.querySelector('[data-testid="cpi-selected-disabled"]')
    const selectedReadonly = canvasElement.querySelector('[data-testid="cpi-selected-readonly"]')
    const readonlyDisabled = canvasElement.querySelector('[data-testid="cpi-readonly-disabled"]')
    const ariaOverride = canvasElement.querySelector('[data-testid="cpi-aria-override"]')
    const textSlideIndicator = canvasElement.querySelector('[data-testid="cpi-text-slide"]')
    const zeroValueIndicator = canvasElement.querySelector('[data-testid="cpi-value-zero"]')
    const emptyValueIndicator = canvasElement.querySelector('[data-testid="cpi-value-empty"]')

    await expect(selectedDisabled).toHaveClass('d1-carouselPaginationItem--selected')
    await expect(selectedDisabled).toHaveClass('d1-carouselPaginationItem--disabled')
    await expect(selectedDisabled).toBeDisabled()
    await expect(selectedDisabled).toHaveAttribute('aria-selected', 'true')
    await expect(selectedDisabled).toHaveAttribute('aria-disabled', 'true')
    await expect(selectedDisabled).toHaveAttribute('tabindex', '-1')

    await expect(selectedReadonly).toHaveClass('d1-carouselPaginationItem--selected')
    await expect(selectedReadonly).toHaveClass('d1-carouselPaginationItem--readonly')
    await expect(selectedReadonly).not.toBeDisabled()
    await expect(selectedReadonly).toHaveAttribute('aria-selected', 'true')
    await expect(selectedReadonly).toHaveAttribute('tabindex', '-1')

    await expect(readonlyDisabled).toHaveClass('d1-carouselPaginationItem--readonly')
    await expect(readonlyDisabled).toHaveClass('d1-carouselPaginationItem--disabled')
    await expect(readonlyDisabled).toBeDisabled()

    if (selectedReadonly) {
      await userEvent.click(selectedReadonly)
    }
    await expect(canvasElement.querySelector('[data-testid="cpi-blocked-count"]')).toHaveTextContent('0')

    await expect(ariaOverride).toHaveAttribute('aria-label', 'Cover slide')
    await expect(textSlideIndicator).toHaveAttribute('aria-label', 'Step 5')
    await expect(zeroValueIndicator).toHaveAttribute('data-value', '0')
    await expect(zeroValueIndicator).toHaveAttribute('aria-label', 'Slide 0')
    await expect(emptyValueIndicator).not.toHaveAttribute('aria-label')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Методы expose (getValue, getDetail, isSelected)',
  render: () => ({
    components: { D1CarouselPaginationItem },
    setup() {
      const itemReference = ref<CarouselPaginationItemExpose>()
      const isSelectedState = ref(false)
      const exposedSummary = ref('')
      const inspectExpose = () => {
        const currentValue = itemReference.value?.getValue?.()
        const currentDetail = itemReference.value?.getDetail?.()
        const currentSelected = itemReference.value?.isSelected()
        exposedSummary.value = String(currentValue) + ':' + String(currentDetail?.key ?? '') + ':' + String(currentSelected)
      }
      const toggleSelected = () => {
        isSelectedState.value = !isSelectedState.value
      }
      return { itemReference, isSelectedState, exposedSummary, inspectExpose, toggleSelected }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
            <D1CarouselPaginationItem
              ref="itemReference"
              data-testid="cpi-expose-item"
              :value="7"
              :detail="{ key: 'hero' }"
              :selected="isSelectedState"
            />
          </div>
          <div class="wiki-storybook-flex">
            <button data-testid="cpi-inspect" class="wiki-storybook-button" @click="inspectExpose">Inspect</button>
            <button data-testid="cpi-toggle" class="wiki-storybook-button" @click="toggleSelected">Toggle selected</button>
          </div>
          <output data-testid="cpi-expose-output">{{ exposedSummary }}</output>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const inspectButton = canvasElement.querySelector('[data-testid="cpi-inspect"]')
    const toggleButton = canvasElement.querySelector('[data-testid="cpi-toggle"]')

    if (inspectButton) {
      await userEvent.click(inspectButton)
    }
    await expect(canvasElement.querySelector('[data-testid="cpi-expose-output"]')).toHaveTextContent('7:hero:false')

    if (toggleButton) {
      await userEvent.click(toggleButton)
    }
    if (inspectButton) {
      await userEvent.click(inspectButton)
    }
    await expect(canvasElement.querySelector('[data-testid="cpi-expose-output"]')).toHaveTextContent('7:hero:true')
  }
}`,...M.parameters?.docs?.source}}}})))()}export{P as a,w as i,A as n,S as o,k as r,C as s,O as t};