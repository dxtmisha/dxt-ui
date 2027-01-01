import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as l,Vn as _,vi as h,yi as a}from"./iframe-iCmjGDZ9.js";import{t as u}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n,o,s,t as c}from"./wiki-DYkaeY2K.js";import{n as p,t as m}from"./D1Skeleton-Th4b0LdO.js";import{i,n as g,r,t as v}from"./D1Chip-dpMKzODZ.js";var y,b,x,S;function C(){return(C=e((()=>{c(),i(),y=[{name:`adaptive`,type:`string`,option:[`iconAlways`,`block`,`auto`,`iconSm`,`iconMd`,`iconLg`,`iconXl`,`icon2xl`,`fullSm`,`fullMd`,`fullLg`,`fullXl`,`full2xl`]},{name:`ariaLabel`,type:`string`},{name:`assistive`,type:`boolean`},{name:`blur`,type:`boolean`},{name:`container`,type:`string`,option:[`iconSm`,`iconMd`,`iconLg`,`iconXl`,`icon2xl`,`fullSm`,`fullMd`,`fullLg`,`fullXl`,`full2xl`]},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`focus`,type:`boolean`},{name:`grid`,type:`boolean`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconProps>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`index`,type:`string | number`},{name:`input`,type:`boolean`},{name:`inverse`,type:`boolean`},{name:`inverseContrast`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelDir`,type:`string`,option:[`ltr`,`rtl`]},{name:`labelId`,type:`string`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`roundedFull`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`size`,type:`string`,option:[`xs`,`sm`,`md`,`lg`]},{name:`tag`,type:`string`,option:[`button`,`a`,`span`]},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`textAlign`,type:`string`,option:[`left`,`center`,`right`,`between`]},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`type`,type:`string`,option:[`button`,`submit`,`reset`]},{name:`value`,type:`EventClickValue['value']`}],b=[{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]}],x=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]}],S={component:`Chip`,props:y,slots:b,events:x,defaults:r,wikiDesign:n}})))()}var w;function T(){return(T=e((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,s,u)})))()}var E=t({Chip:()=>j,ChipAdaptive:()=>P,ChipAssistive:()=>N,ChipInput:()=>M,ChipReadExpose:()=>I,ChipSkeleton:()=>F,ChipTestEvents:()=>R,ChipTestStatesAndCombinations:()=>L,__namedExportsOrder:()=>z,default:()=>A}),D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{h(),g(),T(),p(),_(),a(),{expect:D,within:O,userEvent:k}=__STORYBOOK_MODULE_TEST__,A={title:`Ui/Chip`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},j={render:e=>({components:{D1Chip:v},setup:()=>({args:e}),template:`
      <D1Chip v-bind="args" />
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-chip`);await D(t).toBeInTheDocument()}},M={name:`Ввод (input)`,render:()=>({components:{D1Chip:v},template:`
        
        <div class="wiki-storybook-flex">
          <D1Chip>Chip</D1Chip>
          <D1Chip input>Tag</D1Chip>
          <D1Chip input icon="person">Contact</D1Chip>
          <D1Chip input selected icon="tag">Keyword</D1Chip>
        </div>
      
    `})},N={name:`Вспомогательные (assistive)`,render:()=>({components:{D1Chip:v},template:`
        
        <div class="wiki-storybook-flex">
          <D1Chip>Chip</D1Chip>
          <D1Chip assistive>Chip</D1Chip>
          <D1Chip assistive icon="lightbulb">Suggestion</D1Chip>
          <D1Chip assistive selected icon="check">Recommended</D1Chip>
        </div>
      
    `})},P={name:`Адаптивные`,render:()=>({components:{D1Chip:v},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Default</div>
            <D1Chip data-testid="chip-adaptive-default" icon="star" label="Chip"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Adaptive</div>
            <D1Chip data-testid="chip-adaptive-block" adaptive="block" icon="star" label="Chip"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center wiki-storybook-container">
            <div class="wiki-storybook-item__label">Container</div>
            <D1Chip data-testid="chip-adaptive-icon" adaptive="iconAlways" icon="star" label="Chip" aria-label="Star"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await D(e.querySelector(`[data-testid="chip-adaptive-default"]`)).toBeInTheDocument(),await D(e.querySelector(`[data-testid="chip-adaptive-block"]`)).toHaveClass(`d1-chip--adaptive--block`),await D(e.querySelector(`[data-testid="chip-adaptive-icon"]`)).toHaveClass(`d1-chip--adaptive--iconAlways`)}},F={name:`Скелетон`,render:()=>({components:{D1Chip:v,D1Skeleton:m},template:`
        
        <D1Skeleton :active="true">
          <D1Chip data-testid="chip-skeleton" isSkeleton>Chip</D1Chip>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{await D(e.querySelector(`[data-testid="chip-skeleton"]`)).toBeInTheDocument()}},I={name:`Чтение текущего значения и данных`,render:()=>({components:{D1Chip:v},setup(){let e=l(),t=l(`filter`),_=l(``);return{chipReference:e,chipValue:t,output:_,inspectChip:()=>{_.value=JSON.stringify({value:e.value?.getValue?.(),detail:e.value?.getDetail?.()})}}},template:`
        <div class="wiki-storybook-flex">
          <D1Chip ref="chipReference" :value="chipValue" :detail="{ active: chipValue === 0 }" label="Filter"/>
          <button type="button" class="wiki-storybook-button" data-testid="chip-update" @click="chipValue = 0">Update filter</button>
          <button type="button" class="wiki-storybook-button" data-testid="chip-inspect" @click="inspectChip">Inspect filter</button>
          <output data-testid="chip-exposed">{{ output }}</output>
        </div>
    `}),play:async({canvasElement:e})=>{let t=O(e),l=t.getByTestId(`chip-inspect`);await k.click(l),await D(t.getByTestId(`chip-exposed`)).toHaveTextContent(`{"value":"filter","detail":{"active":false}}`),await k.click(t.getByTestId(`chip-update`)),await k.click(l),await D(t.getByTestId(`chip-exposed`)).toHaveTextContent(`{"value":0,"detail":{"active":true}}`)}},L={name:`Тест: Состояния, иконки, теги и комбинации свойств`,render:()=>({components:{D1Chip:v},template:`
        
        <div class="wiki-storybook-flex">
          <D1Chip data-testid="chip-default-span" label="Default" icon="home" icon-trailing="close" />
          <D1Chip data-testid="chip-disabled-selected" label="Disabled Selected" disabled selected />
          <D1Chip data-testid="chip-readonly" label="Readonly" readonly focus />
          <D1Chip data-testid="chip-loading" label="Loading" :loading="{ visible: true }" inverse />
          <D1Chip data-testid="chip-grid" label="Grid" grid text-align="center" />
          <D1Chip data-testid="chip-button" label="Native Button" tag="button" type="submit" />
          <D1Chip data-testid="chip-anchor" tag="a" href="/" label-id="chip-link-label" aria-label="All filters">Filters</D1Chip>
          <D1Chip data-testid="chip-hidden-icons" :icon="{ icon: 'star' }" :icon-trailing="{ icon: 'close' }" icon-hide/>
          <D1Chip data-testid="chip-trailing-turn" icon="star" icon-trailing="expand_more" icon-turn icon-trailing-turn-only/>
          <D1Chip data-testid="chip-leading-dir" icon="arrow_forward" icon-dir icon-palette :icon-attrs="{ title: 'Direction' }"/>
          <D1Chip data-testid="chip-trailing-dir" icon="star" icon-trailing="arrow_forward" icon-dir icon-trailing-dir-only icon-trailing-palette/>
          <D1Chip data-testid="chip-zero" :label="0" :value="0" />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-testid="chip-default-span"]`),l=e.querySelector(`[data-testid="chip-disabled-selected"]`),_=e.querySelector(`[data-testid="chip-readonly"]`),h=e.querySelector(`[data-testid="chip-loading"]`),a=e.querySelector(`[data-testid="chip-grid"]`),u=e.querySelector(`[data-testid="chip-button"]`),d=e.querySelector(`[data-testid="chip-zero"]`);await D(t?.tagName).toBe(`SPAN`),await D(t).toHaveAttribute(`role`,`button`),await D(t).toHaveAttribute(`tabindex`,`0`),await D(l).toHaveClass(`d1-chip--disabled`),await D(l).toHaveClass(`d1-chip--selected`),await D(l).toHaveAttribute(`aria-disabled`,`true`),await D(_).toHaveClass(`d1-chip--readonly`),await D(_).toHaveClass(`d1-chip--focus`),await D(h).toHaveClass(`d1-chip--inverse`),await D(h).toHaveAttribute(`aria-disabled`,`true`),await D(a).toHaveClass(`d1-chip--grid`),await D(a).toHaveClass(`d1-chip--textAlign--center`),await D(u?.tagName).toBe(`BUTTON`),await D(u).toHaveAttribute(`type`,`submit`);let f=e.querySelector(`[data-testid="chip-anchor"]`);await D(f?.tagName).toBe(`A`),await D(f).toHaveAttribute(`href`,`/`),await D(f).toHaveAccessibleName(`All filters`),await D(f?.querySelector(`#chip-link-label`)).toHaveTextContent(`Filters`);let n=e.querySelector(`[data-testid="chip-hidden-icons"]`);await D(n?.querySelector(`[data-event-type="icon"]`)?.className).toMatch(/--hide(?: |$)/);let o=e.querySelector(`[data-testid="chip-trailing-turn"]`);await D(o?.querySelector(`[data-event-type="icon"]`)?.className).not.toMatch(/--turn(?: |$)/),await D(o?.querySelector(`[data-event-type="icon-trailing"]`)?.className).toMatch(/--turn(?: |$)/);let s=e.querySelector(`[data-testid="chip-leading-dir"] [data-event-type="icon"]`);await D(s?.className).toMatch(/--dir(?: |$)/),await D(s?.className).toMatch(/--asPalette(?: |$)/),await D(s).toHaveAttribute(`title`,`Direction`);let c=e.querySelector(`[data-testid="chip-trailing-dir"]`);await D(c?.querySelector(`[data-event-type="icon"]`)?.className).not.toMatch(/--dir(?: |$)/);let p=c?.querySelector(`[data-event-type="icon-trailing"]`);await D(p?.className).toMatch(/--dir(?: |$)/),await D(p?.className).toMatch(/--asPalette(?: |$)/),await D(d).toHaveTextContent(`0`),await D(d).toHaveAttribute(`data-value`,`0`)}},R={name:`Тест: События клика и защита disabled`,render:()=>({components:{D1Chip:v},setup(){let e=l(`none`),t=l(0);return{lastClicked:e,clickCount:t,onClick:()=>{t.value++},onClickLite:t=>{e.value=JSON.stringify({value:t.value,detail:t.detail})}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1Chip data-testid="chip-click-active" label="Active" :index="9" :detail="{ selected: true }" @click="onClick" @click-lite="onClickLite" />
            <D1Chip data-testid="chip-click-zero" label="Zero" :value="0" :index="9" @click="onClick" @click-lite="onClickLite" />
            <D1Chip data-testid="chip-click-disabled" label="Disabled" value="blocked" disabled @click="onClick" @click-lite="onClickLite" />
          </div>
          <output data-testid="chip-last-clicked">{{ lastClicked }}</output>
          <output data-testid="chip-click-count">{{ clickCount }}</output>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=O(e),l=t.getByTestId(`chip-click-active`),_=t.getByTestId(`chip-click-disabled`);await k.click(l),await D(t.getByTestId(`chip-last-clicked`)).toHaveTextContent(`{"value":9,"detail":{"selected":true}}`),await D(t.getByTestId(`chip-click-count`)).toHaveTextContent(`1`),await k.keyboard(`{Enter}`),await k.keyboard(` `),await D(t.getByTestId(`chip-click-count`)).toHaveTextContent(`3`),await k.click(_),await D(t.getByTestId(`chip-click-count`)).toHaveTextContent(`3`),await D(t.getByTestId(`chip-last-clicked`)).toHaveTextContent(`{"value":9,"detail":{"selected":true}}`),await k.click(t.getByTestId(`chip-click-zero`)),await D(t.getByTestId(`chip-click-count`)).toHaveTextContent(`4`),await D(t.getByTestId(`chip-last-clicked`)).toHaveTextContent(`{"value":0}`)}},z=[`Chip`,`ChipInput`,`ChipAssistive`,`ChipAdaptive`,`ChipSkeleton`,`ChipReadExpose`,`ChipTestStatesAndCombinations`,`ChipTestEvents`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Chip },
    setup: () => ({ args }),
    template: \`
      <D1Chip v-bind="args" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const chipElement = canvasElement.querySelector('.d1-chip')
    await expect(chipElement).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Ввод (input)',
  render: () => ({
    components: { D1Chip },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Chip>Chip</D1Chip>
          <D1Chip input>Tag</D1Chip>
          <D1Chip input icon="person">Contact</D1Chip>
          <D1Chip input selected icon="tag">Keyword</D1Chip>
        </div>
      
    \`
  })
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Вспомогательные (assistive)',
  render: () => ({
    components: { D1Chip },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Chip>Chip</D1Chip>
          <D1Chip assistive>Chip</D1Chip>
          <D1Chip assistive icon="lightbulb">Suggestion</D1Chip>
          <D1Chip assistive selected icon="check">Recommended</D1Chip>
        </div>
      
    \`
  })
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Адаптивные',
  render: () => ({
    components: { D1Chip },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Default</div>
            <D1Chip data-testid="chip-adaptive-default" icon="star" label="Chip"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Adaptive</div>
            <D1Chip data-testid="chip-adaptive-block" adaptive="block" icon="star" label="Chip"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center wiki-storybook-container">
            <div class="wiki-storybook-item__label">Container</div>
            <D1Chip data-testid="chip-adaptive-icon" adaptive="iconAlways" icon="star" label="Chip" aria-label="Star"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="chip-adaptive-default"]')).toBeInTheDocument()
    await expect(canvasElement.querySelector('[data-testid="chip-adaptive-block"]')).toHaveClass('d1-chip--adaptive--block')
    await expect(canvasElement.querySelector('[data-testid="chip-adaptive-icon"]')).toHaveClass('d1-chip--adaptive--iconAlways')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1Chip, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <D1Chip data-testid="chip-skeleton" isSkeleton>Chip</D1Chip>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('[data-testid="chip-skeleton"]')).toBeInTheDocument()
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Чтение текущего значения и данных',
  render: () => ({
    components: { D1Chip },
    setup() {
      const chipReference = ref<ChipExpose>()
      const chipValue = ref<string | number>('filter')
      const output = ref('')
      const inspectChip = () => {
        output.value = JSON.stringify({
          value: chipReference.value?.getValue?.(),
          detail: chipReference.value?.getDetail?.()
        })
      }
      return { chipReference, chipValue, output, inspectChip }
    },
    template: \`
        <div class="wiki-storybook-flex">
          <D1Chip ref="chipReference" :value="chipValue" :detail="{ active: chipValue === 0 }" label="Filter"/>
          <button type="button" class="wiki-storybook-button" data-testid="chip-update" @click="chipValue = 0">Update filter</button>
          <button type="button" class="wiki-storybook-button" data-testid="chip-inspect" @click="inspectChip">Inspect filter</button>
          <output data-testid="chip-exposed">{{ output }}</output>
        </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const inspect = canvas.getByTestId('chip-inspect')
    await userEvent.click(inspect)
    await expect(canvas.getByTestId('chip-exposed')).toHaveTextContent('{"value":"filter","detail":{"active":false}}')
    await userEvent.click(canvas.getByTestId('chip-update'))
    await userEvent.click(inspect)
    await expect(canvas.getByTestId('chip-exposed')).toHaveTextContent('{"value":0,"detail":{"active":true}}')
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Состояния, иконки, теги и комбинации свойств',
  render: () => ({
    components: { D1Chip },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Chip data-testid="chip-default-span" label="Default" icon="home" icon-trailing="close" />
          <D1Chip data-testid="chip-disabled-selected" label="Disabled Selected" disabled selected />
          <D1Chip data-testid="chip-readonly" label="Readonly" readonly focus />
          <D1Chip data-testid="chip-loading" label="Loading" :loading="{ visible: true }" inverse />
          <D1Chip data-testid="chip-grid" label="Grid" grid text-align="center" />
          <D1Chip data-testid="chip-button" label="Native Button" tag="button" type="submit" />
          <D1Chip data-testid="chip-anchor" tag="a" href="/" label-id="chip-link-label" aria-label="All filters">Filters</D1Chip>
          <D1Chip data-testid="chip-hidden-icons" :icon="{ icon: 'star' }" :icon-trailing="{ icon: 'close' }" icon-hide/>
          <D1Chip data-testid="chip-trailing-turn" icon="star" icon-trailing="expand_more" icon-turn icon-trailing-turn-only/>
          <D1Chip data-testid="chip-leading-dir" icon="arrow_forward" icon-dir icon-palette :icon-attrs="{ title: 'Direction' }"/>
          <D1Chip data-testid="chip-trailing-dir" icon="star" icon-trailing="arrow_forward" icon-dir icon-trailing-dir-only icon-trailing-palette/>
          <D1Chip data-testid="chip-zero" :label="0" :value="0" />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const defaultSpan = canvasElement.querySelector('[data-testid="chip-default-span"]')
    const disabledSelected = canvasElement.querySelector('[data-testid="chip-disabled-selected"]')
    const readonlyChip = canvasElement.querySelector('[data-testid="chip-readonly"]')
    const loadingChip = canvasElement.querySelector('[data-testid="chip-loading"]')
    const gridChip = canvasElement.querySelector('[data-testid="chip-grid"]')
    const buttonChip = canvasElement.querySelector('[data-testid="chip-button"]')
    const zeroChip = canvasElement.querySelector('[data-testid="chip-zero"]')

    await expect(defaultSpan?.tagName).toBe('SPAN')
    await expect(defaultSpan).toHaveAttribute('role', 'button')
    await expect(defaultSpan).toHaveAttribute('tabindex', '0')

    await expect(disabledSelected).toHaveClass('d1-chip--disabled')
    await expect(disabledSelected).toHaveClass('d1-chip--selected')
    await expect(disabledSelected).toHaveAttribute('aria-disabled', 'true')

    await expect(readonlyChip).toHaveClass('d1-chip--readonly')
    await expect(readonlyChip).toHaveClass('d1-chip--focus')

    await expect(loadingChip).toHaveClass('d1-chip--inverse')
    await expect(loadingChip).toHaveAttribute('aria-disabled', 'true')
    await expect(gridChip).toHaveClass('d1-chip--grid')
    await expect(gridChip).toHaveClass('d1-chip--textAlign--center')
    await expect(buttonChip?.tagName).toBe('BUTTON')
    await expect(buttonChip).toHaveAttribute('type', 'submit')
    const link = canvasElement.querySelector('[data-testid="chip-anchor"]')
    await expect(link?.tagName).toBe('A')
    await expect(link).toHaveAttribute('href', '/')
    await expect(link).toHaveAccessibleName('All filters')
    await expect(link?.querySelector('#chip-link-label')).toHaveTextContent('Filters')
    const hiddenIcons = canvasElement.querySelector('[data-testid="chip-hidden-icons"]')
    await expect(hiddenIcons?.querySelector('[data-event-type="icon"]')?.className).toMatch(/--hide(?: |$)/)
    const trailingTurn = canvasElement.querySelector('[data-testid="chip-trailing-turn"]')
    await expect(trailingTurn?.querySelector('[data-event-type="icon"]')?.className).not.toMatch(/--turn(?: |$)/)
    await expect(trailingTurn?.querySelector('[data-event-type="icon-trailing"]')?.className).toMatch(/--turn(?: |$)/)
    const leadingDirection = canvasElement.querySelector('[data-testid="chip-leading-dir"] [data-event-type="icon"]')
    await expect(leadingDirection?.className).toMatch(/--dir(?: |$)/)
    await expect(leadingDirection?.className).toMatch(/--asPalette(?: |$)/)
    await expect(leadingDirection).toHaveAttribute('title', 'Direction')
    const trailingDirection = canvasElement.querySelector('[data-testid="chip-trailing-dir"]')
    await expect(trailingDirection?.querySelector('[data-event-type="icon"]')?.className).not.toMatch(/--dir(?: |$)/)
    const trailingIcon = trailingDirection?.querySelector('[data-event-type="icon-trailing"]')
    await expect(trailingIcon?.className).toMatch(/--dir(?: |$)/)
    await expect(trailingIcon?.className).toMatch(/--asPalette(?: |$)/)
    await expect(zeroChip).toHaveTextContent('0')
    await expect(zeroChip).toHaveAttribute('data-value', '0')
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Тест: События клика и защита disabled',
  render: () => ({
    components: { D1Chip },
    setup() {
      const lastClicked = ref('none')
      const clickCount = ref(0)
      const onClick = () => {
        clickCount.value++
      }
      const onClickLite = (payload: { value?: unknown, detail?: Record<string, unknown> }) => {
        lastClicked.value = JSON.stringify({ value: payload.value, detail: payload.detail })
      }
      return { lastClicked, clickCount, onClick, onClickLite }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1Chip data-testid="chip-click-active" label="Active" :index="9" :detail="{ selected: true }" @click="onClick" @click-lite="onClickLite" />
            <D1Chip data-testid="chip-click-zero" label="Zero" :value="0" :index="9" @click="onClick" @click-lite="onClickLite" />
            <D1Chip data-testid="chip-click-disabled" label="Disabled" value="blocked" disabled @click="onClick" @click-lite="onClickLite" />
          </div>
          <output data-testid="chip-last-clicked">{{ lastClicked }}</output>
          <output data-testid="chip-click-count">{{ clickCount }}</output>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const activeChip = canvas.getByTestId('chip-click-active')
    const disabledChip = canvas.getByTestId('chip-click-disabled')
    await userEvent.click(activeChip)
    await expect(canvas.getByTestId('chip-last-clicked')).toHaveTextContent('{"value":9,"detail":{"selected":true}}')
    await expect(canvas.getByTestId('chip-click-count')).toHaveTextContent('1')
    await userEvent.keyboard('{Enter}')
    await userEvent.keyboard(' ')
    await expect(canvas.getByTestId('chip-click-count')).toHaveTextContent('3')
    await userEvent.click(disabledChip)
    await expect(canvas.getByTestId('chip-click-count')).toHaveTextContent('3')
    await expect(canvas.getByTestId('chip-last-clicked')).toHaveTextContent('{"value":9,"detail":{"selected":true}}')
    await userEvent.click(canvas.getByTestId('chip-click-zero'))
    await expect(canvas.getByTestId('chip-click-count')).toHaveTextContent('4')
    await expect(canvas.getByTestId('chip-last-clicked')).toHaveTextContent('{"value":0}')
  }
}`,...R.parameters?.docs?.source}}}})))()}export{I as a,B as c,M as i,w as l,P as n,F as o,N as r,E as s,j as t,T as u};