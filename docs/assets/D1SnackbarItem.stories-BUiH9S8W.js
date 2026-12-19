import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,bn as r,mn as i,vn as a,vr as o,yr as s}from"./iframe-DVSrIVEG.js";import{t as c}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as l,f as u,n as d,o as f,s as p,t as m}from"./wiki-DjMatuzr.js";import{i as h,n as g,r as _,t as v}from"./D1SnackbarItem-BXwt4Ftc.js";var y,b,x,S;function C(){return(C=e((()=>{m(),h(),y=[{name:`actionsAttrs`,type:`ConstrBind<ActionsProps>`},{name:`actionsHide`,type:`boolean`},{name:`actionsList`,type:`(ConstrBind<ButtonProps>[] & Record<string, any> & { key?: string ; class?: ConstrClass | undefined; style?: ConstrStyles | undefined; }) | undefined`},{name:`actionsSecondary`,type:`(ConstrBind<ButtonProps>[] & Record<string, any> & { key?: string ; class?: ConstrClass | undefined; style?: ConstrStyles | undefined; }) | undefined`},{name:`area`,type:`string`},{name:`ariaLive`,type:`string`,option:[`off`,`polite`,`assertive`]},{name:`button`,type:`string | number | ConstrBind<ButtonProps>`},{name:`closeButton`,type:`boolean`},{name:`component`,type:`string | Component`},{name:`componentProps`,type:`object`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`error`,type:`boolean`},{name:`html`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconClose`,type:`IconValue<IconProps>`},{name:`iconDir`,type:`boolean`},{name:`iconHide`,type:`boolean`},{name:`iconPalette`,type:`boolean`},{name:`iconTrailing`,type:`IconValue<IconProps>`},{name:`iconTrailingDirOnly`,type:`boolean`},{name:`iconTrailingPalette`,type:`boolean`},{name:`iconTrailingTurnOnly`,type:`boolean`},{name:`iconTurn`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`palette`,type:`string`,option:[`red`,`orange`,`amber`,`yellow`,`lime`,`green`,`emerald`,`teal`,`cyan`,`sky`,`blue`,`indigo`,`violet`,`purple`,`fuchsia`,`pink`,`rose`,`slate`,`gray`,`zinc`,`neutral`,`stone`,`black`,`white`]},{name:`role`,type:`string`},{name:`selected`,type:`boolean`},{name:`success`,type:`boolean`},{name:`textClose`,type:`TextValue`},{name:`value`,type:`string`}],b=[{name:`body`,description:`Slot for the notification body / Слот для содержимого уведомления`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]}],x=[{name:`actions`,description:`Click event for actions / Событие клика для действий`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`actionsLite`,description:`Simple click event for actions / Простое событие клика для действий`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`close`,description:`Event triggered when notification is closed / Событие при закрытии уведомления`,properties:[{name:`value`,type:`string | undefined`}]}],S={component:`SnackbarItem`,props:y,slots:b,events:x,defaults:_,wikiDesign:d}})))()}var w;function T(){return(T=e((()=>{u(),f(),C(),w=new l(S.component,S.props,S.defaults,S.wikiDesign,p,c)})))()}var E=t({SnackbarItem:()=>j,SnackbarItemBasic:()=>M,SnackbarItemSlots:()=>P,SnackbarItemStatusAndEvents:()=>N,SnackbarItemTestAriaAndStates:()=>I,SnackbarItemTestHtmlAndComponent:()=>F,SnackbarItemTestIconsAndActions:()=>L,__namedExportsOrder:()=>R,default:()=>A}),D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{o(),g(),T(),i(),s(),{expect:D,within:O,userEvent:k}=__STORYBOOK_MODULE_TEST__,A={title:`Ui/SnackbarItem`,component:v,parameters:{design:`d1`,docs:{description:{component:w.getDescription()}}},argTypes:w.getWiki(),args:w.getValues()},j={render:e=>({components:{D1SnackbarItem:v},setup:()=>({args:e}),template:`
      <D1SnackbarItem v-bind="args"/>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-snackbarItem`);await D(t).toBeInTheDocument(),await D(t).toHaveAttribute(`aria-atomic`,`true`)}},M={name:`Базовые`,render:()=>({components:{D1SnackbarItem:v},template:`
        
        <div class="wiki-storybook-group">
          <D1SnackbarItem
            label="Detailed notification"
            description="Description text provides more context for the user."
            class="wiki-storybook-item--squared--lg"
          />
          <D1SnackbarItem
            label="Success message"
            icon="check_circle"
            class="wiki-storybook-item--squared--lg"
          />
          <D1SnackbarItem
            label="File deleted"
            icon="delete"
            button="Undo"
            class="wiki-storybook-item--squared--lg"
          />
          <D1SnackbarItem
            label="Connection lost"
            icon="wifi_off"
            :actions-list="[{ label: 'Retry' }]"
            class="wiki-storybook-item--squared--lg"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-snackbarItem`);await D(t.length).toBe(4),await D(t[0].querySelector(`.d1-snackbarItem__label`)).toHaveTextContent(`Detailed notification`),await D(t[0].querySelector(`.d1-snackbarItem__description`)).toHaveTextContent(`Description text provides more context for the user.`),await D(t[1].querySelector(`.d1-snackbarItem__icon`)).toBeInTheDocument(),await D(t[2].querySelector(`.d1-snackbarItem__button`)).toHaveTextContent(`Undo`),await D(t[3].querySelector(`.d1-snackbarItem__actions`)).toHaveTextContent(`Retry`)}},N={name:`Статусы, кнопка закрытия и события`,render:()=>({components:{D1SnackbarItem:v},setup(){let e=n(`none`);return{lastEvent:e,onClickLite:t=>{e.value=`clickLite:`+String(t.value)},onActionsLite:t=>{e.value=`actionsLite:`+String(t.value)},onClose:t=>{e.value=`close:`+String(t)}}},template:`
        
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
      
    `}),play:async({canvasElement:e,step:t})=>{let n=O(e),r=e.querySelectorAll(`.d1-snackbarItem`);await D(r.length).toBe(2),await D(r[0]).toHaveClass(`d1-snackbarItem--success`),await D(r[0]).toHaveAttribute(`role`,`status`),await D(r[0]).toHaveAttribute(`aria-live`,`polite`),await D(r[0]).toHaveAttribute(`aria-atomic`,`true`),await D(r[1]).toHaveClass(`d1-snackbarItem--error`),await D(r[1]).toHaveAttribute(`role`,`alert`),await D(r[1]).toHaveAttribute(`aria-live`,`assertive`),await D(r[1]).toHaveAttribute(`aria-atomic`,`true`);let i=r[1].querySelector(`.d1-snackbarItem__button`);await D(i).toBeInTheDocument(),await t(`Click primary button to emit clickLite`,async()=>{i&&await k.click(i),await D(n.getByTestId(`snackbar-item-event-output`)).toHaveTextContent(`clickLite:retry-upload`)}),await t(`Click action bar item to emit actionsLite`,async()=>{await k.click(n.getByText(`Details`)),await D(n.getByTestId(`snackbar-item-event-output`)).toHaveTextContent(`actionsLite:view-details`)});let a=r[1].querySelector(`.d1-snackbarItem__close`);await D(a).toBeInTheDocument(),await D(a).toHaveAttribute(`aria-label`,`Dismiss error`),await t(`Click close button to emit close with value`,async()=>{a&&await k.click(a),await D(n.getByTestId(`snackbar-item-event-output`)).toHaveTextContent(`close:upload-error`)})}},P={name:`Настройка слотов`,render:()=>({components:{D1SnackbarItem:v},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=O(e);await D(t.getByTestId(`snackbar-slot-default`)).toHaveTextContent(`Custom default label`),await D(t.getByTestId(`snackbar-slot-description`)).toHaveTextContent(`Custom description slot`),await D(t.getByTestId(`snackbar-slot-body`)).toHaveTextContent(`Custom body slot content`)}},F={name:`Тест: HTML-контент, пользовательский компонент и комбинированный рендер тела`,render:()=>({components:{D1SnackbarItem:v},setup(){return{CustomNotificationBody:a({props:{title:{type:String,default:``},count:{type:Number,default:0}},setup(e){return()=>r(`span`,{"data-testid":`snackbar-custom-component`},e.title+`:`+String(e.count))}})}},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-snackbarItem`);await D(t.length).toBe(3),await D(t[0].querySelector(`.d1-snackbarItem__body strong`)).toHaveTextContent(`Formatted`),await D(t[1].querySelector(`[data-testid="snackbar-custom-component"]`)).toHaveTextContent(`Sync:3`);let n=t[2].querySelectorAll(`.d1-snackbarItem__body`);await D(n.length).toBe(3),await D(t[2].querySelector(`[data-testid="combined-html"]`)).toHaveTextContent(`HTML part`),await D(t[2].querySelector(`[data-testid="combined-slot"]`)).toHaveTextContent(`Slot part`),await D(t[2].querySelector(`[data-testid="snackbar-custom-component"]`)).toHaveTextContent(`Combined:7`)}},I={name:`Тест: Приоритет ARIA, видимость кнопки закрытия, ID, area и числовой ноль`,render:()=>({components:{D1SnackbarItem:v},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-snackbarItem`);await D(t.length).toBe(5),await D(t[0]).toHaveClass(`d1-snackbarItem--error`),await D(t[0]).toHaveClass(`d1-snackbarItem--success`),await D(t[0]).toHaveAttribute(`role`,`alert`),await D(t[0]).toHaveAttribute(`aria-live`,`assertive`),await D(t[1]).toHaveAttribute(`role`,`log`),await D(t[1]).toHaveAttribute(`aria-live`,`off`),await D(t[2].querySelector(`.d1-snackbarItem__close`)).toBeNull(),await D(t[3].querySelector(`.d1-snackbarItem__close`)).toBeNull(),await D(t[4].querySelector(`#snackbar-item-label-zero`)).toHaveTextContent(`0`),await D(t[4].querySelector(`#snackbar-item-description-zero`)).toHaveTextContent(`0`),await D(t[4].querySelector(`.d1-snackbarItem__button`)).toHaveTextContent(`0`),await D(t[4].querySelector(`.d1-snackbarItem__close`)).toHaveAttribute(`aria-label`,`Close zero`)}},L={name:`Тест: Модификаторы иконок, вторичные действия, actionsHide и actionsAttrs`,render:()=>({components:{D1SnackbarItem:v},template:`
        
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
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-snackbarItem`);await D(t.length).toBe(3);let n=t[0].querySelector(`.d1-snackbarItem__icon`),r=t[0].querySelector(`.d1-snackbarItem__trailing`);await D(n).toBeInTheDocument(),await D(n).toHaveAttribute(`data-custom-icon`,`snackbar`),await D(r).toBeInTheDocument(),await D(t[0].querySelector(`.d1-snackbarItem__actions`)).toHaveTextContent(`Primary Action`),await D(t[0].querySelector(`.d1-snackbarItem__actions`)).toHaveTextContent(`Secondary Action`),await D(t[1].querySelector(`.d1-snackbarItem__icon`)).toBeInTheDocument(),await D(t[1].querySelector(`.d1-snackbarItem__actions`)).toBeNull(),await D(t[2].querySelector(`.d1-snackbarItem__actions`)).toHaveTextContent(`From Attrs`)}},R=[`SnackbarItem`,`SnackbarItemBasic`,`SnackbarItemStatusAndEvents`,`SnackbarItemSlots`,`SnackbarItemTestHtmlAndComponent`,`SnackbarItemTestAriaAndStates`,`SnackbarItemTestIconsAndActions`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
  name: 'Базовые',
  render: () => ({
    components: { D1SnackbarItem },
    template: \`
        
        <div class="wiki-storybook-group">
          <D1SnackbarItem
            label="Detailed notification"
            description="Description text provides more context for the user."
            class="wiki-storybook-item--squared--lg"
          />
          <D1SnackbarItem
            label="Success message"
            icon="check_circle"
            class="wiki-storybook-item--squared--lg"
          />
          <D1SnackbarItem
            label="File deleted"
            icon="delete"
            button="Undo"
            class="wiki-storybook-item--squared--lg"
          />
          <D1SnackbarItem
            label="Connection lost"
            icon="wifi_off"
            :actions-list="[{ label: 'Retry' }]"
            class="wiki-storybook-item--squared--lg"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-snackbarItem')
    await expect(items.length).toBe(4)

    await expect(items[0].querySelector('.d1-snackbarItem__label')).toHaveTextContent('Detailed notification')
    await expect(items[0].querySelector('.d1-snackbarItem__description')).toHaveTextContent('Description text provides more context for the user.')
    await expect(items[1].querySelector('.d1-snackbarItem__icon')).toBeInTheDocument()
    await expect(items[2].querySelector('.d1-snackbarItem__button')).toHaveTextContent('Undo')
    await expect(items[3].querySelector('.d1-snackbarItem__actions')).toHaveTextContent('Retry')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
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
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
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
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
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
}`,...L.parameters?.docs?.source}}}})))()}export{N as a,T as c,P as i,j as n,z as o,M as r,w as s,E as t};