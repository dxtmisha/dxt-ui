import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as c,Vn as _,bi as h,or as a,rr as p,yi as s}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t as m}from"./wiki-_4Is9OVk.js";import{i,n as g,r,t as v}from"./D1SnackbarItem-r3Fkpw3A.js";var y,b,x,S;function C(){return(C=e((()=>{m(),i(),y=[{name:`actionsAttrs`,type:`ConstrBind<ActionsProps>`},{name:`actionsHide`,type:`boolean`},{name:`actionsList`,type:`ConstrBind<ButtonProps>[]`},{name:`actionsSecondary`,type:`ConstrBind<ButtonProps>[]`},{name:`area`,type:`string`},{name:`ariaLive`,type:`string`,option:[`off`,`polite`,`assertive`]},{name:`button`,type:`string | number | ConstrBind<ButtonProps>`},{name:`closeButton`,type:`boolean`},{name:`component`,type:`string | Component`},{name:`componentProps`,type:`object`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`error`,type:`boolean`},{name:`html`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconClose`,type:`IconValue<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconProps>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`palette`,type:`string`,option:[`white`,`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`]},{name:`role`,type:`string`},{name:`selected`,type:`boolean`},{name:`success`,type:`boolean`},{name:`textClose`,type:`TextValue`},{name:`value`,type:`string`}],b=[{name:`body`,description:`Slot for the notification body / Слот для содержимого уведомления`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]}],x=[{name:`actions`,description:`Click event for actions / Событие клика для действий`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`actionsLite`,description:`Simple click event for actions / Простое событие клика для действий`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`actionsTo`,description:`Route navigation of an action/ Переход по маршруту из действия`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`close`,description:`Event triggered when notification is closed / Событие при закрытии уведомления`,properties:[{name:`value`,type:`string | undefined`}]}],S={component:`SnackbarItem`,props:y,slots:b,events:x,defaults:r,wikiDesign:u}})))()}var w;function T(){return(T=e((()=>{f(),o(),C(),w=new d(S.component,S.props,S.defaults,S.wikiDesign,l,n)})))()}var E=t({SnackbarItem:()=>j,SnackbarItemSlots:()=>N,SnackbarItemStatusAndEvents:()=>M,SnackbarItemTestAriaAndStates:()=>F,SnackbarItemTestHtmlAndComponent:()=>P,SnackbarItemTestIconsAndActions:()=>I,__namedExportsOrder:()=>L,default:()=>A}),D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{s(),g(),T(),_(),h(),{expect:D,within:O,userEvent:k}=__STORYBOOK_MODULE_TEST__,A={title:`Ui/SnackbarItem`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},j={render:e=>({components:{D1SnackbarItem:v},setup:()=>({args:e}),template:`
      <D1SnackbarItem v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-snackbarItem`);await D(t).toBeInTheDocument(),await D(t).toHaveAttribute(`aria-atomic`,`true`)}},M={name:`Статусы, кнопка закрытия и события`,render:()=>({components:{D1SnackbarItem:v},setup(){let e=c(`none`);return{lastEvent:e,onClickLite:t=>{e.value=`clickLite:`+String(t.value)},onActionsLite:t=>{e.value=`actionsLite:`+String(t.value)},onClose:t=>{e.value=`close:`+String(t)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1SnackbarItem
            label="Changes saved"
            description="Your profile has been updated."
            icon="check_circle"
            success
          />
          <D1SnackbarItem
            label="Upload failed"
            description="Check your connection and try again."
            icon="error"
            error
            value="upload-error"
            icon-close="close"
            text-close="Dismiss error"
            :button="{ label: 'Retry', value: 'retry-upload' }"
            :actions-list="[{ label: 'Details', value: 'view-details' }]"
            @click-lite="onClickLite"
            @actions-lite="onActionsLite"
            @close="onClose"
          />
          <div class="wiki-storybook-card" data-testid="snackbar-item-event-output">{{ lastEvent }}</div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let c=O(e),_=e.querySelectorAll(`.d1-snackbarItem`);await D(_.length).toBe(2),await D(_[0]).toHaveClass(`d1-snackbarItem--success`),await D(_[0]).toHaveAttribute(`role`,`status`),await D(_[0]).toHaveAttribute(`aria-live`,`polite`),await D(_[0]).toHaveAttribute(`aria-atomic`,`true`),await D(_[1]).toHaveClass(`d1-snackbarItem--error`),await D(_[1]).toHaveAttribute(`role`,`alert`),await D(_[1]).toHaveAttribute(`aria-live`,`assertive`),await D(_[1]).toHaveAttribute(`aria-atomic`,`true`);let h=_[1].querySelector(`.d1-snackbarItem__button`);await D(h).toBeInTheDocument(),await t(`Click primary button to emit clickLite`,async()=>{h&&await k.click(h),await D(c.getByTestId(`snackbar-item-event-output`)).toHaveTextContent(`clickLite:retry-upload`)}),await t(`Click action bar item to emit actionsLite`,async()=>{await k.click(c.getByText(`Details`)),await D(c.getByTestId(`snackbar-item-event-output`)).toHaveTextContent(`actionsLite:view-details`)});let a=_[1].querySelector(`.d1-snackbarItem__close`);await D(a).toBeInTheDocument(),await D(a).toHaveAttribute(`aria-label`,`Dismiss error`),await t(`Click close button to emit close with value`,async()=>{a&&await k.click(a),await D(c.getByTestId(`snackbar-item-event-output`)).toHaveTextContent(`close:upload-error`)})}},N={name:`Настройка слотов`,render:()=>({components:{D1SnackbarItem:v},template:`
        
        <D1SnackbarItem icon="notifications">
          <template #default>
            <strong data-testid="snackbar-slot-default">Custom default label</strong>
          </template>
          <template #description>
            <em data-testid="snackbar-slot-description">Custom description slot</em>
          </template>
          <template #body>
            <span data-testid="snackbar-slot-body">Custom body slot content</span>
          </template>
        </D1SnackbarItem>
      
    `}),play:async({canvasElement:e})=>{let t=O(e);await D(t.getByTestId(`snackbar-slot-default`)).toHaveTextContent(`Custom default label`),await D(t.getByTestId(`snackbar-slot-description`)).toHaveTextContent(`Custom description slot`),await D(t.getByTestId(`snackbar-slot-body`)).toHaveTextContent(`Custom body slot content`)}},P={name:`Тест: HTML-контент, пользовательский компонент и комбинированный рендер тела`,render:()=>({components:{D1SnackbarItem:v},setup(){return{CustomNotificationBody:p({props:{title:{type:String,default:``},count:{type:Number,default:0}},setup(e){return()=>a(`span`,{"data-testid":`snackbar-custom-component`},e.title+`:`+String(e.count))}})}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1SnackbarItem
            label="HTML notification"
            html="<strong>Formatted</strong> HTML body"
          />
          <D1SnackbarItem
            label="Component notification"
            :component="CustomNotificationBody"
            :component-props="{ title: 'Sync', count: 3 }"
          />
          <D1SnackbarItem
            label="Combined body blocks"
            html="<em data-testid='combined-html'>HTML part</em>"
            :component="CustomNotificationBody"
            :component-props="{ title: 'Combined', count: 7 }"
          >
            <template #body>
              <span data-testid="combined-slot">Slot part</span>
            </template>
          </D1SnackbarItem>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-snackbarItem`);await D(t.length).toBe(3),await D(t[0].querySelector(`.d1-snackbarItem__body strong`)).toHaveTextContent(`Formatted`),await D(t[1].querySelector(`[data-testid="snackbar-custom-component"]`)).toHaveTextContent(`Sync:3`);let c=t[2].querySelectorAll(`.d1-snackbarItem__body`);await D(c.length).toBe(3),await D(t[2].querySelector(`[data-testid="combined-html"]`)).toHaveTextContent(`HTML part`),await D(t[2].querySelector(`[data-testid="combined-slot"]`)).toHaveTextContent(`Slot part`),await D(t[2].querySelector(`[data-testid="snackbar-custom-component"]`)).toHaveTextContent(`Combined:7`)}},F={name:`Тест: Приоритет ARIA, видимость кнопки закрытия, ID, area и числовой ноль`,render:()=>({components:{D1SnackbarItem:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1SnackbarItem
            label="Error overrides success ARIA"
            error
            success
          />
          <D1SnackbarItem
            label="Explicit ARIA overrides error"
            error
            role="log"
            aria-live="off"
          />
          <D1SnackbarItem
            label="Close button disabled"
            :close-button="false"
            icon-close="close"
          />
          <D1SnackbarItem
            label="Close icon null"
            close-button
            :icon-close="null"
          />
          <D1SnackbarItem
            :label="0"
            :description="0"
            :button="0"
            label-id="snackbar-item-label-zero"
            description-id="snackbar-item-description-zero"
            area="custom-snackbar"
            icon-close="close"
            text-close="Close zero"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-snackbarItem`);await D(t.length).toBe(5),await D(t[0]).toHaveClass(`d1-snackbarItem--error`),await D(t[0]).toHaveClass(`d1-snackbarItem--success`),await D(t[0]).toHaveAttribute(`role`,`alert`),await D(t[0]).toHaveAttribute(`aria-live`,`assertive`),await D(t[1]).toHaveAttribute(`role`,`log`),await D(t[1]).toHaveAttribute(`aria-live`,`off`),await D(t[2].querySelector(`.d1-snackbarItem__close`)).toBeNull(),await D(t[3].querySelector(`.d1-snackbarItem__close`)).toBeNull(),await D(t[4].querySelector(`#snackbar-item-label-zero`)).toHaveTextContent(`0`),await D(t[4].querySelector(`#snackbar-item-description-zero`)).toHaveTextContent(`0`),await D(t[4].querySelector(`.d1-snackbarItem__button`)).toHaveTextContent(`0`),await D(t[4].querySelector(`.d1-snackbarItem__close`)).toHaveAttribute(`aria-label`,`Close zero`)}},I={name:`Тест: Модификаторы иконок, вторичные действия, actionsHide и actionsAttrs`,render:()=>({components:{D1SnackbarItem:v},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1SnackbarItem
            label="Full icons and actions"
            icon="info"
            icon-trailing="chevron_right"
            icon-turn
            icon-dir
            selected
            icon-palette
            icon-trailing-turn-only
            icon-trailing-dir-only
            icon-trailing-palette
            :icon-attrs="{ 'data-custom-icon': 'snackbar' }"
            :actions-list="[{ label: 'Primary Action', value: 'primary' }]"
            :actions-secondary="[{ label: 'Secondary Action', value: 'secondary' }]"
          />
          <D1SnackbarItem
            label="Hidden icon and hidden actions"
            icon="info"
            icon-hide
            :actions-list="[{ label: 'Should Hide' }]"
            actions-hide
          />
          <D1SnackbarItem
            label="Actions from actionsAttrs"
            :actions-attrs="{ list: [{ label: 'From Attrs' }] }"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-snackbarItem`);await D(t.length).toBe(3);let c=t[0].querySelector(`.d1-snackbarItem__icon`),_=t[0].querySelector(`.d1-snackbarItem__trailing`);await D(c).toBeInTheDocument(),await D(c).toHaveAttribute(`data-custom-icon`,`snackbar`),await D(_).toBeInTheDocument(),await D(t[0].querySelector(`.d1-snackbarItem__actions`)).toHaveTextContent(`Primary Action`),await D(t[0].querySelector(`.d1-snackbarItem__actions`)).toHaveTextContent(`Secondary Action`),await D(t[1].querySelector(`.d1-snackbarItem__icon`)).toBeInTheDocument(),await D(t[1].querySelector(`.d1-snackbarItem__actions`)).toBeNull(),await D(t[2].querySelector(`.d1-snackbarItem__actions`)).toHaveTextContent(`From Attrs`)}},L=[`SnackbarItem`,`SnackbarItemStatusAndEvents`,`SnackbarItemSlots`,`SnackbarItemTestHtmlAndComponent`,`SnackbarItemTestAriaAndStates`,`SnackbarItemTestIconsAndActions`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1SnackbarItem },
    setup: () => ({ args }),
    template: \`
      <D1SnackbarItem v-bind="args"/>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-snackbarItem')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('aria-atomic', 'true')
  }
  // :story-main [!] System label / Системная метка
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Статусы, кнопка закрытия и события',
  render: () => ({
    components: { D1SnackbarItem },
    setup() {
      const lastEvent = ref('none')
      const onClickLite = (payload: EventClickValue) => {
        lastEvent.value = 'clickLite:' + String(payload.value)
      }
      const onActionsLite = (payload: EventClickValue) => {
        lastEvent.value = 'actionsLite:' + String(payload.value)
      }
      const onClose = (value: string | undefined) => {
        lastEvent.value = 'close:' + String(value)
      }
      return { lastEvent, onClickLite, onActionsLite, onClose }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1SnackbarItem
            label="Changes saved"
            description="Your profile has been updated."
            icon="check_circle"
            success
          />
          <D1SnackbarItem
            label="Upload failed"
            description="Check your connection and try again."
            icon="error"
            error
            value="upload-error"
            icon-close="close"
            text-close="Dismiss error"
            :button="{ label: 'Retry', value: 'retry-upload' }"
            :actions-list="[{ label: 'Details', value: 'view-details' }]"
            @click-lite="onClickLite"
            @actions-lite="onActionsLite"
            @close="onClose"
          />
          <div class="wiki-storybook-card" data-testid="snackbar-item-event-output">{{ lastEvent }}</div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const items = canvasElement.querySelectorAll('.d1-snackbarItem')
    await expect(items.length).toBe(2)

    await expect(items[0]).toHaveClass('d1-snackbarItem--success')
    await expect(items[0]).toHaveAttribute('role', 'status')
    await expect(items[0]).toHaveAttribute('aria-live', 'polite')
    await expect(items[0]).toHaveAttribute('aria-atomic', 'true')

    await expect(items[1]).toHaveClass('d1-snackbarItem--error')
    await expect(items[1]).toHaveAttribute('role', 'alert')
    await expect(items[1]).toHaveAttribute('aria-live', 'assertive')
    await expect(items[1]).toHaveAttribute('aria-atomic', 'true')

    const actionButton = items[1].querySelector<HTMLButtonElement>('.d1-snackbarItem__button')
    await expect(actionButton).toBeInTheDocument()

    await step('Click primary button to emit clickLite', async () => {
      if (actionButton) {
        await userEvent.click(actionButton)
      }
      await expect(canvas.getByTestId('snackbar-item-event-output')).toHaveTextContent('clickLite:retry-upload')
    })

    await step('Click action bar item to emit actionsLite', async () => {
      await userEvent.click(canvas.getByText('Details'))
      await expect(canvas.getByTestId('snackbar-item-event-output')).toHaveTextContent('actionsLite:view-details')
    })

    const closeButton = items[1].querySelector<HTMLButtonElement>('.d1-snackbarItem__close')
    await expect(closeButton).toBeInTheDocument()
    await expect(closeButton).toHaveAttribute('aria-label', 'Dismiss error')

    await step('Click close button to emit close with value', async () => {
      if (closeButton) {
        await userEvent.click(closeButton)
      }
      await expect(canvas.getByTestId('snackbar-item-event-output')).toHaveTextContent('close:upload-error')
    })
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Настройка слотов',
  render: () => ({
    components: { D1SnackbarItem },
    template: \`
        
        <D1SnackbarItem icon="notifications">
          <template #default>
            <strong data-testid="snackbar-slot-default">Custom default label</strong>
          </template>
          <template #description>
            <em data-testid="snackbar-slot-description">Custom description slot</em>
          </template>
          <template #body>
            <span data-testid="snackbar-slot-body">Custom body slot content</span>
          </template>
        </D1SnackbarItem>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('snackbar-slot-default')).toHaveTextContent('Custom default label')
    await expect(canvas.getByTestId('snackbar-slot-description')).toHaveTextContent('Custom description slot')
    await expect(canvas.getByTestId('snackbar-slot-body')).toHaveTextContent('Custom body slot content')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: HTML-контент, пользовательский компонент и комбинированный рендер тела',
  render: () => ({
    components: { D1SnackbarItem },
    setup() {
      const CustomNotificationBody = defineComponent({
        props: {
          title: {
            type: String,
            default: ''
          },
          count: {
            type: Number,
            default: 0
          }
        },
        setup(componentProperties) {
          return () => h(
            'span',
            { 'data-testid': 'snackbar-custom-component' },
            componentProperties.title + ':' + String(componentProperties.count)
          )
        }
      })
      return { CustomNotificationBody }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1SnackbarItem
            label="HTML notification"
            html="<strong>Formatted</strong> HTML body"
          />
          <D1SnackbarItem
            label="Component notification"
            :component="CustomNotificationBody"
            :component-props="{ title: 'Sync', count: 3 }"
          />
          <D1SnackbarItem
            label="Combined body blocks"
            html="<em data-testid='combined-html'>HTML part</em>"
            :component="CustomNotificationBody"
            :component-props="{ title: 'Combined', count: 7 }"
          >
            <template #body>
              <span data-testid="combined-slot">Slot part</span>
            </template>
          </D1SnackbarItem>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-snackbarItem')
    await expect(items.length).toBe(3)

    await expect(items[0].querySelector('.d1-snackbarItem__body strong')).toHaveTextContent('Formatted')
    await expect(items[1].querySelector('[data-testid="snackbar-custom-component"]')).toHaveTextContent('Sync:3')

    const combinedBodies = items[2].querySelectorAll('.d1-snackbarItem__body')
    await expect(combinedBodies.length).toBe(3)
    await expect(items[2].querySelector('[data-testid="combined-html"]')).toHaveTextContent('HTML part')
    await expect(items[2].querySelector('[data-testid="combined-slot"]')).toHaveTextContent('Slot part')
    await expect(items[2].querySelector('[data-testid="snackbar-custom-component"]')).toHaveTextContent('Combined:7')
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Приоритет ARIA, видимость кнопки закрытия, ID, area и числовой ноль',
  render: () => ({
    components: { D1SnackbarItem },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1SnackbarItem
            label="Error overrides success ARIA"
            error
            success
          />
          <D1SnackbarItem
            label="Explicit ARIA overrides error"
            error
            role="log"
            aria-live="off"
          />
          <D1SnackbarItem
            label="Close button disabled"
            :close-button="false"
            icon-close="close"
          />
          <D1SnackbarItem
            label="Close icon null"
            close-button
            :icon-close="null"
          />
          <D1SnackbarItem
            :label="0"
            :description="0"
            :button="0"
            label-id="snackbar-item-label-zero"
            description-id="snackbar-item-description-zero"
            area="custom-snackbar"
            icon-close="close"
            text-close="Close zero"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-snackbarItem')
    await expect(items.length).toBe(5)

    await expect(items[0]).toHaveClass('d1-snackbarItem--error')
    await expect(items[0]).toHaveClass('d1-snackbarItem--success')
    await expect(items[0]).toHaveAttribute('role', 'alert')
    await expect(items[0]).toHaveAttribute('aria-live', 'assertive')

    await expect(items[1]).toHaveAttribute('role', 'log')
    await expect(items[1]).toHaveAttribute('aria-live', 'off')

    await expect(items[2].querySelector('.d1-snackbarItem__close')).toBeNull()
    await expect(items[3].querySelector('.d1-snackbarItem__close')).toBeNull()

    await expect(items[4].querySelector('#snackbar-item-label-zero')).toHaveTextContent('0')
    await expect(items[4].querySelector('#snackbar-item-description-zero')).toHaveTextContent('0')
    await expect(items[4].querySelector('.d1-snackbarItem__button')).toHaveTextContent('0')
    await expect(items[4].querySelector('.d1-snackbarItem__close')).toHaveAttribute('aria-label', 'Close zero')
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Модификаторы иконок, вторичные действия, actionsHide и actionsAttrs',
  render: () => ({
    components: { D1SnackbarItem },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1SnackbarItem
            label="Full icons and actions"
            icon="info"
            icon-trailing="chevron_right"
            icon-turn
            icon-dir
            selected
            icon-palette
            icon-trailing-turn-only
            icon-trailing-dir-only
            icon-trailing-palette
            :icon-attrs="{ 'data-custom-icon': 'snackbar' }"
            :actions-list="[{ label: 'Primary Action', value: 'primary' }]"
            :actions-secondary="[{ label: 'Secondary Action', value: 'secondary' }]"
          />
          <D1SnackbarItem
            label="Hidden icon and hidden actions"
            icon="info"
            icon-hide
            :actions-list="[{ label: 'Should Hide' }]"
            actions-hide
          />
          <D1SnackbarItem
            label="Actions from actionsAttrs"
            :actions-attrs="{ list: [{ label: 'From Attrs' }] }"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-snackbarItem')
    await expect(items.length).toBe(3)

    const leadingIcon = items[0].querySelector('.d1-snackbarItem__icon')
    const trailingIcon = items[0].querySelector('.d1-snackbarItem__trailing')
    await expect(leadingIcon).toBeInTheDocument()
    await expect(leadingIcon).toHaveAttribute('data-custom-icon', 'snackbar')
    await expect(trailingIcon).toBeInTheDocument()
    await expect(items[0].querySelector('.d1-snackbarItem__actions')).toHaveTextContent('Primary Action')
    await expect(items[0].querySelector('.d1-snackbarItem__actions')).toHaveTextContent('Secondary Action')

    await expect(items[1].querySelector('.d1-snackbarItem__icon')).toBeInTheDocument()
    await expect(items[1].querySelector('.d1-snackbarItem__actions')).toBeNull()

    await expect(items[2].querySelector('.d1-snackbarItem__actions')).toHaveTextContent('From Attrs')
  }
}`,...I.parameters?.docs?.source}}}})))()}export{R as a,M as i,j as n,w as o,N as r,T as s,E as t};