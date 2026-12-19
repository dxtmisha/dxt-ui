import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{i as p,n as m,r as h,t as g}from"./D1Tooltip-dSZ2P2vb.js";var _,v,y,b;function x(){return(x=e((()=>{f(),p(),_=[{name:`arrowAttrs`,type:`ConstrBind<ArrowProps>`},{name:`arrowPosition`,type:`string`,option:[`auto`,`top`,`bottom`,`left`,`right`]},{name:`arrowShow`,type:`boolean`},{name:`delay`,type:`number`},{name:`delayHide`,type:`number`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`disabled`,type:`boolean`},{name:`embedded`,type:`boolean`},{name:`indent`,type:`number`},{name:`inDom`,type:`boolean`},{name:`interactive`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`maxWidth`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`open`,type:`boolean`},{name:`top`,type:`boolean`}],v=[{name:`body`,description:`Slot for the tooltip body content/ Слот для основного содержимого тултипа`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`control`,description:`Slot for the control element that triggers the tooltip/ Слот для управляющего элемента, вызывающего тултип`,properties:[{name:`props`,type:`(TooltipControl) | undefined`}]},{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]}],y=[{name:`tooltip`,description:`Event triggered when the tooltip open state changes/ Событие при изменении состояния открытости тултипа`,properties:[{name:`open`,type:`boolean`}]}],b={component:`Tooltip`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{c(),u(),x(),S=new s(b.component,b.props,b.defaults,b.wikiDesign,d,o)})))()}var w=t({Tooltip:()=>A,TooltipAllSlots:()=>P,TooltipBasic:()=>j,TooltipEmbedded:()=>M,TooltipEventAndExpose:()=>N,TooltipTestPropsAndAria:()=>F,__namedExportsOrder:()=>I,default:()=>k}),T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{i(),m(),C(),r(),a(),{expect:T,within:E,userEvent:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k={title:`Ui/Tooltip`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},A={render:e=>({components:{D1Tooltip:g},setup:()=>({args:e}),template:`
      <D1Tooltip v-bind="args">
        <template #control="{ binds }">
          <button type="button" class="wiki-storybook-button" v-bind="binds">
            Hover me
          </button>
        </template>
      </D1Tooltip>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-tooltip__control`);await T(t).toBeInTheDocument()}},j={name:`Базовое размещение и стрелка`,render:()=>({components:{D1Tooltip:g},template:`
        
        <div class="wiki-storybook-flex wiki-storybook-flex-align-center">
          <D1Tooltip
            label="Default tooltip"
            description="Positioned below the trigger by default."
          >
            <template #control="{ binds }">
              <button type="button" class="wiki-storybook-button" v-bind="binds">
                Bottom
              </button>
            </template>
          </D1Tooltip>

          <D1Tooltip
            label="Top tooltip with arrow"
            top
            arrow-show
            :indent="12"
          >
            <template #control="{ binds }">
              <button type="button" class="wiki-storybook-button" v-bind="binds">
                Top + Arrow
              </button>
            </template>
          </D1Tooltip>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-tooltip__control`);await T(t.length).toBe(2)}},M={name:`Встроенный режим (embedded и inDom)`,render:()=>({components:{D1Tooltip:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Tooltip
            label="Inline Embedded Tooltip"
            description="Rendered inside the parent container without Teleport."
            in-dom
            embedded
            open
          >
            <template #control="{ binds }">
              <button type="button" class="wiki-storybook-button" v-bind="binds">
                Embedded Control
              </button>
            </template>
          </D1Tooltip>
        </div>
      
    `}),play:async({canvasElement:e})=>{await O(()=>{let t=e.querySelector(`.d1-tooltip--embedded`);T(t).toBeInTheDocument(),T(t).toHaveTextContent(`Inline Embedded Tooltip`)})}},N={name:`События и программный вызов toggle()`,render:()=>({components:{D1Tooltip:g},setup(){let e=n(null),t=n(`none`);return{tooltipReference:e,lastState:t,onTooltip:e=>{t.value=String(e)},onOpenTooltip:()=>{e.value?.toggle(!0,!0)},onCloseTooltip:()=>{e.value?.toggle(!1,!0)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="onOpenTooltip">
              Open Tooltip
            </button>
            <button type="button" class="wiki-storybook-button" @click="onCloseTooltip">
              Close Tooltip
            </button>
            <span data-testid="tooltip-event-state">state:{{ lastState }}</span>
          </div>

          <D1Tooltip
            ref="tooltipReference"
            label="Programmatic Tooltip"
            description="Controlled via exposed toggle() method."
            in-dom
            embedded
            @tooltip="onTooltip"
          >
            <template #control="{ binds }">
              <button type="button" class="wiki-storybook-button" v-bind="binds">
                Target Control
              </button>
            </template>
          </D1Tooltip>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=E(e),r=n.getByRole(`button`,{name:`Open Tooltip`}),i=n.getByRole(`button`,{name:`Close Tooltip`}),a=n.getByTestId(`tooltip-event-state`);await t(`Open tooltip via expose toggle(true, true)`,async()=>{await D.click(r),await O(()=>{T(a).toHaveTextContent(`state:true`)})}),await t(`Close tooltip via expose toggle(false, true)`,async()=>{await D.click(i),await O(()=>{T(a).toHaveTextContent(`state:false`)})})}},P={name:`Демонстрация всех слотов`,render:()=>({components:{D1Tooltip:g},template:`
        
        <D1Tooltip in-dom embedded open>
          <template #control="{ binds }">
            <button type="button" class="wiki-storybook-button" v-bind="binds">
              All Slots Control
            </button>
          </template>

          <template #default>
            Default Slot
          </template>

          <template #description>
            Description Slot
          </template>

          <template #body>
            <div class="wiki-storybook-item--padding">
              Body Slot Content
            </div>
          </template>
        </D1Tooltip>
      
    `}),play:async({canvasElement:e})=>{await O(()=>{let t=e.querySelector(`.d1-tooltip`);T(t).toBeInTheDocument(),T(t).toHaveTextContent(`Default Slot`),T(t).toHaveTextContent(`Description Slot`),T(t).toHaveTextContent(`Body Slot Content`)})}},F={name:`Тест: ARIA, interactive, disabled, числовой 0 и свойства стрелки`,render:()=>({components:{D1Tooltip:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <div data-testid="case-interactive">
            <D1Tooltip
              label="Interactive Label"
              description="Interactive Description"
              label-id="test-tooltip-label"
              description-id="test-tooltip-description"
              :interactive="true"
              in-dom
              embedded
              open
            >
              <template #control="{ binds }">
                <button type="button" class="wiki-storybook-button" v-bind="binds">
                  Interactive Trigger
                </button>
              </template>
            </D1Tooltip>
          </div>

          <div data-testid="case-non-interactive">
            <D1Tooltip
              :label="0"
              :description="0"
              :interactive="false"
              in-dom
              embedded
              open
              arrow-show
              arrow-position="top"
              :indent="0"
              :delay="0"
              :delay-hide="0"
            >
              <template #control="{ binds }">
                <button type="button" class="wiki-storybook-button" v-bind="binds">
                  Non-Interactive Trigger
                </button>
              </template>
            </D1Tooltip>
          </div>

          <div data-testid="case-disabled">
            <D1Tooltip
              label="Hidden When Disabled"
              disabled
              in-dom
              embedded
              open
            >
              <template #control="{ binds }">
                <button type="button" class="wiki-storybook-button" v-bind="binds">
                  Disabled Trigger
                </button>
              </template>
            </D1Tooltip>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await O(()=>{let t=e.querySelector(`[data-testid="case-interactive"]`),n=t?.querySelector(`.d1-tooltip__control`),r=t?.querySelector(`.d1-tooltip`);T(n).toHaveAttribute(`aria-expanded`),T(n).toHaveAttribute(`aria-controls`,r?.getAttribute(`id`)??``),T(r).toHaveAttribute(`role`,`region`),T(r).toHaveAttribute(`aria-labelledby`,`test-tooltip-label`),T(r).toHaveAttribute(`aria-describedby`,`test-tooltip-description`);let i=e.querySelector(`[data-testid="case-non-interactive"]`),a=i?.querySelector(`.d1-tooltip__control`),o=i?.querySelector(`.d1-tooltip`);T(a).toHaveAttribute(`aria-describedby`,o?.getAttribute(`id`)??``),T(o).toHaveAttribute(`role`,`tooltip`),T(o).toHaveTextContent(`0`);let s=e.querySelector(`[data-testid="case-disabled"]`);T(s?.querySelector(`.d1-tooltip`)).toBeNull()})}},I=[`Tooltip`,`TooltipBasic`,`TooltipEmbedded`,`TooltipEventAndExpose`,`TooltipAllSlots`,`TooltipTestPropsAndAria`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Tooltip },
    setup: () => ({ args }),
    template: \`
      <D1Tooltip v-bind="args">
        <template #control="{ binds }">
          <button type="button" class="wiki-storybook-button" v-bind="binds">
            Hover me
          </button>
        </template>
      </D1Tooltip>
    \`
  }),
  play: async ({ canvasElement }) => {
    const control = canvasElement.querySelector('.d1-tooltip__control')
    await expect(control).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Базовое размещение и стрелка',
  render: () => ({
    components: { D1Tooltip },
    template: \`
        
        <div class="wiki-storybook-flex wiki-storybook-flex-align-center">
          <D1Tooltip
            label="Default tooltip"
            description="Positioned below the trigger by default."
          >
            <template #control="{ binds }">
              <button type="button" class="wiki-storybook-button" v-bind="binds">
                Bottom
              </button>
            </template>
          </D1Tooltip>

          <D1Tooltip
            label="Top tooltip with arrow"
            top
            arrow-show
            :indent="12"
          >
            <template #control="{ binds }">
              <button type="button" class="wiki-storybook-button" v-bind="binds">
                Top + Arrow
              </button>
            </template>
          </D1Tooltip>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const controls = canvasElement.querySelectorAll('.d1-tooltip__control')
    await expect(controls.length).toBe(2)
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Встроенный режим (embedded и inDom)',
  render: () => ({
    components: { D1Tooltip },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Tooltip
            label="Inline Embedded Tooltip"
            description="Rendered inside the parent container without Teleport."
            in-dom
            embedded
            open
          >
            <template #control="{ binds }">
              <button type="button" class="wiki-storybook-button" v-bind="binds">
                Embedded Control
              </button>
            </template>
          </D1Tooltip>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const tooltipElement = canvasElement.querySelector('.d1-tooltip--embedded')
      expect(tooltipElement).toBeInTheDocument()
      expect(tooltipElement).toHaveTextContent('Inline Embedded Tooltip')
    })
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'События и программный вызов toggle()',
  render: () => ({
    components: { D1Tooltip },
    setup() {
      const tooltipReference = ref<TooltipExpose | null>(null)
      const lastState = ref<string>('none')
      const onTooltip = (open: boolean) => {
        lastState.value = String(open)
      }
      const onOpenTooltip = () => {
        tooltipReference.value?.toggle(true, true)
      }
      const onCloseTooltip = () => {
        tooltipReference.value?.toggle(false, true)
      }
      return { tooltipReference, lastState, onTooltip, onOpenTooltip, onCloseTooltip }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex wiki-storybook-flex-align-center">
            <button type="button" class="wiki-storybook-button" @click="onOpenTooltip">
              Open Tooltip
            </button>
            <button type="button" class="wiki-storybook-button" @click="onCloseTooltip">
              Close Tooltip
            </button>
            <span data-testid="tooltip-event-state">state:{{ lastState }}</span>
          </div>

          <D1Tooltip
            ref="tooltipReference"
            label="Programmatic Tooltip"
            description="Controlled via exposed toggle() method."
            in-dom
            embedded
            @tooltip="onTooltip"
          >
            <template #control="{ binds }">
              <button type="button" class="wiki-storybook-button" v-bind="binds">
                Target Control
              </button>
            </template>
          </D1Tooltip>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const openButton = canvas.getByRole('button', { name: 'Open Tooltip' })
    const closeButton = canvas.getByRole('button', { name: 'Close Tooltip' })
    const stateBadge = canvas.getByTestId('tooltip-event-state')

    await step('Open tooltip via expose toggle(true, true)', async () => {
      await userEvent.click(openButton)
      await waitFor(() => {
        expect(stateBadge).toHaveTextContent('state:true')
      })
    })

    await step('Close tooltip via expose toggle(false, true)', async () => {
      await userEvent.click(closeButton)
      await waitFor(() => {
        expect(stateBadge).toHaveTextContent('state:false')
      })
    })
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Демонстрация всех слотов',
  render: () => ({
    components: { D1Tooltip },
    template: \`
        
        <D1Tooltip in-dom embedded open>
          <template #control="{ binds }">
            <button type="button" class="wiki-storybook-button" v-bind="binds">
              All Slots Control
            </button>
          </template>

          <template #default>
            Default Slot
          </template>

          <template #description>
            Description Slot
          </template>

          <template #body>
            <div class="wiki-storybook-item--padding">
              Body Slot Content
            </div>
          </template>
        </D1Tooltip>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const tooltipElement = canvasElement.querySelector('.d1-tooltip')
      expect(tooltipElement).toBeInTheDocument()
      expect(tooltipElement).toHaveTextContent('Default Slot')
      expect(tooltipElement).toHaveTextContent('Description Slot')
      expect(tooltipElement).toHaveTextContent('Body Slot Content')
    })
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Тест: ARIA, interactive, disabled, числовой 0 и свойства стрелки',
  render: () => ({
    components: { D1Tooltip },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div data-testid="case-interactive">
            <D1Tooltip
              label="Interactive Label"
              description="Interactive Description"
              label-id="test-tooltip-label"
              description-id="test-tooltip-description"
              :interactive="true"
              in-dom
              embedded
              open
            >
              <template #control="{ binds }">
                <button type="button" class="wiki-storybook-button" v-bind="binds">
                  Interactive Trigger
                </button>
              </template>
            </D1Tooltip>
          </div>

          <div data-testid="case-non-interactive">
            <D1Tooltip
              :label="0"
              :description="0"
              :interactive="false"
              in-dom
              embedded
              open
              arrow-show
              arrow-position="top"
              :indent="0"
              :delay="0"
              :delay-hide="0"
            >
              <template #control="{ binds }">
                <button type="button" class="wiki-storybook-button" v-bind="binds">
                  Non-Interactive Trigger
                </button>
              </template>
            </D1Tooltip>
          </div>

          <div data-testid="case-disabled">
            <D1Tooltip
              label="Hidden When Disabled"
              disabled
              in-dom
              embedded
              open
            >
              <template #control="{ binds }">
                <button type="button" class="wiki-storybook-button" v-bind="binds">
                  Disabled Trigger
                </button>
              </template>
            </D1Tooltip>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const interactiveCase = canvasElement.querySelector('[data-testid="case-interactive"]')
      const interactiveTrigger = interactiveCase?.querySelector('.d1-tooltip__control')
      const interactivePopup = interactiveCase?.querySelector('.d1-tooltip')

      expect(interactiveTrigger).toHaveAttribute('aria-expanded')
      expect(interactiveTrigger).toHaveAttribute('aria-controls', interactivePopup?.getAttribute('id') ?? '')
      expect(interactivePopup).toHaveAttribute('role', 'region')
      expect(interactivePopup).toHaveAttribute('aria-labelledby', 'test-tooltip-label')
      expect(interactivePopup).toHaveAttribute('aria-describedby', 'test-tooltip-description')

      const nonInteractiveCase = canvasElement.querySelector('[data-testid="case-non-interactive"]')
      const nonInteractiveTrigger = nonInteractiveCase?.querySelector('.d1-tooltip__control')
      const nonInteractivePopup = nonInteractiveCase?.querySelector('.d1-tooltip')

      expect(nonInteractiveTrigger).toHaveAttribute('aria-describedby', nonInteractivePopup?.getAttribute('id') ?? '')
      expect(nonInteractivePopup).toHaveAttribute('role', 'tooltip')
      expect(nonInteractivePopup).toHaveTextContent('0')

      const disabledCase = canvasElement.querySelector('[data-testid="case-disabled"]')
      expect(disabledCase?.querySelector('.d1-tooltip')).toBeNull()
    })
  }
}`,...F.parameters?.docs?.source}}}})))()}export{M as a,S as c,j as i,C as l,A as n,N as o,P as r,L as s,w as t};