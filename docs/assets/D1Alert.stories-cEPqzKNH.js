import{n as B,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as f,V as e,Vn as i,Yn as a,b,dr as h,rr as c,vi as l,yi as u}from"./iframe-iCmjGDZ9.js";import{t as d}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{n,r as p,t as ee}from"./alert-B_hZxBO4.js";import{d as te,f as ne,n as m,o as re,s,t as g}from"./wiki-DYkaeY2K.js";import{n as _,t as v}from"./Button-DAdgroZg.js";import{n as y,t as o}from"./Actions-Cze7kUzO.js";import{n as x,t as ie}from"./Icon-0hP5yHgO.js";import{n as S,t as C}from"./D1AlertLink-BIGo1Tgi.js";var w;function T(){return(T=B((()=>{S(),w=C})))()}var E,D;function O(){return(O=B((()=>{n(),E={palette:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},D={...p,iconClose:`close`,secondary:!0}})))()}var k;function A(){return(A=B((()=>{i(),b(),n(),x(),_(),y(),T(),O(),k=c({name:`D1Alert`,inheritAttrs:!1,__name:`D1Alert`,props:h({label:{},labelId:{},description:{},descriptionId:{},icon:{},selected:{type:Boolean},iconTurn:{type:Boolean},iconHide:{type:Boolean},iconDir:{type:Boolean},iconPalette:{type:Boolean},iconAttrs:{},iconTrailing:{},iconTrailingTurnOnly:{type:Boolean},iconTrailingDirOnly:{type:Boolean},iconTrailingPalette:{type:Boolean},links:{},linksAttrs:{},actionsHide:{type:Boolean},actionsList:{},actionsSecondary:{},actionsAttrs:{},role:{},ariaLive:{},textClose:{type:[String,Function]},isSkeleton:{type:Boolean},button:{},iconClose:{},closeButton:{type:Boolean},itemCenter:{type:Boolean},primary:{type:Boolean},secondary:{type:Boolean},blur:{type:Boolean},palette:{}},D),emits:[`link`,`linkLite`,`actions`,`actionsLite`,`actionsTo`,`click`,`clickLite`,`clickTo`,`close`],setup(r,{expose:t,emit:f}){let i=r,b=a(()=>({main:{"d1-alert":!0,"d1-alert--itemCenter":i.itemCenter,"d1-alert--primary":i.primary,"d1-alert--secondary":i.secondary&&!i.primary,"d1-alert--blur":i.blur,[`d1-palette d1-palette--${i.palette}`]:e(E.palette,i.palette)}})),h=a(()=>({})),c=new ee(`d1.alert`,i,{emits:f,classes:b,styles:h,components:{icon:ie,button:v,actions:o,alertLink:w},compMod:{actions:{padding:`none`,paddingByIndent:!1},buttonClose:{secondary:!0,roundedFull:!0,size:`xs`,inverse:!0}}}),l=c.render();return t(c.expose()),l}})})))()}var j;function M(){return(M=B((()=>{A(),j=k})))()}var N,P,F,I;function L(){return(L=B((()=>{g(),O(),N=[{name:`actionsAttrs`,type:`ConstrBind<ActionsProps>`},{name:`actionsHide`,type:`boolean`},{name:`actionsList`,type:`ConstrBind<ButtonProps>[]`},{name:`actionsSecondary`,type:`ConstrBind<ButtonProps>[]`},{name:`ariaLive`,type:`string`,option:[`off`,`polite`,`assertive`]},{name:`blur`,type:`boolean`},{name:`button`,type:`string | number | ConstrBind<ButtonProps>`},{name:`closeButton`,type:`boolean`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconClose`,type:`string`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconProps>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`isSkeleton`,type:`boolean`},{name:`itemCenter`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`links`,type:`ConstrBind<AlertLinkProps>[]`},{name:`linksAttrs`,type:`ConstrBind<AlertLinkProps>`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`primary`,type:`boolean`},{name:`role`,type:`string`},{name:`secondary`,type:`boolean`},{name:`selected`,type:`boolean`},{name:`textClose`,type:`TextValue`}],P=[{name:`body`,description:`Body content slot / Слот основного содержимого тела оповещения`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Trailing content slot / Слот содержимого правой (хвостовой) области`,properties:[{name:`props`,type:`(any) | undefined`}]}],F=[{name:`actions`,description:`Click event for actions / Событие клика для действий`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`actionsLite`,description:`Simple click event for actions / Простое событие клика для действий`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`actionsTo`,description:`Route navigation of an action/ Переход по маршруту из действия`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`close`,description:`Event triggered after the alert finishes its close transition / Событие, вызываемое после завершения анимации закрытия оповещения`},{name:`link`,description:`Event triggered on clicking an alert link / Событие, вызываемое при клике на ссылку оповещения`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`linkLite`,description:`Event triggered on clicking an alert link (without mouse event) / Событие, вызываемое при клике на ссылку оповещения (без события мыши)`,properties:[{name:`value`,type:`EventClickValue`}]}],I={component:`Alert`,props:N,slots:P,events:F,defaults:D,wikiDesign:m}})))()}var R;function z(){return(z=B((()=>{ne(),re(),L(),R=new te(I.component,I.props,I.defaults,I.wikiDesign,s,d)})))()}var t=r({Alert:()=>K,AlertCloseButton:()=>q,AlertSlots:()=>J,AlertTestActionsAndLinksConfig:()=>Z,AlertTestAlignmentAndAria:()=>X,AlertTestIcons:()=>Y,__namedExportsOrder:()=>Q,default:()=>G}),V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=B((()=>{l(),M(),z(),i(),u(),{expect:V,within:H,userEvent:U,waitFor:W}=__STORYBOOK_MODULE_TEST__,G={title:`Ui/Alert`,component:j,parameters:{design:`d1`,docs:{description:{component:R.getDescription()}}},argTypes:R.getWiki(),args:R.getValues()},K={args:{selected:!0,button:`test`,closeButton:!0},render:r=>({components:{D1Alert:j},setup:()=>({args:r}),template:`
      <D1Alert v-bind="args"/>
    `}),play:async({canvasElement:r})=>{let t=r.querySelector(`.d1-alert`);await V(t).toBeInTheDocument(),await V(t).toHaveAttribute(`role`,`alert`)}},q={name:`Закрываемое с кнопкой закрытия`,render:()=>({components:{D1Alert:j},setup(){let r=f(0),t=f(0);return{closedCount:r,alertKey:t,onClose:()=>{r.value+=1},onRestore:()=>{t.value+=1}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            :key="alertKey"
            label="Dismissible Alert"
            description="Click the close button to trigger the hide transition and emit close."
            icon="info"
            close-button
            text-close="Dismiss notice"
            @close="onClose"
          />
          <div class="wiki-storybook-flex wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="onRestore">Restore Alert</button>
            <span data-testid="close-count">closed:{{ closedCount }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:r,step:t})=>{let f=H(r),e=r.querySelector(`.d1-alert`),i=e.querySelector(`.d1-alert__buttonClose`);await V(i).toBeInTheDocument(),await V(i).toHaveAttribute(`aria-label`,`Dismiss notice`),await t(`Click close button and finish opacity transition`,async()=>{await U.click(i),await V(e).toHaveClass(`d1-alert--hide`),e.dispatchEvent(new TransitionEvent(`transitionend`,{propertyName:`opacity`})),await W(async()=>{await V(f.getByTestId(`close-count`).textContent).toBe(`closed:1`)}),await V(r.querySelector(`.d1-alert`)).toBeNull()}),await t(`Restore dismissed alert`,async()=>{await U.click(f.getByRole(`button`,{name:`Restore Alert`})),await W(async()=>{await V(r.querySelector(`.d1-alert`)).toBeInTheDocument()})})}},J={name:`Настройка слотов`,render:()=>({components:{D1Alert:j},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert icon="star">
            <template #default>
              <span data-testid="slot-default">Custom Default Label</span>
            </template>
            <template #description>
              <span data-testid="slot-description">Custom description slot content.</span>
            </template>
            <template #body>
              <div data-testid="slot-body">Custom body slot content.</div>
            </template>
            <template #trailing>
              <span data-testid="slot-trailing">Trailing Slot</span>
            </template>
          </D1Alert>
        </div>
      
    `}),play:async({canvasElement:r})=>{let t=H(r);await V(t.getByTestId(`slot-default`)).toBeInTheDocument(),await V(t.getByTestId(`slot-description`)).toBeInTheDocument(),await V(t.getByTestId(`slot-body`)).toBeInTheDocument(),await V(t.getByTestId(`slot-trailing`)).toBeInTheDocument()}},Y={name:`Тест: Модификаторы иконок (icon, iconTrailing, iconTurn, iconDir, iconHide, iconAttrs)`,render:()=>({components:{D1Alert:j},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            label="Icons Test"
            icon="info"
            icon-trailing="chevron_right"
            icon-turn
            icon-dir
            :icon-attrs="{ 'data-custom-icon': 'yes' }"
          />
          <D1Alert
            label="Hidden Icon Test"
            icon="info"
            icon-hide
          />
        </div>
      
    `}),play:async({canvasElement:r})=>{let t=r.querySelectorAll(`.d1-alert`);await V(t.length).toBe(2);let f=t[0].querySelector(`.d1-alert__icon`),e=t[0].querySelector(`.d1-alert__trailing`);await V(f).toBeInTheDocument(),await V(e).toBeInTheDocument(),await V(f).toHaveAttribute(`data-custom-icon`,`yes`);let i=t[1].querySelector(`.d1-alert__icon`);await V(i).toBeInTheDocument()}},X={name:`Тест: ARIA-атрибуты, пользовательские ID, числовые 0 и защита пустых links`,render:()=>({components:{D1Alert:j},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            role="status"
            aria-live="polite"
            :label="0"
            :description="0"
            :button="0"
            label-id="alert-test-label-id"
            description-id="alert-test-desc-id"
            :links="[]"
            :item-center="false"
          />
        </div>
      
    `}),play:async({canvasElement:r})=>{let t=r.querySelector(`.d1-alert`);await V(t).toHaveAttribute(`role`,`status`),await V(t).toHaveAttribute(`aria-live`,`polite`),await V(t).toHaveAttribute(`aria-labelledby`,`alert-test-label-id`),await V(t).toHaveAttribute(`aria-describedby`,`alert-test-desc-id`),await V(t).not.toHaveClass(`d1-alert--itemCenter`),await V(t.querySelector(`#alert-test-label-id`)?.textContent).toBe(`0`),await V(t.querySelector(`#alert-test-desc-id`)?.textContent).toBe(`0`),await V(t.querySelector(`.d1-alert__trailing button`)?.textContent?.trim()).toBe(`0`),await V(t.querySelector(`.d1-alert__links`)).toBeNull()}},Z={name:`Тест: Настройка actionsHide, actionsAttrs и linksAttrs`,render:()=>({components:{D1Alert:j},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            label="Hidden Actions Alert"
            :actions-list="[{ label: 'Should Hide' }]"
            actions-hide
          />
          <D1Alert
            label="Custom Attrs Alert"
            :links="[{ label: 'Link A' }, { label: 'Link B' }]"
            :links-attrs="{ divider: false }"
            :actions-attrs="{ list: [{ label: 'From Attrs' }] }"
          />
        </div>
      
    `}),play:async({canvasElement:r})=>{let t=r.querySelectorAll(`.d1-alert`);await V(t.length).toBe(2),await V(t[0].querySelector(`.d1-alert__actions`)).toBeNull(),await V(t[1].querySelector(`.d1-alert__actions`)).toBeInTheDocument(),await V(t[1].querySelectorAll(`.d1-alert__links a`).length).toBe(2)}},Q=[`Alert`,`AlertCloseButton`,`AlertSlots`,`AlertTestIcons`,`AlertTestAlignmentAndAria`,`AlertTestActionsAndLinksConfig`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    selected: true,
    button: 'test',
    closeButton: true
  },

  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Alert },
    setup: () => ({ args }),
    template: \`
      <D1Alert v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-alert')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'alert')
  }
  // :story-main [!] System label / Системная метка
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  name: 'Закрываемое с кнопкой закрытия',
  render: () => ({
    components: { D1Alert },
    setup() {
      const closedCount = ref(0)
      const alertKey = ref(0)
      const onClose = () => {
        closedCount.value += 1
      }
      const onRestore = () => {
        alertKey.value += 1
      }
      return { closedCount, alertKey, onClose, onRestore }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            :key="alertKey"
            label="Dismissible Alert"
            description="Click the close button to trigger the hide transition and emit close."
            icon="info"
            close-button
            text-close="Dismiss notice"
            @close="onClose"
          />
          <div class="wiki-storybook-flex wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="onRestore">Restore Alert</button>
            <span data-testid="close-count">closed:{{ closedCount }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const alertElement = canvasElement.querySelector('.d1-alert') as HTMLElement
    const closeButton = alertElement.querySelector('.d1-alert__buttonClose') as HTMLButtonElement

    await expect(closeButton).toBeInTheDocument()
    await expect(closeButton).toHaveAttribute('aria-label', 'Dismiss notice')

    await step('Click close button and finish opacity transition', async () => {
      await userEvent.click(closeButton)
      await expect(alertElement).toHaveClass('d1-alert--hide')

      alertElement.dispatchEvent(new TransitionEvent('transitionend', { propertyName: 'opacity' }))
      await waitFor(async () => {
        await expect(canvas.getByTestId('close-count').textContent).toBe('closed:1')
      })
      await expect(canvasElement.querySelector('.d1-alert')).toBeNull()
    })

    await step('Restore dismissed alert', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Restore Alert' }))
      await waitFor(async () => {
        await expect(canvasElement.querySelector('.d1-alert')).toBeInTheDocument()
      })
    })
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  name: 'Настройка слотов',
  render: () => ({
    components: { D1Alert },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert icon="star">
            <template #default>
              <span data-testid="slot-default">Custom Default Label</span>
            </template>
            <template #description>
              <span data-testid="slot-description">Custom description slot content.</span>
            </template>
            <template #body>
              <div data-testid="slot-body">Custom body slot content.</div>
            </template>
            <template #trailing>
              <span data-testid="slot-trailing">Trailing Slot</span>
            </template>
          </D1Alert>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('slot-default')).toBeInTheDocument()
    await expect(canvas.getByTestId('slot-description')).toBeInTheDocument()
    await expect(canvas.getByTestId('slot-body')).toBeInTheDocument()
    await expect(canvas.getByTestId('slot-trailing')).toBeInTheDocument()
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Модификаторы иконок (icon, iconTrailing, iconTurn, iconDir, iconHide, iconAttrs)',
  render: () => ({
    components: { D1Alert },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            label="Icons Test"
            icon="info"
            icon-trailing="chevron_right"
            icon-turn
            icon-dir
            :icon-attrs="{ 'data-custom-icon': 'yes' }"
          />
          <D1Alert
            label="Hidden Icon Test"
            icon="info"
            icon-hide
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const alerts = canvasElement.querySelectorAll('.d1-alert')
    await expect(alerts.length).toBe(2)

    const firstLeadingIcon = alerts[0].querySelector('.d1-alert__icon')
    const firstTrailingIcon = alerts[0].querySelector('.d1-alert__trailing')
    await expect(firstLeadingIcon).toBeInTheDocument()
    await expect(firstTrailingIcon).toBeInTheDocument()
    await expect(firstLeadingIcon).toHaveAttribute('data-custom-icon', 'yes')

    const hiddenIcon = alerts[1].querySelector('.d1-alert__icon')
    await expect(hiddenIcon).toBeInTheDocument()
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  name: 'Тест: ARIA-атрибуты, пользовательские ID, числовые 0 и защита пустых links',
  render: () => ({
    components: { D1Alert },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            role="status"
            aria-live="polite"
            :label="0"
            :description="0"
            :button="0"
            label-id="alert-test-label-id"
            description-id="alert-test-desc-id"
            :links="[]"
            :item-center="false"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const alertElement = canvasElement.querySelector('.d1-alert') as HTMLElement
    await expect(alertElement).toHaveAttribute('role', 'status')
    await expect(alertElement).toHaveAttribute('aria-live', 'polite')
    await expect(alertElement).toHaveAttribute('aria-labelledby', 'alert-test-label-id')
    await expect(alertElement).toHaveAttribute('aria-describedby', 'alert-test-desc-id')
    await expect(alertElement).not.toHaveClass('d1-alert--itemCenter')

    await expect(alertElement.querySelector('#alert-test-label-id')?.textContent).toBe('0')
    await expect(alertElement.querySelector('#alert-test-desc-id')?.textContent).toBe('0')
    await expect(alertElement.querySelector('.d1-alert__trailing button')?.textContent?.trim()).toBe('0')
    await expect(alertElement.querySelector('.d1-alert__links')).toBeNull()
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Настройка actionsHide, actionsAttrs и linksAttrs',
  render: () => ({
    components: { D1Alert },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Alert
            label="Hidden Actions Alert"
            :actions-list="[{ label: 'Should Hide' }]"
            actions-hide
          />
          <D1Alert
            label="Custom Attrs Alert"
            :links="[{ label: 'Link A' }, { label: 'Link B' }]"
            :links-attrs="{ divider: false }"
            :actions-attrs="{ list: [{ label: 'From Attrs' }] }"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const alerts = canvasElement.querySelectorAll('.d1-alert')
    await expect(alerts.length).toBe(2)

    await expect(alerts[0].querySelector('.d1-alert__actions')).toBeNull()
    await expect(alerts[1].querySelector('.d1-alert__actions')).toBeInTheDocument()
    await expect(alerts[1].querySelectorAll('.d1-alert__links a').length).toBe(2)
  }
}`,...Z.parameters?.docs?.source}}}})))()}export{$ as a,t as i,q as n,R as o,J as r,z as s,K as t};