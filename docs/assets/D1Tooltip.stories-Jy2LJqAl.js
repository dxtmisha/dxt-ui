import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,bi as p,yi as a}from"./iframe-DcaNqZNv.js";import{n as s}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{d,f,l,n as u,o,t}from"./wiki-_4Is9OVk.js";import{i,n as m,r as h,t as g}from"./D1Tooltip-BWmNLMGx.js";var _,v,y,b;function x(){return(x=n((()=>{t(),i(),_=[{name:`arrowAttrs`,type:`ConstrBind<ArrowProps>`},{name:`arrowPosition`,type:`string`,option:[`auto`,`top`,`bottom`,`left`,`right`]},{name:`arrowShow`,type:`boolean`},{name:`delay`,type:`number`},{name:`delayHide`,type:`number`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`disabled`,type:`boolean`},{name:`embedded`,type:`boolean`},{name:`indent`,type:`number`},{name:`inDom`,type:`boolean`},{name:`interactive`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`maxWidth`,type:`string`,option:[`sm`,`md`,`lg`]},{name:`open`,type:`boolean`},{name:`top`,type:`boolean`}],v=[{name:`body`,description:`Slot for the tooltip body content/ Слот для основного содержимого тултипа`,properties:[{name:`props`,type:`(() => any) | undefined`}]},{name:`control`,description:`Slot for the control element that triggers the tooltip/ Слот для управляющего элемента, вызывающего тултип`,properties:[{name:`props`,type:`(TooltipControl) | undefined`}]},{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]}],y=[{name:`tooltip`,description:`Event triggered when the tooltip open state changes/ Событие при изменении состояния открытости тултипа`,properties:[{name:`open`,type:`boolean`}]}],b={component:`Tooltip`,props:_,slots:v,events:y,defaults:h,wikiDesign:u}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,l,s)})))()}var w=r({Tooltip:()=>A,TooltipAllSlots:()=>N,TooltipEmbedded:()=>j,TooltipEventAndExpose:()=>M,TooltipTestPropsAndAria:()=>P,__namedExportsOrder:()=>F,default:()=>k}),T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=n((()=>{a(),m(),C(),c(),p(),{expect:T,within:E,userEvent:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k={title:`Ui/Tooltip`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},A={render:n=>({components:{D1Tooltip:g},setup:()=>({args:n}),template:`
      <D1Tooltip v-bind="args">
        <template #control="{ binds }">
          <button type="button" class="wiki-storybook-button" v-bind="binds">
            Hover me
          </button>
        </template>
      </D1Tooltip>
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-tooltip__control`);await T(r).toBeInTheDocument()}},j={name:`Встроенный режим (embedded и inDom)`,render:()=>({components:{D1Tooltip:g},template:`
        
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
      
    `}),play:async({canvasElement:n})=>{await O(()=>{let r=n.querySelector(`.d1-tooltip--embedded`);T(r).toBeInTheDocument(),T(r).toHaveTextContent(`Inline Embedded Tooltip`)})}},M={name:`События и программный вызов toggle()`,render:()=>({components:{D1Tooltip:g},setup(){let n=e(null),r=e(`none`);return{tooltipReference:n,lastState:r,onTooltip:n=>{r.value=String(n)},onOpenTooltip:()=>{n.value?.toggle(!0,!0)},onCloseTooltip:()=>{n.value?.toggle(!1,!0)}}},template:`
        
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
      
    `}),play:async({canvasElement:n,step:r})=>{let e=E(n),c=e.getByRole(`button`,{name:`Open Tooltip`}),p=e.getByRole(`button`,{name:`Close Tooltip`}),a=e.getByTestId(`tooltip-event-state`);await r(`Open tooltip via expose toggle(true, true)`,async()=>{await D.click(c),await O(()=>{T(a).toHaveTextContent(`state:true`)})}),await r(`Close tooltip via expose toggle(false, true)`,async()=>{await D.click(p),await O(()=>{T(a).toHaveTextContent(`state:false`)})})}},N={name:`Демонстрация всех слотов`,render:()=>({components:{D1Tooltip:g},template:`
        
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
      
    `}),play:async({canvasElement:n})=>{await O(()=>{let r=n.querySelector(`.d1-tooltip`);T(r).toBeInTheDocument(),T(r).toHaveTextContent(`Default Slot`),T(r).toHaveTextContent(`Description Slot`),T(r).toHaveTextContent(`Body Slot Content`)})}},P={name:`Тест: ARIA, interactive, disabled, числовой 0 и свойства стрелки`,render:()=>({components:{D1Tooltip:g},template:`
        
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
      
    `}),play:async({canvasElement:n})=>{await O(()=>{let r=n.querySelector(`[data-testid="case-interactive"]`),e=r?.querySelector(`.d1-tooltip__control`),c=r?.querySelector(`.d1-tooltip`);T(e).toHaveAttribute(`aria-expanded`),T(e).toHaveAttribute(`aria-controls`,c?.getAttribute(`id`)??``),T(c).toHaveAttribute(`role`,`region`),T(c).toHaveAttribute(`aria-labelledby`,`test-tooltip-label`),T(c).toHaveAttribute(`aria-describedby`,`test-tooltip-description`);let p=n.querySelector(`[data-testid="case-non-interactive"]`),a=p?.querySelector(`.d1-tooltip__control`),s=p?.querySelector(`.d1-tooltip`);T(a).toHaveAttribute(`aria-describedby`,s?.getAttribute(`id`)??``),T(s).toHaveAttribute(`role`,`tooltip`),T(s).toHaveTextContent(`0`);let d=n.querySelector(`[data-testid="case-disabled"]`);T(d?.querySelector(`.d1-tooltip`)).toBeNull()})}},F=[`Tooltip`,`TooltipEmbedded`,`TooltipEventAndExpose`,`TooltipAllSlots`,`TooltipTestPropsAndAria`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}}})))()}export{M as a,C as c,j as i,A as n,I as o,N as r,S as s,w as t};