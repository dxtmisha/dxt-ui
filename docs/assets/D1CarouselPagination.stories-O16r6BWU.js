import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as l,Vn as u,vi as p,yi as a}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n,o,s,t as c}from"./wiki-DYkaeY2K.js";import{i,n as m,r as h,t as g}from"./D1CarouselPagination-CXstdjVV.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`control`,type:`boolean`},{name:`count`,type:`string | number`},{name:`dynamic`,type:`boolean`},{name:`hideIfOne`,type:`boolean`},{name:`itemAttrs`,type:`ConstrBind<CarouselPaginationItemProps>`},{name:`modelSelected`,type:`string | number`},{name:`onUpdate:modelSelected`,type:`ModelUpdateHandler<number>`},{name:`onUpdate:selected`,type:`ModelUpdateHandler<number>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`selected`,type:`string | number`},{name:`tag`,type:`string`},{name:`template`,type:`string`},{name:`textPagination`,type:`TextValue`},{name:`textSlide`,type:`TextValue`},{name:`type`,type:`string`,option:[`bullet`,`dot`,`line`,`fraction`,`progressbar`]},{name:`vertical`,type:`boolean`},{name:`visible`,type:`string | number`}],v=[{name:`fraction`,description:`Slot for custom rendering of fraction text / Слот для кастомного рендеринга дроби`,properties:[{name:`props`,type:`({ binds: CarouselPaginationFractionBinds; active: number; total: number; text: string; }) | undefined`}]},{name:`item`,description:`Slot for custom content inside each CarouselPaginationItem / Слот для пользовательского содержимого внутри каждого CarouselPaginationItem`,properties:[{name:`props`,type:`(CarouselPaginationItemSlotDefault) | undefined`}]},{name:`progress`,description:`Slot for custom rendering of progress bar / Слот для кастомного рендеринга полосы прогресса`,properties:[{name:`props`,type:`({ binds: CarouselPaginationProgressBinds; active: number; total: number; percent: number; }) | undefined`}]}],y=[{name:`change`,description:`Slide change event / Событие смены слайда`,properties:[{name:`selected`,type:`number`}]},{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`update:modelSelected`,description:`Update model value event/ Событие обновления значения модели`,properties:[{name:`value`,type:`number`}]},{name:`update:selected`,description:`Update value event/ Событие обновления значения`,properties:[{name:`value`,type:`number`}]}],b={component:`CarouselPagination`,props:_,slots:v,events:y,defaults:h,wikiDesign:n}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,t)})))()}var w=r({CarouselPagination:()=>O,CarouselPaginationBasic:()=>k,CarouselPaginationSlots:()=>j,CarouselPaginationTestExposeAndKeyboard:()=>N,CarouselPaginationTestModesAndBoundaries:()=>M,CarouselPaginationVModel:()=>A,__namedExportsOrder:()=>P,default:()=>D}),T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{p(),m(),C(),u(),a(),{expect:T,userEvent:E}=__STORYBOOK_MODULE_TEST__,D={title:`Ui/CarouselPagination`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},O={render:e=>({components:{D1CarouselPagination:g},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
      <D1CarouselPagination v-bind="args" />
    </div>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-carouselPagination`);r&&await T(r).toBeInTheDocument()}},k={name:`Типы отображения`,render:()=>({components:{D1CarouselPagination:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Bullet</div>
            <D1CarouselPagination data-testid="cp-bullet" :count="5" :selected="2" type="bullet" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Dot</div>
            <D1CarouselPagination data-testid="cp-dot" :count="5" :selected="2" type="dot" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Dynamic</div>
            <D1CarouselPagination data-testid="cp-dynamic" :count="10" :selected="5" dynamic :visible="5" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Line</div>
            <D1CarouselPagination data-testid="cp-line" :count="5" :selected="2" type="line" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Fraction</div>
            <D1CarouselPagination data-testid="cp-fraction" :count="5" :selected="2" type="fraction" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Progress bar</div>
            <D1CarouselPagination data-testid="cp-progressbar" :count="5" :selected="2" type="progressbar" />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await T(e.querySelector(`[data-testid="cp-bullet"]`)).toHaveClass(`d1-carouselPagination--type--bullet`),await T(e.querySelector(`[data-testid="cp-dot"]`)).toHaveClass(`d1-carouselPagination--type--dot`),await T(e.querySelector(`[data-testid="cp-dynamic"]`)).toHaveClass(`d1-carouselPagination--dynamic`),await T(e.querySelector(`[data-testid="cp-line"]`)).toHaveClass(`d1-carouselPagination--type--line`),await T(e.querySelector(`[data-testid="cp-fraction"]`)).toHaveTextContent(`2 / 5`),await T(e.querySelector(`[data-testid="cp-progressbar"] [role="progressbar"]`)).toHaveAttribute(`aria-valuenow`,`2`)}},A={name:`Двусторонняя привязка (v-model:selected)`,render:()=>({components:{D1CarouselPagination:g},setup(){return{selected:l(1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="cp-vmodel-value">Current slide: <strong>{{ selected }}</strong></span>
            <button data-testid="cp-btn-1" class="wiki-storybook-button" @click="selected = 1">Slide 1</button>
            <button data-testid="cp-btn-3" class="wiki-storybook-button" @click="selected = 3">Slide 3</button>
            <button data-testid="cp-btn-5" class="wiki-storybook-button" @click="selected = 5">Slide 5</button>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
            <D1CarouselPagination data-testid="cp-vmodel" v-model:selected="selected" :count="5" />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`[data-testid="cp-btn-3"]`);r&&await E.click(r),await T(e.querySelector(`[data-testid="cp-vmodel-value"]`)).toHaveTextContent(`Current slide: 3`);let l=e.querySelectorAll(`[data-testid="cp-vmodel"] .d1-carouselPagination__item`)[3];l&&await E.click(l),await T(e.querySelector(`[data-testid="cp-vmodel-value"]`)).toHaveTextContent(`Current slide: 4`)}},j={name:`Кастомные слоты`,render:()=>({components:{D1CarouselPagination:g},setup(){return{selected:l(2)}},template:`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
          <D1CarouselPagination
            data-testid="cp-slots"
            v-model:selected="selected"
            :count="4"
            tag="nav"
            :item-attrs="{ style: 'width: auto; height: auto; padding: 4px 10px; font-size: 12px;' }"
          >
            <template #item="{ value, selected: isItemSelected }">
              <span>{{ isItemSelected ? '[' + value + ']' : value }}</span>
            </template>
          </D1CarouselPagination>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`[data-testid="cp-slots"]`);await T(r?.tagName).toBe(`NAV`);let l=r?.querySelectorAll(`button`)??[];await T(l.length).toBe(4),await T(l[1]).toHaveTextContent(`[2]`),l[2]&&await E.click(l[2]),await T(l[2]).toHaveAttribute(`aria-selected`,`true`),await T(l[2]).toHaveTextContent(`[3]`)}},M={name:`Тест: Вертикальный режим, control=false, hideIfOne, template и слоты`,render:()=>({components:{D1CarouselPagination:g},template:`
        
        <div class="wiki-storybook-group">
          <D1CarouselPagination data-testid="cp-vertical" :count="4" :selected="2" vertical />
          <D1CarouselPagination data-testid="cp-readonly" :count="3" :selected="1" :control="false" />
          <D1CarouselPagination data-testid="cp-hidden" :count="1" :selected="1" :hide-if-one="true" />
          <D1CarouselPagination data-testid="cp-single-visible" :count="1" :selected="1" :hide-if-one="false" />
          <D1CarouselPagination data-testid="cp-template" type="fraction" :count="6" :selected="3" template="Step [active] of [total]" />
          <D1CarouselPagination data-testid="cp-slot-fraction" type="fraction" :count="4" :selected="2">
            <template #fraction="{ binds, active, total }">
              <span v-bind="binds">Custom {{ active }}/{{ total }}</span>
            </template>
          </D1CarouselPagination>
          <D1CarouselPagination data-testid="cp-slot-progress" type="progressbar" :count="4" :selected="2">
            <template #progress="{ binds, percent }">
              <div v-bind="binds">Pct {{ percent }}%</div>
            </template>
          </D1CarouselPagination>
        </div>
      
    `}),play:async({canvasElement:e})=>{await T(e.querySelector(`[data-testid="cp-vertical"]`)).toHaveClass(`d1-carouselPagination--vertical`),await T(e.querySelector(`[data-testid="cp-hidden"]`)).toBeNull(),await T(e.querySelector(`[data-testid="cp-single-visible"]`)).toBeInTheDocument(),await T(e.querySelector(`[data-testid="cp-template"]`)).toHaveTextContent(`Step 3 of 6`),await T(e.querySelector(`[data-testid="cp-slot-fraction"]`)).toHaveTextContent(`Custom 2/4`),await T(e.querySelector(`[data-testid="cp-slot-progress"]`)).toHaveTextContent(`Pct 50%`);let r=e.querySelectorAll(`[data-testid="cp-readonly"] .d1-carouselPagination__item`);r[2]&&await E.click(r[2]),await T(r[0]).toHaveAttribute(`aria-selected`,`true`)}},N={name:`Тест: Методы expose, события и клавиатурная навигация`,render:()=>({components:{D1CarouselPagination:g},setup(){let e=l(),r=l(1),u=l(0);return{paginationRef:e,selected:r,lastChange:u,onChange:e=>{u.value=e},goNext:()=>e.value?.next(),goPrevious:()=>e.value?.previous(),setFour:()=>e.value?.set(4)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1CarouselPagination
            ref="paginationRef"
            data-testid="cp-expose"
            v-model:selected="selected"
            :count="5"
            @change="onChange"
          />
          <div class="wiki-storybook-flex">
            <button data-testid="cp-next" class="wiki-storybook-button" @click="goNext">Next</button>
            <button data-testid="cp-set4" class="wiki-storybook-button" @click="setFour">Set 4</button>
            <button data-testid="cp-prev" class="wiki-storybook-button" @click="goPrevious">Prev</button>
          </div>
          <output data-testid="cp-state">{{ selected }}:{{ lastChange }}</output>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`[data-testid="cp-next"]`),l=e.querySelector(`[data-testid="cp-set4"]`),u=e.querySelector(`[data-testid="cp-prev"]`);r&&await E.click(r),await T(e.querySelector(`[data-testid="cp-state"]`)).toHaveTextContent(`2:2`),l&&await E.click(l),await T(e.querySelector(`[data-testid="cp-state"]`)).toHaveTextContent(`4:4`),u&&await E.click(u),await T(e.querySelector(`[data-testid="cp-state"]`)).toHaveTextContent(`3:3`)}},P=[`CarouselPagination`,`CarouselPaginationBasic`,`CarouselPaginationVModel`,`CarouselPaginationSlots`,`CarouselPaginationTestModesAndBoundaries`,`CarouselPaginationTestExposeAndKeyboard`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CarouselPagination },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
      <D1CarouselPagination v-bind="args" />
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const rootElement = canvasElement.querySelector('.d1-carouselPagination')
    if (rootElement) {
      await expect(rootElement).toBeInTheDocument()
    }
  }
  // :story-main [!] System label / Системная метка
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  name: 'Типы отображения',
  render: () => ({
    components: { D1CarouselPagination },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Bullet</div>
            <D1CarouselPagination data-testid="cp-bullet" :count="5" :selected="2" type="bullet" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Dot</div>
            <D1CarouselPagination data-testid="cp-dot" :count="5" :selected="2" type="dot" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Dynamic</div>
            <D1CarouselPagination data-testid="cp-dynamic" :count="10" :selected="5" dynamic :visible="5" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Line</div>
            <D1CarouselPagination data-testid="cp-line" :count="5" :selected="2" type="line" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Fraction</div>
            <D1CarouselPagination data-testid="cp-fraction" :count="5" :selected="2" type="fraction" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--lg wiki-storybook-item--widescreen wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Progress bar</div>
            <D1CarouselPagination data-testid="cp-progressbar" :count="5" :selected="2" type="progressbar" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="cp-bullet"]')).toHaveClass('d1-carouselPagination--type--bullet')
    await expect(canvasElement.querySelector('[data-testid="cp-dot"]')).toHaveClass('d1-carouselPagination--type--dot')
    await expect(canvasElement.querySelector('[data-testid="cp-dynamic"]')).toHaveClass('d1-carouselPagination--dynamic')
    await expect(canvasElement.querySelector('[data-testid="cp-line"]')).toHaveClass('d1-carouselPagination--type--line')
    await expect(canvasElement.querySelector('[data-testid="cp-fraction"]')).toHaveTextContent('2 / 5')
    await expect(canvasElement.querySelector('[data-testid="cp-progressbar"] [role="progressbar"]')).toHaveAttribute('aria-valuenow', '2')
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model:selected)',
  render: () => ({
    components: { D1CarouselPagination },
    setup() {
      const selected = ref(1)
      return { selected }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="cp-vmodel-value">Current slide: <strong>{{ selected }}</strong></span>
            <button data-testid="cp-btn-1" class="wiki-storybook-button" @click="selected = 1">Slide 1</button>
            <button data-testid="cp-btn-3" class="wiki-storybook-button" @click="selected = 3">Slide 3</button>
            <button data-testid="cp-btn-5" class="wiki-storybook-button" @click="selected = 5">Slide 5</button>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
            <D1CarouselPagination data-testid="cp-vmodel" v-model:selected="selected" :count="5" />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const slideThreeButton = canvasElement.querySelector('[data-testid="cp-btn-3"]')
    if (slideThreeButton) {
      await userEvent.click(slideThreeButton)
    }
    await expect(canvasElement.querySelector('[data-testid="cp-vmodel-value"]')).toHaveTextContent('Current slide: 3')
    const fourthBullet = canvasElement.querySelectorAll('[data-testid="cp-vmodel"] .d1-carouselPagination__item')[3]
    if (fourthBullet) {
      await userEvent.click(fourthBullet)
    }
    await expect(canvasElement.querySelector('[data-testid="cp-vmodel-value"]')).toHaveTextContent('Current slide: 4')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Кастомные слоты',
  render: () => ({
    components: { D1CarouselPagination },
    setup() {
      const selected = ref(2)
      return { selected }
    },
    template: \`
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen wiki-storybook-item--center">
          <D1CarouselPagination
            data-testid="cp-slots"
            v-model:selected="selected"
            :count="4"
            tag="nav"
            :item-attrs="{ style: 'width: auto; height: auto; padding: 4px 10px; font-size: 12px;' }"
          >
            <template #item="{ value, selected: isItemSelected }">
              <span>{{ isItemSelected ? '[' + value + ']' : value }}</span>
            </template>
          </D1CarouselPagination>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const navElement = canvasElement.querySelector('[data-testid="cp-slots"]')
    await expect(navElement?.tagName).toBe('NAV')
    const buttons = navElement?.querySelectorAll('button') ?? []
    await expect(buttons.length).toBe(4)
    await expect(buttons[1]).toHaveTextContent('[2]')
    if (buttons[2]) {
      await userEvent.click(buttons[2])
    }
    await expect(buttons[2]).toHaveAttribute('aria-selected', 'true')
    await expect(buttons[2]).toHaveTextContent('[3]')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Вертикальный режим, control=false, hideIfOne, template и слоты',
  render: () => ({
    components: { D1CarouselPagination },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1CarouselPagination data-testid="cp-vertical" :count="4" :selected="2" vertical />
          <D1CarouselPagination data-testid="cp-readonly" :count="3" :selected="1" :control="false" />
          <D1CarouselPagination data-testid="cp-hidden" :count="1" :selected="1" :hide-if-one="true" />
          <D1CarouselPagination data-testid="cp-single-visible" :count="1" :selected="1" :hide-if-one="false" />
          <D1CarouselPagination data-testid="cp-template" type="fraction" :count="6" :selected="3" template="Step [active] of [total]" />
          <D1CarouselPagination data-testid="cp-slot-fraction" type="fraction" :count="4" :selected="2">
            <template #fraction="{ binds, active, total }">
              <span v-bind="binds">Custom {{ active }}/{{ total }}</span>
            </template>
          </D1CarouselPagination>
          <D1CarouselPagination data-testid="cp-slot-progress" type="progressbar" :count="4" :selected="2">
            <template #progress="{ binds, percent }">
              <div v-bind="binds">Pct {{ percent }}%</div>
            </template>
          </D1CarouselPagination>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="cp-vertical"]')).toHaveClass('d1-carouselPagination--vertical')
    await expect(canvasElement.querySelector('[data-testid="cp-hidden"]')).toBeNull()
    await expect(canvasElement.querySelector('[data-testid="cp-single-visible"]')).toBeInTheDocument()
    await expect(canvasElement.querySelector('[data-testid="cp-template"]')).toHaveTextContent('Step 3 of 6')
    await expect(canvasElement.querySelector('[data-testid="cp-slot-fraction"]')).toHaveTextContent('Custom 2/4')
    await expect(canvasElement.querySelector('[data-testid="cp-slot-progress"]')).toHaveTextContent('Pct 50%')

    const readonlyItems = canvasElement.querySelectorAll('[data-testid="cp-readonly"] .d1-carouselPagination__item')
    if (readonlyItems[2]) {
      await userEvent.click(readonlyItems[2])
    }
    await expect(readonlyItems[0]).toHaveAttribute('aria-selected', 'true')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Методы expose, события и клавиатурная навигация',
  render: () => ({
    components: { D1CarouselPagination },
    setup() {
      const paginationRef = ref<CarouselPaginationExpose>()
      const selected = ref(1)
      const lastChange = ref<number>(0)
      const onChange = (value: number) => {
        lastChange.value = value
      }
      const goNext = () => paginationRef.value?.next()
      const goPrevious = () => paginationRef.value?.previous()
      const setFour = () => paginationRef.value?.set(4)
      return { paginationRef, selected, lastChange, onChange, goNext, goPrevious, setFour }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1CarouselPagination
            ref="paginationRef"
            data-testid="cp-expose"
            v-model:selected="selected"
            :count="5"
            @change="onChange"
          />
          <div class="wiki-storybook-flex">
            <button data-testid="cp-next" class="wiki-storybook-button" @click="goNext">Next</button>
            <button data-testid="cp-set4" class="wiki-storybook-button" @click="setFour">Set 4</button>
            <button data-testid="cp-prev" class="wiki-storybook-button" @click="goPrevious">Prev</button>
          </div>
          <output data-testid="cp-state">{{ selected }}:{{ lastChange }}</output>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const nextButton = canvasElement.querySelector('[data-testid="cp-next"]')
    const setFourButton = canvasElement.querySelector('[data-testid="cp-set4"]')
    const prevButton = canvasElement.querySelector('[data-testid="cp-prev"]')
    if (nextButton) {
      await userEvent.click(nextButton)
    }
    await expect(canvasElement.querySelector('[data-testid="cp-state"]')).toHaveTextContent('2:2')
    if (setFourButton) {
      await userEvent.click(setFourButton)
    }
    await expect(canvasElement.querySelector('[data-testid="cp-state"]')).toHaveTextContent('4:4')
    if (prevButton) {
      await userEvent.click(prevButton)
    }
    await expect(canvasElement.querySelector('[data-testid="cp-state"]')).toHaveTextContent('3:3')
  }
}`,...N.parameters?.docs?.source}}}})))()}export{w as a,C as c,A as i,k as n,F as o,j as r,S as s,O as t};