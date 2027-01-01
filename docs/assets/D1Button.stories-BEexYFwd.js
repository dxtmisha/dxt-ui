import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as m,Vn as l,vi as h,yi as a}from"./iframe-BzIxgMt0.js";import{n}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{i,n as c,r,t as u}from"./D1Button-BM7hWH0O.js";import{d,f,n as p,o,s,t as g}from"./wiki-B-HQl-Q9.js";import{n as _,t as v}from"./D1Skeleton-CPlE4ah8.js";var y,b,x,S;function C(){return(C=e((()=>{g(),i(),y=[{name:`adaptive`,type:`string`,option:[`iconAlways`,`block`,`auto`,`iconSm`,`iconMd`,`iconLg`,`iconXl`,`icon2xl`,`fullSm`,`fullMd`,`fullLg`,`fullXl`,`full2xl`]},{name:`ariaLabel`,type:`string`},{name:`blur`,type:`boolean`},{name:`container`,type:`string`,option:[`iconSm`,`iconMd`,`iconLg`,`iconXl`,`icon2xl`,`fullSm`,`fullMd`,`fullLg`,`fullXl`,`full2xl`]},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`focus`,type:`boolean`},{name:`grid`,type:`boolean`},{name:`hasLabelMinWidth`,type:`boolean`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconProps>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`index`,type:`string | number`},{name:`inverse`,type:`boolean`},{name:`inverseContrast`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelDir`,type:`string`,option:[`ltr`,`rtl`]},{name:`labelId`,type:`string`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`outline`,type:`boolean`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`primary`,type:`boolean`},{name:`readonly`,type:`boolean`},{name:`roundedFull`,type:`boolean`},{name:`secondary`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`size`,type:`string`,option:[`xs`,`sm`,`md`,`lg`,`xl`]},{name:`tag`,type:`string`,option:[`button`,`a`,`span`]},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`text`,type:`boolean`},{name:`textAlign`,type:`string`,option:[`left`,`center`,`right`,`between`]},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`type`,type:`string`,option:[`button`,`submit`,`reset`]},{name:`value`,type:`EventClickValue['value']`}],b=[{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]}],x=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]}],S={component:`Button`,props:y,slots:b,events:x,defaults:r,wikiDesign:p}})))()}var w;function T(){return(T=e((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,s,n)})))()}var E=t({Button:()=>j,ButtonAdaptive:()=>I,ButtonEvents:()=>R,ButtonExpose:()=>z,ButtonOutline:()=>P,ButtonPrimary:()=>M,ButtonSecondary:()=>N,ButtonSkeleton:()=>L,ButtonSlots:()=>B,ButtonTestPropsAndIcons:()=>W,ButtonTestStates:()=>V,ButtonTestTagsAndTypes:()=>H,ButtonTestTokensAndModifiers:()=>U,ButtonText:()=>F,__namedExportsOrder:()=>G,default:()=>A}),D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{h(),c(),T(),_(),l(),a(),{expect:D,within:O,userEvent:k}=__STORYBOOK_MODULE_TEST__,A={title:`Ui/Button`,component:u,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},j={render:e=>({components:{D1Button:u},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-flex">
      <D1Button v-bind="args">Button</D1Button>
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-button`);await D(t).toBeInTheDocument(),await D(t).toHaveTextContent(`Button`)}},M={name:`Основные (primary)`,render:()=>({components:{D1Button:u},template:`
        
        <div class="wiki-storybook-flex">
          <D1Button primary label="Primary"/>
          <D1Button primary icon="home" label="With Icon"/>
          <D1Button primary selected label="Selected"/>
          <D1Button primary disabled label="Disabled"/>
        </div>
      
    `})},N={name:`Второстепенные (secondary)`,render:()=>({components:{D1Button:u},template:`
        
        <div class="wiki-storybook-flex">
          <D1Button secondary label="Secondary"/>
          <D1Button secondary icon="home" label="With Icon"/>
          <D1Button secondary selected label="Selected"/>
          <D1Button secondary disabled label="Disabled"/>
        </div>
      
    `})},P={name:`Контурные (outline)`,render:()=>({components:{D1Button:u},template:`
        
        <div class="wiki-storybook-flex">
          <D1Button outline label="Outline"/>
          <D1Button outline icon="home" label="With Icon"/>
          <D1Button outline selected label="Selected"/>
          <D1Button outline disabled label="Disabled"/>
        </div>
      
    `})},F={name:`Текстовые (text)`,render:()=>({components:{D1Button:u},template:`
        
        <div class="wiki-storybook-flex">
          <D1Button text label="Text"/>
          <D1Button text icon="home" label="With Icon"/>
          <D1Button text selected label="Selected"/>
          <D1Button text disabled label="Disabled"/>
        </div>
      
    `})},I={name:`Адаптивные`,render:()=>({components:{D1Button:u},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Default</div>
            <D1Button icon="home" label="Button"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Adaptive block</div>
            <D1Button adaptive="block" icon="home" label="Block Button"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Adaptive auto</div>
            <D1Button adaptive="auto" icon="home" label="Auto Width"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Adaptive iconAlways</div>
            <D1Button adaptive="iconAlways" icon="home" label="Icon Only"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-button`);await D(t.length).toBe(4),await D(t[0]).toBeInTheDocument(),await D(t[1]).toHaveClass(`d1-button--adaptive--block`),await D(t[2]).toHaveClass(`d1-button--adaptive--auto`),await D(t[3]).toHaveClass(`d1-button--adaptive--iconAlways`)}},L={name:`Скелетон`,render:()=>({components:{D1Button:u,D1Skeleton:v},template:`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex">
            <D1Button is-skeleton label="Loading Action"/>
            <D1Button is-skeleton inverse label="Confirming..."/>
          </div>
        </D1Skeleton>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-button`);await D(t.length).toBe(2),await D(t[0].className).toContain(`skeleton__background`),await D(t[1].className).toContain(`skeleton__background`)}},R={name:`События (Click & ClickLite)`,render:()=>({components:{D1Button:u},setup(){let e=m(0),t=m(0),l=m(``);return{clickCount:e,clickLiteCount:t,lastDetail:l,onClick:(t,m)=>{e.value++,l.value=`Clicked at `+t.clientX+`x`+t.clientY},onClickLite:e=>{t.value++}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1Button label="Click Me" @click="onClick" @click-lite="onClickLite"/>
          </div>
          <div class="wiki-storybook-card">
            <div>Clicks: <span class="click-counter">{{ clickCount }}</span></div>
            <div>Lite Clicks: <span class="click-lite-counter">{{ clickLiteCount }}</span></div>
            <div>Detail: <span class="click-detail">{{ lastDetail }}</span></div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let m=O(e).getByText(`Click Me`),l=e.querySelector(`.click-counter`),h=e.querySelector(`.click-lite-counter`);await D(l).toHaveTextContent(`0`),await D(h).toHaveTextContent(`0`),await t(`Click button`,async()=>{await k.click(m)}),await D(l).toHaveTextContent(`1`),await D(h).toHaveTextContent(`1`)}},z={name:`Экспорт методов (getValue & getDetail)`,render:()=>({components:{D1Button:u},setup(){let e=m(),t=m(``),l=m(``);return{buttonReference:e,exposedValue:t,exposedDetail:l,onInspect:()=>{e.value&&(t.value=String(e.value.getValue?.()??``),l.value=JSON.stringify(e.value.getDetail?.()??{}))}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1Button
              ref="buttonReference"
              label="Action with Data"
              value="order-submit-action"
              :detail="{ orderId: 4096, verified: true }"
            />
            <button class="wiki-storybook-button inspect-button" @click="onInspect">
              Inspect Expose
            </button>
          </div>
          <div class="wiki-storybook-card">
            <div>Value: <span class="exposed-value">{{ exposedValue }}</span></div>
            <div>Detail: <span class="exposed-detail">{{ exposedDetail }}</span></div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let m=O(e).getByText(`Inspect Expose`),l=e.querySelector(`.exposed-value`),h=e.querySelector(`.exposed-detail`);await t(`Inspect exposed values`,async()=>{await k.click(m)}),await D(l).toHaveTextContent(`order-submit-action`),await D(h).toHaveTextContent(`orderId`)}},B={name:`Слоты (default)`,render:()=>({components:{D1Button:u},template:`
        
        <div class="wiki-storybook-flex">
          <D1Button>
            <template #default>
              <span>Custom <strong>Rich Default</strong> Content</span>
            </template>
          </D1Button>
          <D1Button icon="star">
            <template #default>
              <span>Custom <em>Icon Slot</em></span>
            </template>
          </D1Button>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-button`);await D(t.length).toBe(2),await D(t[0]).toHaveTextContent(`Rich Default`),await D(t[1]).toHaveTextContent(`Icon Slot`)}},V={name:`Тест: Отключенное, только для чтения, загрузка, фокус и комбинированные состояния`,render:()=>({components:{D1Button:u},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1Button disabled label="Disabled"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">readonly</div>
            <D1Button readonly label="Readonly"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">loading</div>
            <D1Button loading label="Loading"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">focus</div>
            <D1Button focus label="Focus"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">disabled + selected</div>
            <D1Button disabled selected label="Disabled Selected"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">loading + disabled</div>
            <D1Button loading disabled label="Loading Disabled"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-button`);await D(t.length).toBe(6),await D(t[0]).toHaveClass(`d1-button--disabled`),await D(t[0]).toBeDisabled(),await D(t[1]).toHaveClass(`d1-button--readonly`),await D(t[2].querySelector(`.d1-button__loading`)).toBeInTheDocument(),await D(t[2]).toHaveAttribute(`aria-disabled`,`true`),await D(t[3]).toHaveClass(`d1-button--focus`),await D(t[4]).toHaveClass(`d1-button--disabled`),await D(t[4]).toHaveClass(`d1-button--selected`),await D(t[4]).toBeDisabled(),await D(t[5].querySelector(`.d1-button__loading`)).toBeInTheDocument(),await D(t[5]).toHaveClass(`d1-button--disabled`),await D(t[5]).toBeDisabled()}},H={name:`Тест: Полиморфизм тегов, атрибуты ссылок и типы кнопок`,render:()=>({components:{D1Button:u},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">tag: button (submit)</div>
            <D1Button tag="button" type="submit" label="Submit Form"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">tag: a (href + target)</div>
            <D1Button href="https://example.com" target="_blank" label="External Link"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">tag: a (to)</div>
            <D1Button to="/dashboard" label="Router Link"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">tag: span (custom)</div>
            <D1Button tag="span" aria-label="Accessible Span" label="Span Button"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-button`);await D(t.length).toBe(4),D(t[0].tagName).toBe(`BUTTON`),await D(t[0]).toHaveAttribute(`type`,`submit`),D(t[1].tagName).toBe(`A`),await D(t[1]).toHaveAttribute(`href`,`https://example.com`),await D(t[1]).toHaveAttribute(`target`,`_blank`),D(t[2].tagName).toBe(`A`),D(t[3].tagName).toBe(`SPAN`),await D(t[3]).toHaveAttribute(`role`,`button`),await D(t[3]).toHaveAttribute(`tabindex`,`0`),await D(t[3]).toHaveAttribute(`aria-label`,`Accessible Span`)}},U={name:`Тест: Инвертированные, сеточные и выравнивающие модификаторы`,render:()=>({components:{D1Button:u},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">inverse</div>
            <D1Button inverse label="Inverse Button"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">grid</div>
            <D1Button grid icon="home" label="Grid Layout"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">textAlign: left</div>
            <D1Button text-align="left" adaptive="block" label="Left Aligned"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">textAlign: center</div>
            <D1Button text-align="center" adaptive="block" label="Center Aligned"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">textAlign: right</div>
            <D1Button text-align="right" adaptive="block" label="Right Aligned"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-button`);await D(t.length).toBe(5),await D(t[0]).toHaveClass(`d1-button--inverse`),await D(t[1]).toHaveClass(`d1-button--grid`),await D(t[2]).toHaveClass(`d1-button--textAlign--left`),await D(t[3]).toHaveClass(`d1-button--textAlign--center`),await D(t[4]).toHaveClass(`d1-button--textAlign--right`)}},W={name:`Тест: ID метки, модификаторы иконки и нулевое значение/метка`,render:()=>({components:{D1Button:u},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">labelId + value=0</div>
            <D1Button label="Custom Label" label-id="button-custom-label" :value="0"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">label=0 + value=0</div>
            <D1Button :label="0" :value="0"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">iconTurn</div>
            <D1Button icon="home" icon-turn label="Turned Icon"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">iconHide</div>
            <D1Button icon="home" icon-hide label="Hidden Icon"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">iconAttrs</div>
            <D1Button icon="home" :icon-attrs="{ 'data-custom': 'icon-attr' }" label="Icon Attrs"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-button`);await D(t.length).toBe(5),await D(t[0].querySelector(`#button-custom-label`)).toBeInTheDocument(),await D(t[0]).toHaveAttribute(`data-value`,`0`),await D(t[1]).toHaveTextContent(`0`),await D(t[1]).toHaveAttribute(`data-value`,`0`),await D(t[2]).toHaveClass(`d1-button--icon`),await D(t[2].querySelector(`.d1-button__icon`)?.className).toContain(`--turn`),await D(t[3]).toHaveClass(`d1-button--icon`),await D(t[3].querySelector(`.d1-button__icon`)?.className).toContain(`--hide`),await D(t[4].querySelector(`.d1-button__icon`)).toHaveAttribute(`data-custom`,`icon-attr`)}},G=[`Button`,`ButtonPrimary`,`ButtonSecondary`,`ButtonOutline`,`ButtonText`,`ButtonAdaptive`,`ButtonSkeleton`,`ButtonEvents`,`ButtonExpose`,`ButtonSlots`,`ButtonTestStates`,`ButtonTestTagsAndTypes`,`ButtonTestTokensAndModifiers`,`ButtonTestPropsAndIcons`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Button },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-flex">
      <D1Button v-bind="args">Button</D1Button>
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-button')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveTextContent('Button')
  }
  // :story-main [!] System label / Системная метка
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Основные (primary)',
  render: () => ({
    components: { D1Button },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Button primary label="Primary"/>
          <D1Button primary icon="home" label="With Icon"/>
          <D1Button primary selected label="Selected"/>
          <D1Button primary disabled label="Disabled"/>
        </div>
      
    \`
  })
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Второстепенные (secondary)',
  render: () => ({
    components: { D1Button },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Button secondary label="Secondary"/>
          <D1Button secondary icon="home" label="With Icon"/>
          <D1Button secondary selected label="Selected"/>
          <D1Button secondary disabled label="Disabled"/>
        </div>
      
    \`
  })
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Контурные (outline)',
  render: () => ({
    components: { D1Button },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Button outline label="Outline"/>
          <D1Button outline icon="home" label="With Icon"/>
          <D1Button outline selected label="Selected"/>
          <D1Button outline disabled label="Disabled"/>
        </div>
      
    \`
  })
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Текстовые (text)',
  render: () => ({
    components: { D1Button },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Button text label="Text"/>
          <D1Button text icon="home" label="With Icon"/>
          <D1Button text selected label="Selected"/>
          <D1Button text disabled label="Disabled"/>
        </div>
      
    \`
  })
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Адаптивные',
  render: () => ({
    components: { D1Button },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Default</div>
            <D1Button icon="home" label="Button"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Adaptive block</div>
            <D1Button adaptive="block" icon="home" label="Block Button"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Adaptive auto</div>
            <D1Button adaptive="auto" icon="home" label="Auto Width"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Adaptive iconAlways</div>
            <D1Button adaptive="iconAlways" icon="home" label="Icon Only"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-button')
    await expect(items.length).toBe(4)

    await expect(items[0]).toBeInTheDocument()
    await expect(items[1]).toHaveClass('d1-button--adaptive--block')
    await expect(items[2]).toHaveClass('d1-button--adaptive--auto')
    await expect(items[3]).toHaveClass('d1-button--adaptive--iconAlways')
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Скелетон',
  render: () => ({
    components: { D1Button, D1Skeleton },
    template: \`
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex">
            <D1Button is-skeleton label="Loading Action"/>
            <D1Button is-skeleton inverse label="Confirming..."/>
          </div>
        </D1Skeleton>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-button')
    await expect(items.length).toBe(2)

    await expect(items[0].className).toContain('skeleton__background')
    await expect(items[1].className).toContain('skeleton__background')
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'События (Click & ClickLite)',
  render: () => ({
    components: { D1Button },
    setup() {
      const clickCount = ref(0)
      const clickLiteCount = ref(0)
      const lastDetail = ref('')

      const onClick = (event: MouseEvent, _value?: EventClickValue) => {
        clickCount.value++
        lastDetail.value = 'Clicked at ' + event.clientX + 'x' + event.clientY
      }

      const onClickLite = (_value?: EventClickValue) => {
        clickLiteCount.value++
      }

      return {
        clickCount,
        clickLiteCount,
        lastDetail,
        onClick,
        onClickLite
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1Button label="Click Me" @click="onClick" @click-lite="onClickLite"/>
          </div>
          <div class="wiki-storybook-card">
            <div>Clicks: <span class="click-counter">{{ clickCount }}</span></div>
            <div>Lite Clicks: <span class="click-lite-counter">{{ clickLiteCount }}</span></div>
            <div>Detail: <span class="click-detail">{{ lastDetail }}</span></div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const button = canvas.getByText('Click Me')
    const counter = canvasElement.querySelector<HTMLElement>('.click-counter')
    const liteCounter = canvasElement.querySelector<HTMLElement>('.click-lite-counter')

    await expect(counter).toHaveTextContent('0')
    await expect(liteCounter).toHaveTextContent('0')
    await step('Click button', async () => {
      await userEvent.click(button)
    })
    await expect(counter).toHaveTextContent('1')
    await expect(liteCounter).toHaveTextContent('1')
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Экспорт методов (getValue & getDetail)',
  render: () => ({
    components: { D1Button },
    setup() {
      const buttonReference = ref()
      const exposedValue = ref('')
      const exposedDetail = ref('')

      const onInspect = () => {
        if (buttonReference.value) {
          exposedValue.value = String(buttonReference.value.getValue?.() ?? '')
          exposedDetail.value = JSON.stringify(buttonReference.value.getDetail?.() ?? {})
        }
      }

      return {
        buttonReference,
        exposedValue,
        exposedDetail,
        onInspect
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1Button
              ref="buttonReference"
              label="Action with Data"
              value="order-submit-action"
              :detail="{ orderId: 4096, verified: true }"
            />
            <button class="wiki-storybook-button inspect-button" @click="onInspect">
              Inspect Expose
            </button>
          </div>
          <div class="wiki-storybook-card">
            <div>Value: <span class="exposed-value">{{ exposedValue }}</span></div>
            <div>Detail: <span class="exposed-detail">{{ exposedDetail }}</span></div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const inspectButton = canvas.getByText('Inspect Expose')
    const valueOutput = canvasElement.querySelector<HTMLElement>('.exposed-value')
    const detailOutput = canvasElement.querySelector<HTMLElement>('.exposed-detail')

    await step('Inspect exposed values', async () => {
      await userEvent.click(inspectButton)
    })

    await expect(valueOutput).toHaveTextContent('order-submit-action')
    await expect(detailOutput).toHaveTextContent('orderId')
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Слоты (default)',
  render: () => ({
    components: { D1Button },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Button>
            <template #default>
              <span>Custom <strong>Rich Default</strong> Content</span>
            </template>
          </D1Button>
          <D1Button icon="star">
            <template #default>
              <span>Custom <em>Icon Slot</em></span>
            </template>
          </D1Button>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-button')
    await expect(items.length).toBe(2)

    await expect(items[0]).toHaveTextContent('Rich Default')
    await expect(items[1]).toHaveTextContent('Icon Slot')
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Отключенное, только для чтения, загрузка, фокус и комбинированные состояния',
  render: () => ({
    components: { D1Button },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1Button disabled label="Disabled"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">readonly</div>
            <D1Button readonly label="Readonly"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">loading</div>
            <D1Button loading label="Loading"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">focus</div>
            <D1Button focus label="Focus"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">disabled + selected</div>
            <D1Button disabled selected label="Disabled Selected"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">loading + disabled</div>
            <D1Button loading disabled label="Loading Disabled"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-button')
    await expect(items.length).toBe(6)

    // 1. disabled
    await expect(items[0]).toHaveClass('d1-button--disabled')
    await expect(items[0]).toBeDisabled()

    // 2. readonly
    await expect(items[1]).toHaveClass('d1-button--readonly')

    // 3. loading: has loading sub-class, progress indicator, and aria-disabled
    await expect(items[2].querySelector('.d1-button__loading')).toBeInTheDocument()
    await expect(items[2]).toHaveAttribute('aria-disabled', 'true')

    // 4. focus
    await expect(items[3]).toHaveClass('d1-button--focus')

    // 5. disabled + selected
    await expect(items[4]).toHaveClass('d1-button--disabled')
    await expect(items[4]).toHaveClass('d1-button--selected')
    await expect(items[4]).toBeDisabled()

    // 6. loading + disabled
    await expect(items[5].querySelector('.d1-button__loading')).toBeInTheDocument()
    await expect(items[5]).toHaveClass('d1-button--disabled')
    await expect(items[5]).toBeDisabled()
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Полиморфизм тегов, атрибуты ссылок и типы кнопок',
  render: () => ({
    components: { D1Button },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">tag: button (submit)</div>
            <D1Button tag="button" type="submit" label="Submit Form"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">tag: a (href + target)</div>
            <D1Button href="https://example.com" target="_blank" label="External Link"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">tag: a (to)</div>
            <D1Button to="/dashboard" label="Router Link"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">tag: span (custom)</div>
            <D1Button tag="span" aria-label="Accessible Span" label="Span Button"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-button')
    await expect(items.length).toBe(4)

    // 1. Tag button with type submit
    expect(items[0].tagName).toBe('BUTTON')
    await expect(items[0]).toHaveAttribute('type', 'submit')

    // 2. Tag a with href and target
    expect(items[1].tagName).toBe('A')
    await expect(items[1]).toHaveAttribute('href', 'https://example.com')
    await expect(items[1]).toHaveAttribute('target', '_blank')

    // 3. Tag a when to prop is supplied
    expect(items[2].tagName).toBe('A')

    // 4. Tag span with role button and tabindex
    expect(items[3].tagName).toBe('SPAN')
    await expect(items[3]).toHaveAttribute('role', 'button')
    await expect(items[3]).toHaveAttribute('tabindex', '0')
    await expect(items[3]).toHaveAttribute('aria-label', 'Accessible Span')
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Инвертированные, сеточные и выравнивающие модификаторы',
  render: () => ({
    components: { D1Button },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">inverse</div>
            <D1Button inverse label="Inverse Button"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">grid</div>
            <D1Button grid icon="home" label="Grid Layout"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">textAlign: left</div>
            <D1Button text-align="left" adaptive="block" label="Left Aligned"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">textAlign: center</div>
            <D1Button text-align="center" adaptive="block" label="Center Aligned"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">textAlign: right</div>
            <D1Button text-align="right" adaptive="block" label="Right Aligned"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-button')
    await expect(items.length).toBe(5)

    await expect(items[0]).toHaveClass('d1-button--inverse')
    await expect(items[1]).toHaveClass('d1-button--grid')
    await expect(items[2]).toHaveClass('d1-button--textAlign--left')
    await expect(items[3]).toHaveClass('d1-button--textAlign--center')
    await expect(items[4]).toHaveClass('d1-button--textAlign--right')
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'Тест: ID метки, модификаторы иконки и нулевое значение/метка',
  render: () => ({
    components: { D1Button },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">labelId + value=0</div>
            <D1Button label="Custom Label" label-id="button-custom-label" :value="0"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">label=0 + value=0</div>
            <D1Button :label="0" :value="0"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">iconTurn</div>
            <D1Button icon="home" icon-turn label="Turned Icon"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">iconHide</div>
            <D1Button icon="home" icon-hide label="Hidden Icon"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <div class="wiki-storybook-item__label">iconAttrs</div>
            <D1Button icon="home" :icon-attrs="{ 'data-custom': 'icon-attr' }" label="Icon Attrs"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-button')
    await expect(items.length).toBe(5)

    await expect(items[0].querySelector('#button-custom-label')).toBeInTheDocument()
    await expect(items[0]).toHaveAttribute('data-value', '0')
    await expect(items[1]).toHaveTextContent('0')
    await expect(items[1]).toHaveAttribute('data-value', '0')
    await expect(items[2]).toHaveClass('d1-button--icon')
    await expect(items[2].querySelector('.d1-button__icon')?.className).toContain('--turn')
    await expect(items[3]).toHaveClass('d1-button--icon')
    await expect(items[3].querySelector('.d1-button__icon')?.className).toContain('--hide')
    await expect(items[4].querySelector('.d1-button__icon')).toHaveAttribute('data-custom', 'icon-attr')
  }
}`,...W.parameters?.docs?.source}}}})))()}export{P as a,L as c,E as d,K as f,z as i,B as l,T as m,I as n,M as o,w as p,R as r,N as s,j as t,F as u};