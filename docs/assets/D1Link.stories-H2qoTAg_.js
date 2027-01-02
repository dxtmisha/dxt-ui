import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,V as r,Vn as i,Yn as a,b,bi as s,dr as c,rr as y,yi as u}from"./iframe-DcaNqZNv.js";import{n as _}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as v,r as p,t as m}from"./link-BAWmc8UC.js";import{n as h,t as g}from"./D1Icon-BmuZrVyG.js";import{d,f,l,n as x,o,t as S}from"./wiki-_4Is9OVk.js";var C,w;function T(){return(T=e((()=>{v(),C={size:[`xs`,`sm`,`md`,`lg`,`xl`],palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},w={...m,size:`md`}})))()}var E;function D(){return(D=e((()=>{i(),b(),v(),h(),T(),E=y({name:`D1Link`,inheritAttrs:!1,__name:`D1Link`,props:c({label:{},labelId:{},readonly:{type:Boolean},disabled:{type:Boolean},icon:{},selected:{type:Boolean},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},iconTrailing:{},iconTrailingTurnOnly:{type:Boolean},iconTrailingDirOnly:{type:Boolean},iconTrailingPalette:{type:Boolean},to:{},href:{},target:{},value:{},detail:{},index:{},ariaLabel:{},focus:{type:Boolean},underline:{type:Boolean},size:{},palette:{}},w),emits:[`click`,`clickLite`,`clickTo`],setup(e,{expose:t,emit:n}){let i=e,b=a(()=>({main:{"d1-link":!0,"d1-link--focus":i.focus,"d1-link--disabled":i.disabled,"d1-link--selected":i.selected,"d1-link--readonly":i.readonly,"d1-link--underline":i.underline,[`d1-link--size--${i.size}`]:r(C.size,i.size),[`d1-palette d1-palette--${i.palette}`]:r(C.palette,i.palette)}})),s=a(()=>({})),c=new p(`d1.link`,i,{emits:n,classes:b,styles:s,components:{icon:g}}),y=c.render();return t(c.expose()),y}})})))()}var O;function k(){return(k=e((()=>{D(),O=E})))()}var A,j,M,N;function P(){return(P=e((()=>{S(),T(),A=[{name:`ariaLabel`,type:`string`},{name:`detail`,type:`Record<string, any>`},{name:`disabled`,type:`boolean`},{name:`focus`,type:`boolean`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconProps>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`index`,type:`string | number`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`readonly`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`size`,type:`string`,option:[`xs`,`sm`,`md`,`lg`,`xl`]},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`underline`,type:`boolean`},{name:`value`,type:`EventClickValue['value']`}],j=[{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]}],M=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]}],N={component:`Link`,props:A,slots:j,events:M,defaults:w,wikiDesign:x}})))()}var F;function I(){return(I=e((()=>{f(),o(),P(),F=new d(N.component,N.props,N.defaults,N.wikiDesign,l,_)})))()}var L=t({Link:()=>H,LinkEvents:()=>W,LinkExposeMethods:()=>G,LinkIcons:()=>U,LinkSlots:()=>K,LinkTestIconModifiers:()=>Y,LinkTestNavigationAndAria:()=>J,LinkTestStates:()=>q,__namedExportsOrder:()=>X,default:()=>V}),R,z,B,V,H,U,W,G,K,q,J,Y,X;function Z(){return(Z=e((()=>{u(),k(),I(),i(),s(),{expect:R,within:z,userEvent:B}=__STORYBOOK_MODULE_TEST__,V={title:`Ui/Link`,component:O,parameters:{design:`d1`,docs:{description:{component:F.getDescription()}}},argTypes:F.getWiki(),args:F.getValues()},H={render:e=>({components:{D1Link:O},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-flex">
      <D1Link v-bind="args" label="Link" href="#example"/>
    </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-link`);await R(t).toBeInTheDocument(),await R(t?.tagName).toBe(`A`)}},U={name:`Иконки слева и справа`,render:()=>({components:{D1Link:O},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Leading icon</div>
            <D1Link href="#leading" icon="arrow_back" label="Back"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Trailing icon</div>
            <D1Link href="#trailing" icon-trailing="arrow_forward" label="Continue"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Both icons</div>
            <D1Link href="#both" icon="home" icon-trailing="arrow_forward" label="Overview"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Icon only</div>
            <D1Link href="#icon-only" icon="home" aria-label="Go home"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-link`);await R(t.length).toBe(4),await R(t[0]).toHaveClass(`d1-link--icon`),await R(t[0].querySelector(`.d1-link__icon`)).toBeInTheDocument(),await R(t[0].querySelector(`.d1-link__trailing`)).toBeNull(),await R(t[1]).not.toHaveClass(`d1-link--icon`),await R(t[1].querySelector(`.d1-link__icon`)).toBeNull(),await R(t[1].querySelector(`.d1-link__trailing`)).toBeInTheDocument(),await R(t[2]).toHaveClass(`d1-link--icon`),await R(t[2].querySelector(`.d1-link__icon`)).toBeInTheDocument(),await R(t[2].querySelector(`.d1-link__trailing`)).toBeInTheDocument(),await R(t[3]).toHaveAttribute(`aria-label`,`Go home`),await R(t[3].querySelector(`.d1-link__label`)).toBeNull()}},W={name:`События click и clickLite`,render:()=>({components:{D1Link:O},setup(){let e=n(`none`),t=n(0);return{lastEvent:e,clickCount:t,onClick:(n,r)=>{t.value+=1,e.value=`click:`+String(r.value)+`#`+String(t.value)},onClickLite:t=>{e.value=`clickLite:`+String(t.value)+`:`+JSON.stringify(t.detail??{})}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1Link
              label="Trigger action"
              icon-trailing="arrow_forward"
              value="open-details"
              :detail="{ source: 'card' }"
              @click="onClick"
              @click-lite="onClickLite"
            />
          </div>
          <div class="wiki-storybook-card">
            <div>Count: <span data-testid="click-count">{{ clickCount }}</span></div>
            <div>Last: <span data-testid="event-output">{{ lastEvent }}</span></div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=z(e),r=n.getByRole(`button`,{name:`Trigger action`});await t(`Click button-role link and trigger via Enter`,async()=>{await B.click(r),await R(n.getByTestId(`click-count`).textContent).toBe(`1`),await R(n.getByTestId(`event-output`).textContent).toBe(`clickLite:open-details:{"source":"card"}`),r.focus(),await B.keyboard(`{Enter}`),await R(n.getByTestId(`click-count`).textContent).toBe(`2`)})}},G={name:`Экспортируемые методы (getValue, getDetail)`,render:()=>({components:{D1Link:O},setup(){let e=n(),t=n(`not-checked`);return{linkReference:e,inspectedResult:t,onInspect:()=>{let n=e.value?.getValue?.(),r=e.value?.getDetail?.();t.value=String(n)+`|`+JSON.stringify(r)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-flex-align-center">
            <D1Link
              ref="linkReference"
              label="Inspected link"
              href="#inspected"
              value="guide-link"
              :detail="{ section: 'docs' }"
            />
            <button type="button" class="wiki-storybook-button" @click="onInspect">Read Expose</button>
          </div>
          <div class="wiki-storybook-card" data-testid="expose-output">{{ inspectedResult }}</div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=z(e),r=n.getByRole(`button`,{name:`Read Expose`});await t(`Call exposed getValue and getDetail`,async()=>{await B.click(r),await R(n.getByTestId(`expose-output`).textContent).toBe(`guide-link|{"section":"docs"}`)})}},K={name:`Настройка слота default`,render:()=>({components:{D1Link:O},template:`
        
        <div class="wiki-storybook-flex">
          <D1Link href="#custom-slot" icon="star" icon-trailing="arrow_forward">
            <strong data-testid="custom-slot">Custom slotted link</strong>
          </D1Link>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=z(e).getByTestId(`custom-slot`);await R(t).toBeInTheDocument(),await R(t.textContent).toBe(`Custom slotted link`)}},q={name:`Тест: Фокус, выбор, отключение, только для чтения и комбинированные состояния`,render:()=>({components:{D1Link:O},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">focus</div>
            <D1Link focus href="#focus" label="Focus"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">selected</div>
            <D1Link selected href="#selected" label="Selected"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">disabled + href</div>
            <D1Link disabled href="#disabled" label="Disabled Link"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">readonly + href</div>
            <D1Link readonly href="#readonly" label="Readonly Link"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">disabled + selected</div>
            <D1Link disabled selected label="Disabled Selected"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">readonly (button role)</div>
            <D1Link readonly label="Readonly Action"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-link`);await R(t.length).toBe(6),await R(t[0]).toHaveClass(`d1-link--focus`),await R(t[0]).toHaveAttribute(`href`,`#focus`),await R(t[1]).toHaveClass(`d1-link--selected`),await R(t[1]).toHaveAttribute(`href`,`#selected`),await R(t[2]).toHaveClass(`d1-link--disabled`),await R(t[2]).not.toHaveAttribute(`href`),await R(t[2]).toHaveAttribute(`role`,`link`),await R(t[2]).toHaveAttribute(`aria-disabled`,`true`),await R(t[2]).toHaveAttribute(`tabindex`,`-1`),await R(t[3]).toHaveClass(`d1-link--readonly`),await R(t[3]).not.toHaveAttribute(`href`),await R(t[3]).toHaveAttribute(`role`,`link`),await R(t[3]).toHaveAttribute(`aria-disabled`,`true`),await R(t[3]).toHaveAttribute(`tabindex`,`0`),await R(t[4]).toHaveClass(`d1-link--disabled`),await R(t[4]).toHaveClass(`d1-link--selected`),await R(t[4]).toHaveAttribute(`role`,`button`),await R(t[4]).toHaveAttribute(`aria-disabled`,`true`),await R(t[4]).toHaveAttribute(`tabindex`,`-1`),await R(t[5]).toHaveClass(`d1-link--readonly`),await R(t[5]).toHaveAttribute(`role`,`button`),await R(t[5]).toHaveAttribute(`aria-disabled`,`true`),await R(t[5]).toHaveAttribute(`tabindex`,`0`)}},J={name:`Тест: href, to, роль кнопки, числовой 0 label/value, labelId, index и клавиша Space`,render:()=>({components:{D1Link:O},setup(){let e=n(`none`);return{lastAction:e,onClickLite:t=>{e.value=String(t.value)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label">native href</div>
              <D1Link label="Native" href="https://example.com" :value="0"/>
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label">router to</div>
              <D1Link label="Router" to="/guide"/>
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label">label=0 + index</div>
              <D1Link :label="0" label-id="link-zero-label" index="zero-index" @click-lite="onClickLite"/>
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label">ariaLabel</div>
              <D1Link href="#aria" icon="home" aria-label="Accessible home"/>
            </div>
          </div>
          <div class="wiki-storybook-card" data-testid="nav-output">{{ lastAction }}</div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=z(e),r=e.querySelectorAll(`.d1-link`);await R(r.length).toBe(4),await R(r[0].tagName).toBe(`A`),await R(r[0]).toHaveAttribute(`href`,`https://example.com`),await R(r[0]).toHaveAttribute(`data-value`,`0`),await R(r[0]).not.toHaveAttribute(`role`),await R(r[0]).not.toHaveAttribute(`tabindex`),await R(r[1].tagName).toBe(`A`),await R(r[1]).not.toHaveAttribute(`role`),await R(r[1]).not.toHaveAttribute(`tabindex`);let i=r[2].querySelector(`.d1-link__label`);await R(i).toHaveAttribute(`id`,`link-zero-label`),await R(i?.textContent).toBe(`0`),await R(r[2]).toHaveAttribute(`role`,`button`),await R(r[2]).toHaveAttribute(`tabindex`,`0`),await R(r[3]).toHaveAttribute(`aria-label`,`Accessible home`),await t(`Activate button-role link via Space key`,async()=>{r[2].focus(),await B.keyboard(` `),await R(n.getByTestId(`nav-output`).textContent).toBe(`zero-index`)})}},Y={name:`Тест: Модификаторы иконок turn, hide, dir, palette, флаги trailing и iconAttrs`,render:()=>({components:{D1Link:O},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">iconTurn + iconDir + iconPalette</div>
            <D1Link href="#mod-main" icon="arrow_back" icon-turn icon-dir icon-palette label="Main"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">iconHide + iconAttrs</div>
            <D1Link href="#mod-hide" icon="home" icon-hide :icon-attrs="{ 'data-custom': 'link-icon-attr' }" label="Hide"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">trailing-only flags</div>
            <D1Link
              href="#mod-trailing"
              icon="home"
              icon-trailing="arrow_forward"
              icon-turn
              icon-dir
              icon-trailing-turn-only
              icon-trailing-dir-only
              icon-trailing-palette
              label="Trailing"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-link`);await R(t.length).toBe(3);let n=t[0].querySelector(`.d1-link__icon`);await R(n?.className).toContain(`--turn`),await R(n?.className).toContain(`--dir`),await R(n?.className).toContain(`--asPalette`);let r=t[1].querySelector(`.d1-link__icon`);await R(r?.className).toContain(`--hide`),await R(r).toHaveAttribute(`data-custom`,`link-icon-attr`);let i=t[2].querySelector(`.d1-link__icon`),a=t[2].querySelector(`.d1-link__trailing`);await R(i?.className).not.toContain(`--turn`),await R(i?.className).not.toContain(`--dir`),await R(a?.className).toContain(`--turn`),await R(a?.className).toContain(`--dir`),await R(a?.className).toContain(`--asPalette`)}},X=[`Link`,`LinkIcons`,`LinkEvents`,`LinkExposeMethods`,`LinkSlots`,`LinkTestStates`,`LinkTestNavigationAndAria`,`LinkTestIconModifiers`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Link },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-flex">
      <D1Link v-bind="args" label="Link" href="#example"/>
    </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-link')
    await expect(component).toBeInTheDocument()
    await expect(component?.tagName).toBe('A')
  }
  // :story-main [!] System label / Системная метка
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Иконки слева и справа',
  render: () => ({
    components: { D1Link },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Leading icon</div>
            <D1Link href="#leading" icon="arrow_back" label="Back"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Trailing icon</div>
            <D1Link href="#trailing" icon-trailing="arrow_forward" label="Continue"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Both icons</div>
            <D1Link href="#both" icon="home" icon-trailing="arrow_forward" label="Overview"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">Icon only</div>
            <D1Link href="#icon-only" icon="home" aria-label="Go home"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-link')
    await expect(items.length).toBe(4)

    await expect(items[0]).toHaveClass('d1-link--icon')
    await expect(items[0].querySelector('.d1-link__icon')).toBeInTheDocument()
    await expect(items[0].querySelector('.d1-link__trailing')).toBeNull()

    await expect(items[1]).not.toHaveClass('d1-link--icon')
    await expect(items[1].querySelector('.d1-link__icon')).toBeNull()
    await expect(items[1].querySelector('.d1-link__trailing')).toBeInTheDocument()

    await expect(items[2]).toHaveClass('d1-link--icon')
    await expect(items[2].querySelector('.d1-link__icon')).toBeInTheDocument()
    await expect(items[2].querySelector('.d1-link__trailing')).toBeInTheDocument()

    await expect(items[3]).toHaveAttribute('aria-label', 'Go home')
    await expect(items[3].querySelector('.d1-link__label')).toBeNull()
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  name: 'События click и clickLite',
  render: () => ({
    components: { D1Link },
    setup() {
      const lastEvent = ref('none')
      const clickCount = ref(0)
      const onClick = (_event: MouseEvent, payload: EventClickValue) => {
        clickCount.value += 1
        lastEvent.value = 'click:' + String(payload.value) + '#' + String(clickCount.value)
      }
      const onClickLite = (payload: EventClickValue) => {
        lastEvent.value = 'clickLite:' + String(payload.value) + ':' + JSON.stringify(payload.detail ?? {})
      }
      return { lastEvent, clickCount, onClick, onClickLite }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1Link
              label="Trigger action"
              icon-trailing="arrow_forward"
              value="open-details"
              :detail="{ source: 'card' }"
              @click="onClick"
              @click-lite="onClickLite"
            />
          </div>
          <div class="wiki-storybook-card">
            <div>Count: <span data-testid="click-count">{{ clickCount }}</span></div>
            <div>Last: <span data-testid="event-output">{{ lastEvent }}</span></div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const actionLink = canvas.getByRole('button', { name: 'Trigger action' })

    await step('Click button-role link and trigger via Enter', async () => {
      await userEvent.click(actionLink)
      await expect(canvas.getByTestId('click-count').textContent).toBe('1')
      await expect(canvas.getByTestId('event-output').textContent).toBe('clickLite:open-details:{"source":"card"}')

      actionLink.focus()
      await userEvent.keyboard('{Enter}')
      await expect(canvas.getByTestId('click-count').textContent).toBe('2')
    })
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  name: 'Экспортируемые методы (getValue, getDetail)',
  render: () => ({
    components: { D1Link },
    setup() {
      const linkReference = ref<LinkExpose>()
      const inspectedResult = ref('not-checked')
      const onInspect = () => {
        const value = linkReference.value?.getValue?.()
        const detail = linkReference.value?.getDetail?.()
        inspectedResult.value = String(value) + '|' + JSON.stringify(detail)
      }
      return { linkReference, inspectedResult, onInspect }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-flex-align-center">
            <D1Link
              ref="linkReference"
              label="Inspected link"
              href="#inspected"
              value="guide-link"
              :detail="{ section: 'docs' }"
            />
            <button type="button" class="wiki-storybook-button" @click="onInspect">Read Expose</button>
          </div>
          <div class="wiki-storybook-card" data-testid="expose-output">{{ inspectedResult }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const inspectButton = canvas.getByRole('button', { name: 'Read Expose' })

    await step('Call exposed getValue and getDetail', async () => {
      await userEvent.click(inspectButton)
      await expect(canvas.getByTestId('expose-output').textContent).toBe('guide-link|{"section":"docs"}')
    })
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  name: 'Настройка слота default',
  render: () => ({
    components: { D1Link },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Link href="#custom-slot" icon="star" icon-trailing="arrow_forward">
            <strong data-testid="custom-slot">Custom slotted link</strong>
          </D1Link>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const slotElement = canvas.getByTestId('custom-slot')
    await expect(slotElement).toBeInTheDocument()
    await expect(slotElement.textContent).toBe('Custom slotted link')
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Фокус, выбор, отключение, только для чтения и комбинированные состояния',
  render: () => ({
    components: { D1Link },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">focus</div>
            <D1Link focus href="#focus" label="Focus"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">selected</div>
            <D1Link selected href="#selected" label="Selected"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">disabled + href</div>
            <D1Link disabled href="#disabled" label="Disabled Link"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">readonly + href</div>
            <D1Link readonly href="#readonly" label="Readonly Link"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">disabled + selected</div>
            <D1Link disabled selected label="Disabled Selected"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">readonly (button role)</div>
            <D1Link readonly label="Readonly Action"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-link')
    await expect(items.length).toBe(6)

    await expect(items[0]).toHaveClass('d1-link--focus')
    await expect(items[0]).toHaveAttribute('href', '#focus')

    await expect(items[1]).toHaveClass('d1-link--selected')
    await expect(items[1]).toHaveAttribute('href', '#selected')

    await expect(items[2]).toHaveClass('d1-link--disabled')
    await expect(items[2]).not.toHaveAttribute('href')
    await expect(items[2]).toHaveAttribute('role', 'link')
    await expect(items[2]).toHaveAttribute('aria-disabled', 'true')
    await expect(items[2]).toHaveAttribute('tabindex', '-1')

    await expect(items[3]).toHaveClass('d1-link--readonly')
    await expect(items[3]).not.toHaveAttribute('href')
    await expect(items[3]).toHaveAttribute('role', 'link')
    await expect(items[3]).toHaveAttribute('aria-disabled', 'true')
    await expect(items[3]).toHaveAttribute('tabindex', '0')

    await expect(items[4]).toHaveClass('d1-link--disabled')
    await expect(items[4]).toHaveClass('d1-link--selected')
    await expect(items[4]).toHaveAttribute('role', 'button')
    await expect(items[4]).toHaveAttribute('aria-disabled', 'true')
    await expect(items[4]).toHaveAttribute('tabindex', '-1')

    await expect(items[5]).toHaveClass('d1-link--readonly')
    await expect(items[5]).toHaveAttribute('role', 'button')
    await expect(items[5]).toHaveAttribute('aria-disabled', 'true')
    await expect(items[5]).toHaveAttribute('tabindex', '0')
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Тест: href, to, роль кнопки, числовой 0 label/value, labelId, index и клавиша Space',
  render: () => ({
    components: { D1Link },
    setup() {
      const lastAction = ref('none')
      const onClickLite = (payload: EventClickValue) => {
        lastAction.value = String(payload.value)
      }
      return { lastAction, onClickLite }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label">native href</div>
              <D1Link label="Native" href="https://example.com" :value="0"/>
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label">router to</div>
              <D1Link label="Router" to="/guide"/>
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label">label=0 + index</div>
              <D1Link :label="0" label-id="link-zero-label" index="zero-index" @click-lite="onClickLite"/>
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
              <div class="wiki-storybook-item__label">ariaLabel</div>
              <D1Link href="#aria" icon="home" aria-label="Accessible home"/>
            </div>
          </div>
          <div class="wiki-storybook-card" data-testid="nav-output">{{ lastAction }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-link')
    await expect(items.length).toBe(4)

    await expect(items[0].tagName).toBe('A')
    await expect(items[0]).toHaveAttribute('href', 'https://example.com')
    await expect(items[0]).toHaveAttribute('data-value', '0')
    await expect(items[0]).not.toHaveAttribute('role')
    await expect(items[0]).not.toHaveAttribute('tabindex')

    await expect(items[1].tagName).toBe('A')
    await expect(items[1]).not.toHaveAttribute('role')
    await expect(items[1]).not.toHaveAttribute('tabindex')

    const zeroLabel = items[2].querySelector('.d1-link__label')
    await expect(zeroLabel).toHaveAttribute('id', 'link-zero-label')
    await expect(zeroLabel?.textContent).toBe('0')
    await expect(items[2]).toHaveAttribute('role', 'button')
    await expect(items[2]).toHaveAttribute('tabindex', '0')

    await expect(items[3]).toHaveAttribute('aria-label', 'Accessible home')

    await step('Activate button-role link via Space key', async () => {
      items[2].focus()
      await userEvent.keyboard(' ')
      await expect(canvas.getByTestId('nav-output').textContent).toBe('zero-index')
    })
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Модификаторы иконок turn, hide, dir, palette, флаги trailing и iconAttrs',
  render: () => ({
    components: { D1Link },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">iconTurn + iconDir + iconPalette</div>
            <D1Link href="#mod-main" icon="arrow_back" icon-turn icon-dir icon-palette label="Main"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">iconHide + iconAttrs</div>
            <D1Link href="#mod-hide" icon="home" icon-hide :icon-attrs="{ 'data-custom': 'link-icon-attr' }" label="Hide"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">trailing-only flags</div>
            <D1Link
              href="#mod-trailing"
              icon="home"
              icon-trailing="arrow_forward"
              icon-turn
              icon-dir
              icon-trailing-turn-only
              icon-trailing-dir-only
              icon-trailing-palette
              label="Trailing"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll<HTMLElement>('.d1-link')
    await expect(items.length).toBe(3)

    const firstIcon = items[0].querySelector('.d1-link__icon')
    await expect(firstIcon?.className).toContain('--turn')
    await expect(firstIcon?.className).toContain('--dir')
    await expect(firstIcon?.className).toContain('--asPalette')

    const secondIcon = items[1].querySelector('.d1-link__icon')
    await expect(secondIcon?.className).toContain('--hide')
    await expect(secondIcon).toHaveAttribute('data-custom', 'link-icon-attr')

    const thirdIcon = items[2].querySelector('.d1-link__icon')
    const thirdTrailing = items[2].querySelector('.d1-link__trailing')
    await expect(thirdIcon?.className).not.toContain('--turn')
    await expect(thirdIcon?.className).not.toContain('--dir')
    await expect(thirdTrailing?.className).toContain('--turn')
    await expect(thirdTrailing?.className).toContain('--dir')
    await expect(thirdTrailing?.className).toContain('--asPalette')
  }
}`,...Y.parameters?.docs?.source}}}})))()}export{U as a,F as c,G as i,I as l,H as n,K as o,W as r,Z as s,L as t};