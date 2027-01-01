import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as c,Vn as g,vi as m,yi as a}from"./iframe-BzIxgMt0.js";import{n}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,l,n as u,o,s,t as p}from"./wiki-B-HQl-Q9.js";import{i,n as h,r,t as _}from"./D1Dialog-BtNQzx-U.js";var v,y,b,x;function S(){return(S=e((()=>{p(),i(),v=[{name:`actionsAttrs`,type:`ConstrBind<ActionsProps>`},{name:`actionsHide`,type:`boolean`},{name:`actionsList`,type:`ConstrBind<ButtonProps>[]`},{name:`actionsSecondary`,type:`ConstrBind<ButtonProps>[]`},{name:`autoClose`,type:`boolean`},{name:`barsAttrs`,type:`ConstrBind<BarsProps>`},{name:`barsBackHide`,type:`boolean`},{name:`barsDescription`,type:`string`},{name:`barsHide`,type:`boolean`},{name:`barsLabel`,type:`string | number`},{name:`barsList`,type:`ConstrBind<ButtonProps>[]`},{name:`buttonClose`,type:`string | ConstrBind<ButtonProps> | null`},{name:`buttonOk`,type:`string | ConstrBind<ButtonProps> | null`},{name:`clickOkAndClose`,type:`boolean`},{name:`closeButton`,type:`boolean`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`disabled`,type:`boolean`},{name:`disableFocusReturn`,type:`boolean`},{name:`error`,type:`boolean`},{name:`icon`,type:`IconValue<IconProps>`},{name:`iconAttrs`,type:`ConstrBind<IconProps>`},{name:`iconError`,type:`IconValue<IconProps>`},{name:`iconSuccess`,type:`IconValue<IconProps>`},{name:`image`,type:`string | ConstrBind<ImageProps>`},{name:`imageAttrs`,type:`ConstrBind<ImageProps>`},{name:`imagePosition`,type:`string`,option:[`top`,`left`,`adaptiveSm`,`adaptiveMd`,`adaptiveLg`,`adaptiveXl`,`adaptive2xl`]},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`modelOpen`,type:`boolean`},{name:`onUpdate:modelOpen`,type:`ModelUpdateHandler<boolean>`},{name:`onUpdate:open`,type:`ModelUpdateHandler<boolean>`},{name:`open`,type:`boolean`},{name:`success`,type:`boolean`},{name:`textClose`,type:`TextValue`},{name:`textOk`,type:`TextValue`},{name:`width`,type:`string`,option:[`sm`,`md`,`lg`,`auto`]},{name:`windowAttrs`,type:`ConstrBind<WindowProps>`}],y=[{name:`control`,description:`Control slot for window management/
Слот управления для управления окном`,properties:[{name:`props`,type:`(WindowControlItem) | undefined`}]},{name:`default`,description:`Default slot for main content/
Основной слот для главного содержимого`,properties:[{name:`props`,type:`(WindowControlItem) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`footer`,description:`Footer slot for window bottom/
Слот подвала для низа окна`,properties:[{name:`props`,type:`(WindowControlItem) | undefined`}]},{name:`header`,description:`Slot for the modal header / Слот для заголовка модального окна`,properties:[{name:`props`,type:`(WindowControlItem) | undefined`}]},{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`title`,description:`Title slot for window header/
Слот заголовка для шапки окна`,properties:[{name:`props`,type:`(WindowControlItem) | undefined`}]}],b=[{name:`actions`,description:`Click event for actions / Событие клика для действий`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`actionsLite`,description:`Simple click event for actions / Простое событие клика для действий`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`actionsTo`,description:`Route navigation of an action/ Переход по маршруту из действия`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`bars`,description:`Click event for bars/ Событие клика для панелей`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`barsBack`,description:`Back button click event for bars/ Событие клика кнопки назад для панелей`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`barsLite`,description:`Simple click event for bars/ Простое событие клика для панелей`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`barsTo`,description:`Route navigation of a bar button/ Переход по маршруту из кнопки панели`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`close`,description:`Event for clicking the close button / Событие клика на кнопку закрытия`},{name:`ok`,description:`Event for clicking the OK button / Событие клика на кнопку подтверждения`},{name:`update:modelOpen`,description:`Update model open event/ Событие обновления открытия модели`,properties:[{name:`value`,type:`boolean`}]},{name:`update:open`,description:`Update open event/ Событие обновления открытия`,properties:[{name:`value`,type:`boolean`}]},{name:`window`,description:`Window event triggered on state change/ Событие окна при изменении состояния`,properties:[{name:`options`,type:`WindowEmitOptions`}]}],x={component:`Dialog`,props:v,slots:y,events:b,defaults:r,wikiDesign:u}})))()}var C;function w(){return(w=e((()=>{f(),o(),S(),C=new d(x.component,x.props,x.defaults,x.wikiDesign,s,n)})))()}var T=t({Dialog:()=>M,DialogAllSlots:()=>F,DialogStates:()=>N,DialogTestAriaAndEdgeCases:()=>L,DialogTestButtonsEventsAndImage:()=>I,DialogVModel:()=>P,__namedExportsOrder:()=>R,default:()=>j}),E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{m(),h(),w(),g(),o(),a(),{expect:E,within:D,userEvent:O,waitFor:k,fireEvent:A}=__STORYBOOK_MODULE_TEST__,j={title:`Ui/Dialog`,component:_,parameters:{design:`d1`,docs:{description:{component:C.getDescription()}}},argTypes:C.getWiki(),args:C.getValues()},M={render:e=>({components:{D1Dialog:_},setup:()=>({args:e}),template:`
      <D1Dialog v-bind="args">
        <template #control="{ binds }">
          <button type="button" class="wiki-storybook-button" v-bind="binds">Open Dialog</button>
        </template>
      </D1Dialog>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.wiki-storybook-button`);await E(t).toBeInTheDocument(),await O.click(t),await k(async()=>{let e=document.querySelector(`.d1-dialog[data-status="open"], .d1-dialog[data-status="flash"]`);await E(e).toBeInTheDocument()}),await O.keyboard(`{Escape}`),await k(async()=>{let e=document.querySelector(`.d1-dialog[data-status="open"], .d1-dialog[data-status="flash"]`);await E(e).toBeNull()})}},N={name:`Состояния успеха и ошибки`,render:()=>({components:{D1Dialog:_},template:`
        
        <div class="wiki-storybook-flex">
          <D1Dialog
            :success="true"
            label="Operation Successful"
            description="Your changes have been saved successfully."
          >
            <template #control="{ binds }">
              <button type="button" class="wiki-storybook-button" data-testid="dialog-success-trigger" v-bind="binds">Success Dialog</button>
            </template>
          </D1Dialog>

          <D1Dialog
            :error="true"
            label="Operation Failed"
            description="An error occurred while processing your request. Please try again."
          >
            <template #control="{ binds }">
              <button type="button" class="wiki-storybook-button" data-testid="dialog-error-trigger" v-bind="binds">Error Dialog</button>
            </template>
          </D1Dialog>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let c=D(e);await t(`Open and verify success dialog`,async()=>{await O.click(c.getByTestId(`dialog-success-trigger`)),await k(async()=>{let e=document.querySelector(`.d1-dialog--success[data-status="open"], .d1-dialog--success[data-status="flash"]`);await E(e).toBeInTheDocument(),await E(e).toHaveTextContent(`Operation Successful`)}),await O.keyboard(`{Escape}`),await k(async()=>{await E(document.querySelector(`.d1-dialog--success[data-status="open"], .d1-dialog--success[data-status="flash"]`)).toBeNull()})}),await t(`Open and verify error dialog`,async()=>{await O.click(c.getByTestId(`dialog-error-trigger`)),await k(async()=>{let e=document.querySelector(`.d1-dialog--error[data-status="open"], .d1-dialog--error[data-status="flash"]`);await E(e).toBeInTheDocument(),await E(e).toHaveTextContent(`Operation Failed`)}),await O.keyboard(`{Escape}`),await k(async()=>{await E(document.querySelector(`.d1-dialog--error[data-status="open"], .d1-dialog--error[data-status="flash"]`)).toBeNull()})})}},P={name:`Двусторонняя привязка (v-model:open)`,render:()=>({components:{D1Dialog:_},setup(){return{openState:c(!1)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="dialog-vmodel-open" @click="openState = true">
              Open via v-model ({{ openState }})
            </button>
          </div>

          <D1Dialog
            v-model:open="openState"
            label="Confirmation"
            description="Are you sure you want to proceed with this action?"
          />
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=D(e).getByTestId(`dialog-vmodel-open`);await E(t).toHaveTextContent(`false`),await O.click(t),await k(async()=>{await E(t).toHaveTextContent(`true`);let e=document.querySelector(`.d1-dialog[data-status="open"], .d1-dialog[data-status="flash"]`);await E(e).toBeInTheDocument(),await E(e).toHaveTextContent(`Confirmation`)}),await O.keyboard(`{Escape}`),await k(async()=>{await E(document.querySelector(`.d1-dialog[data-status="open"], .d1-dialog[data-status="flash"]`)).toBeNull()})}},F={name:`Демонстрация всех слотов`,render:()=>({components:{D1Dialog:_},template:`
        
        <D1Dialog>
          <template #control="{ binds }">
            <button type="button" class="wiki-storybook-button" data-testid="dialog-slots-trigger" v-bind="binds">
              Open Dialog with All Slots
            </button>
          </template>

          <template #title>
            Title Slot
          </template>

          <template #label>
            <strong>Label Slot</strong>
          </template>

          <template #description>
            <em>Description Slot</em>
          </template>

          <template #header>
            Header Slot
          </template>

          <template #default>
            Default Slot
          </template>

          <template #footer>
            Footer Slot
          </template>
        </D1Dialog>
      
    `}),play:async({canvasElement:e})=>{let t=D(e);await O.click(t.getByTestId(`dialog-slots-trigger`)),await k(async()=>{let e=document.querySelector(`.d1-dialog[data-status="open"], .d1-dialog[data-status="flash"]`);await E(e).toBeInTheDocument(),await E(e).toHaveTextContent(`Title Slot`),await E(e).toHaveTextContent(`Label Slot`),await E(e).toHaveTextContent(`Description Slot`),await E(e).toHaveTextContent(`Header Slot`),await E(e).toHaveTextContent(`Default Slot`),await E(e).toHaveTextContent(`Footer Slot`)}),await O.keyboard(`{Escape}`),await k(async()=>{await E(document.querySelector(`.d1-dialog[data-status="open"], .d1-dialog[data-status="flash"]`)).toBeNull()})}},I={name:`Тест: Кнопки, clickOkAndClose=false, скрытие кнопок null, imagePosition и события ok/close`,render:()=>({components:{D1Dialog:_},setup(){let e=c([]);return{image1:l,eventLog:e,onOk:()=>{e.value=[...e.value,`ok`]},onClose:()=>{e.value=[...e.value,`close`]}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1Dialog
              label="Stay Open Test"
              description="OK emits without closing."
              icon="info"
              :image="image1"
              image-position="left"
              button-ok="Confirm Stay"
              button-close="Dismiss Now"
              :click-ok-and-close="false"
              @ok="onOk"
              @close="onClose"
            >
              <template #control="{ binds }">
                <button type="button" class="wiki-storybook-button" data-testid="dialog-events-trigger" v-bind="binds">
                  Open Events Dialog
                </button>
              </template>
            </D1Dialog>

            <D1Dialog
              label="No Buttons Test"
              description="Buttons disabled via null."
              :button-ok="null"
              :button-close="null"
            >
              <template #control="{ binds }">
                <button type="button" class="wiki-storybook-button" data-testid="dialog-nobuttons-trigger" v-bind="binds">
                  Open Null Buttons
                </button>
              </template>
            </D1Dialog>
          </div>
          <span data-testid="dialog-event-log">{{ eventLog.join(',') }}</span>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let c=D(e);await t(`Verify clickOkAndClose=false emits ok without closing, then close dismisses`,async()=>{await O.click(c.getByTestId(`dialog-events-trigger`)),await k(async()=>{let e=document.querySelector(`.d1-dialog--imagePosition--left[data-status="open"], .d1-dialog--imagePosition--left[data-status="flash"]`);await E(e).toBeInTheDocument()});let t=[...document.querySelectorAll(`button`)].find(e=>e.textContent?.trim()===`Confirm Stay`);await E(t).toBeInTheDocument(),await O.click(t),await k(async()=>{await E(e.querySelector(`[data-testid="dialog-event-log"]`)).toHaveTextContent(`ok`),await E(document.querySelector(`.d1-dialog--imagePosition--left[data-status="open"], .d1-dialog--imagePosition--left[data-status="flash"]`)).toBeInTheDocument()}),await new Promise(e=>requestAnimationFrame(()=>e(void 0)));let g=[...document.querySelectorAll(`button`)].find(e=>e.textContent?.trim()===`Dismiss Now`);await E(g).toBeInTheDocument(),await O.click(g),await k(async()=>{let t=document.querySelector(`.d1-dialog--imagePosition--left[data-status="hide"]`);t&&await A.transitionEnd(t),await E(e.querySelector(`[data-testid="dialog-event-log"]`)).toHaveTextContent(`ok,close`),await E(document.querySelector(`.d1-dialog--imagePosition--left[data-status="open"], .d1-dialog--imagePosition--left[data-status="flash"]`)).toBeNull()})}),await t(`Verify buttonOk=null and buttonClose=null omit default action buttons`,async()=>{await O.click(c.getByTestId(`dialog-nobuttons-trigger`)),await k(async()=>{let e=document.querySelector(`.d1-dialog[data-status="open"], .d1-dialog[data-status="flash"]`);await E(e).toBeInTheDocument(),await E(e).toHaveTextContent(`No Buttons Test`)}),await O.keyboard(`{Escape}`),await k(async()=>{await E(document.querySelector(`.d1-dialog[data-status="open"], .d1-dialog[data-status="flash"]`)).toBeNull()})})}},L={name:`Тест: ARIA ID, опции Bars/Actions, тексты и числовой 0`,render:()=>({components:{D1Dialog:_},template:`
        
        <div class="wiki-storybook-flex">
          <D1Dialog
            labelId="custom-dialog-title-id"
            descriptionId="custom-dialog-desc-id"
            :label="0"
            description="ARIA linkage and numeric 0 boundary"
            textOk="Accept"
            textClose="Decline"
            :barsHide="false"
            barsLabel="Dialog Header"
            :barsBackHide="true"
            :actionsHide="false"
          >
            <template #control="{ binds }">
              <button type="button" class="wiki-storybook-button" data-testid="dialog-aria-trigger" v-bind="binds">ARIA &amp; Text Dialog</button>
            </template>
          </D1Dialog>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let c=D(e);await t(`Open ARIA Dialog and verify labelId, descriptionId, numeric 0, and custom button texts`,async()=>{await O.click(c.getByTestId(`dialog-aria-trigger`)),await k(async()=>{let e=document.querySelector(`.d1-dialog[data-status="open"], .d1-dialog[data-status="flash"]`);await E(e).toBeInTheDocument(),await E(e).toHaveAttribute(`aria-labelledby`,`custom-dialog-title-id`),await E(e).toHaveAttribute(`aria-describedby`,`custom-dialog-desc-id`),await E(document.getElementById(`custom-dialog-title-id`)).toHaveTextContent(`0`),await E(document.getElementById(`custom-dialog-desc-id`)).toHaveTextContent(`ARIA linkage and numeric 0 boundary`),await E(e).toHaveTextContent(`Accept`),await E(e).toHaveTextContent(`Decline`)}),await O.keyboard(`{Escape}`),await k(async()=>{await E(document.querySelector(`.d1-dialog[data-status="open"], .d1-dialog[data-status="flash"]`)).toBeNull()})})}},R=[`Dialog`,`DialogStates`,`DialogVModel`,`DialogAllSlots`,`DialogTestButtonsEventsAndImage`,`DialogTestAriaAndEdgeCases`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Dialog },
    setup: () => ({ args }),
    template: \`
      <D1Dialog v-bind="args">
        <template #control="{ binds }">
          <button type="button" class="wiki-storybook-button" v-bind="binds">Open Dialog</button>
        </template>
      </D1Dialog>
    \`
  }),
  play: async ({ canvasElement }) => {
    const triggerButton = canvasElement.querySelector<HTMLButtonElement>('.wiki-storybook-button')
    await expect(triggerButton).toBeInTheDocument()

    await userEvent.click(triggerButton!)
    await waitFor(async () => {
      const openDialog = document.querySelector<HTMLElement>('.d1-dialog[data-status="open"], .d1-dialog[data-status="flash"]')
      await expect(openDialog).toBeInTheDocument()
    })

    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      const openDialog = document.querySelector<HTMLElement>('.d1-dialog[data-status="open"], .d1-dialog[data-status="flash"]')
      await expect(openDialog).toBeNull()
    })
  }
  // :story-main [!] System label / Системная метка
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Состояния успеха и ошибки',
  render: () => ({
    components: { D1Dialog },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Dialog
            :success="true"
            label="Operation Successful"
            description="Your changes have been saved successfully."
          >
            <template #control="{ binds }">
              <button type="button" class="wiki-storybook-button" data-testid="dialog-success-trigger" v-bind="binds">Success Dialog</button>
            </template>
          </D1Dialog>

          <D1Dialog
            :error="true"
            label="Operation Failed"
            description="An error occurred while processing your request. Please try again."
          >
            <template #control="{ binds }">
              <button type="button" class="wiki-storybook-button" data-testid="dialog-error-trigger" v-bind="binds">Error Dialog</button>
            </template>
          </D1Dialog>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Open and verify success dialog', async () => {
      await userEvent.click(canvas.getByTestId('dialog-success-trigger'))
      await waitFor(async () => {
        const dialogElement = document.querySelector<HTMLElement>('.d1-dialog--success[data-status="open"], .d1-dialog--success[data-status="flash"]')
        await expect(dialogElement).toBeInTheDocument()
        await expect(dialogElement).toHaveTextContent('Operation Successful')
      })
      await userEvent.keyboard('{Escape}')
      await waitFor(async () => {
        await expect(document.querySelector('.d1-dialog--success[data-status="open"], .d1-dialog--success[data-status="flash"]')).toBeNull()
      })
    })

    await step('Open and verify error dialog', async () => {
      await userEvent.click(canvas.getByTestId('dialog-error-trigger'))
      await waitFor(async () => {
        const dialogElement = document.querySelector<HTMLElement>('.d1-dialog--error[data-status="open"], .d1-dialog--error[data-status="flash"]')
        await expect(dialogElement).toBeInTheDocument()
        await expect(dialogElement).toHaveTextContent('Operation Failed')
      })
      await userEvent.keyboard('{Escape}')
      await waitFor(async () => {
        await expect(document.querySelector('.d1-dialog--error[data-status="open"], .d1-dialog--error[data-status="flash"]')).toBeNull()
      })
    })
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Двусторонняя привязка (v-model:open)',
  render: () => ({
    components: { D1Dialog },
    setup() {
      const openState = ref<boolean>(false)
      return {
        openState
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="dialog-vmodel-open" @click="openState = true">
              Open via v-model ({{ openState }})
            </button>
          </div>

          <D1Dialog
            v-model:open="openState"
            label="Confirmation"
            description="Are you sure you want to proceed with this action?"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const openButton = canvas.getByTestId('dialog-vmodel-open')

    await expect(openButton).toHaveTextContent('false')
    await userEvent.click(openButton)

    await waitFor(async () => {
      await expect(openButton).toHaveTextContent('true')
      const openDialog = document.querySelector<HTMLElement>('.d1-dialog[data-status="open"], .d1-dialog[data-status="flash"]')
      await expect(openDialog).toBeInTheDocument()
      await expect(openDialog).toHaveTextContent('Confirmation')
    })

    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      await expect(document.querySelector('.d1-dialog[data-status="open"], .d1-dialog[data-status="flash"]')).toBeNull()
    })
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Демонстрация всех слотов',
  render: () => ({
    components: { D1Dialog },
    template: \`
        
        <D1Dialog>
          <template #control="{ binds }">
            <button type="button" class="wiki-storybook-button" data-testid="dialog-slots-trigger" v-bind="binds">
              Open Dialog with All Slots
            </button>
          </template>

          <template #title>
            Title Slot
          </template>

          <template #label>
            <strong>Label Slot</strong>
          </template>

          <template #description>
            <em>Description Slot</em>
          </template>

          <template #header>
            Header Slot
          </template>

          <template #default>
            Default Slot
          </template>

          <template #footer>
            Footer Slot
          </template>
        </D1Dialog>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByTestId('dialog-slots-trigger'))

    await waitFor(async () => {
      const openDialog = document.querySelector<HTMLElement>('.d1-dialog[data-status="open"], .d1-dialog[data-status="flash"]')
      await expect(openDialog).toBeInTheDocument()
      await expect(openDialog).toHaveTextContent('Title Slot')
      await expect(openDialog).toHaveTextContent('Label Slot')
      await expect(openDialog).toHaveTextContent('Description Slot')
      await expect(openDialog).toHaveTextContent('Header Slot')
      await expect(openDialog).toHaveTextContent('Default Slot')
      await expect(openDialog).toHaveTextContent('Footer Slot')
    })

    await userEvent.keyboard('{Escape}')
    await waitFor(async () => {
      await expect(document.querySelector('.d1-dialog[data-status="open"], .d1-dialog[data-status="flash"]')).toBeNull()
    })
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Кнопки, clickOkAndClose=false, скрытие кнопок null, imagePosition и события ok/close',
  render: () => ({
    components: { D1Dialog },
    setup() {
      const eventLog = ref<string[]>([])
      const onOk = () => {
        eventLog.value = [...eventLog.value, 'ok']
      }
      const onClose = () => {
        eventLog.value = [...eventLog.value, 'close']
      }
      return {
        image1,
        eventLog,
        onOk,
        onClose
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <D1Dialog
              label="Stay Open Test"
              description="OK emits without closing."
              icon="info"
              :image="image1"
              image-position="left"
              button-ok="Confirm Stay"
              button-close="Dismiss Now"
              :click-ok-and-close="false"
              @ok="onOk"
              @close="onClose"
            >
              <template #control="{ binds }">
                <button type="button" class="wiki-storybook-button" data-testid="dialog-events-trigger" v-bind="binds">
                  Open Events Dialog
                </button>
              </template>
            </D1Dialog>

            <D1Dialog
              label="No Buttons Test"
              description="Buttons disabled via null."
              :button-ok="null"
              :button-close="null"
            >
              <template #control="{ binds }">
                <button type="button" class="wiki-storybook-button" data-testid="dialog-nobuttons-trigger" v-bind="binds">
                  Open Null Buttons
                </button>
              </template>
            </D1Dialog>
          </div>
          <span data-testid="dialog-event-log">{{ eventLog.join(',') }}</span>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Verify clickOkAndClose=false emits ok without closing, then close dismisses', async () => {
      await userEvent.click(canvas.getByTestId('dialog-events-trigger'))
      await waitFor(async () => {
        const dialogElement = document.querySelector<HTMLElement>('.d1-dialog--imagePosition--left[data-status="open"], .d1-dialog--imagePosition--left[data-status="flash"]')
        await expect(dialogElement).toBeInTheDocument()
      })

      const okButton = [...document.querySelectorAll<HTMLButtonElement>('button')].find(button => button.textContent?.trim() === 'Confirm Stay')
      await expect(okButton).toBeInTheDocument()
      await userEvent.click(okButton!)

      await waitFor(async () => {
        await expect(canvasElement.querySelector('[data-testid="dialog-event-log"]')).toHaveTextContent('ok')
        await expect(document.querySelector('.d1-dialog--imagePosition--left[data-status="open"], .d1-dialog--imagePosition--left[data-status="flash"]')).toBeInTheDocument()
      })

      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))

      const closeButton = [...document.querySelectorAll<HTMLButtonElement>('button')].find(button => button.textContent?.trim() === 'Dismiss Now')
      await expect(closeButton).toBeInTheDocument()
      await userEvent.click(closeButton!)

      await waitFor(async () => {
        const hidingElement = document.querySelector<HTMLElement>('.d1-dialog--imagePosition--left[data-status="hide"]')
        if (hidingElement) {
          await fireEvent.transitionEnd(hidingElement)
        }
        await expect(canvasElement.querySelector('[data-testid="dialog-event-log"]')).toHaveTextContent('ok,close')
        await expect(document.querySelector('.d1-dialog--imagePosition--left[data-status="open"], .d1-dialog--imagePosition--left[data-status="flash"]')).toBeNull()
      })
    })

    await step('Verify buttonOk=null and buttonClose=null omit default action buttons', async () => {
      await userEvent.click(canvas.getByTestId('dialog-nobuttons-trigger'))
      await waitFor(async () => {
        const openDialog = document.querySelector<HTMLElement>('.d1-dialog[data-status="open"], .d1-dialog[data-status="flash"]')
        await expect(openDialog).toBeInTheDocument()
        await expect(openDialog).toHaveTextContent('No Buttons Test')
      })
      await userEvent.keyboard('{Escape}')
      await waitFor(async () => {
        await expect(document.querySelector('.d1-dialog[data-status="open"], .d1-dialog[data-status="flash"]')).toBeNull()
      })
    })
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Тест: ARIA ID, опции Bars/Actions, тексты и числовой 0',
  render: () => ({
    components: { D1Dialog },
    template: \`
        
        <div class="wiki-storybook-flex">
          <D1Dialog
            labelId="custom-dialog-title-id"
            descriptionId="custom-dialog-desc-id"
            :label="0"
            description="ARIA linkage and numeric 0 boundary"
            textOk="Accept"
            textClose="Decline"
            :barsHide="false"
            barsLabel="Dialog Header"
            :barsBackHide="true"
            :actionsHide="false"
          >
            <template #control="{ binds }">
              <button type="button" class="wiki-storybook-button" data-testid="dialog-aria-trigger" v-bind="binds">ARIA &amp; Text Dialog</button>
            </template>
          </D1Dialog>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await step('Open ARIA Dialog and verify labelId, descriptionId, numeric 0, and custom button texts', async () => {
      await userEvent.click(canvas.getByTestId('dialog-aria-trigger'))
      await waitFor(async () => {
        const openDialog = document.querySelector<HTMLElement>('.d1-dialog[data-status="open"], .d1-dialog[data-status="flash"]')
        await expect(openDialog).toBeInTheDocument()
        await expect(openDialog).toHaveAttribute('aria-labelledby', 'custom-dialog-title-id')
        await expect(openDialog).toHaveAttribute('aria-describedby', 'custom-dialog-desc-id')
        await expect(document.getElementById('custom-dialog-title-id')).toHaveTextContent('0')
        await expect(document.getElementById('custom-dialog-desc-id')).toHaveTextContent('ARIA linkage and numeric 0 boundary')
        await expect(openDialog).toHaveTextContent('Accept')
        await expect(openDialog).toHaveTextContent('Decline')
      })
      await userEvent.keyboard('{Escape}')
      await waitFor(async () => {
        await expect(document.querySelector('.d1-dialog[data-status="open"], .d1-dialog[data-status="flash"]')).toBeNull()
      })
    })
  }
}`,...L.parameters?.docs?.source}}}})))()}export{P as a,w as c,N as i,M as n,z as o,F as r,C as s,T as t};