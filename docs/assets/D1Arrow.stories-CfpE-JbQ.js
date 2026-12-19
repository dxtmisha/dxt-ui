import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as n,Rn as r,mn as i,vr as a,yr as o}from"./iframe-DVSrIVEG.js";import{t as s}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as c,f as l,n as u,o as d,s as f,t as p}from"./wiki-DjMatuzr.js";import{i as m,n as h,r as g,t as _}from"./D1Arrow-BPZg-16O.js";var v,y,b,x;function S(){return(S=e((()=>{p(),m(),v=[{name:`elementTarget`,type:`string | HTMLElement`},{name:`position`,type:`string`,option:[`auto`,`top`,`bottom`,`left`,`right`]},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]}],y=[],b=[],x={component:`Arrow`,props:v,slots:y,events:b,defaults:g,wikiDesign:u}})))()}var C;function w(){return(w=e((()=>{l(),d(),S(),C=new c(x.component,x.props,x.defaults,x.wikiDesign,f,s)})))()}var T=t({Arrow:()=>j,ArrowBasic:()=>M,ArrowParentInheritance:()=>P,ArrowPositions:()=>N,ArrowTestDynamicPositionSwitching:()=>I,ArrowTestElementTargetFormats:()=>F,__namedExportsOrder:()=>L,default:()=>A}),E,D,O,k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{a(),h(),w(),i(),o(),{expect:E,within:D,userEvent:O,waitFor:k}=__STORYBOOK_MODULE_TEST__,A={title:`Ui/Arrow`,component:_,parameters:{design:`d1`,docs:{description:{component:C.getDescription()}}},argTypes:C.getWiki(),args:C.getValues()},j={render:e=>({components:{D1Arrow:_},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--center">
        <div>
          <div
            style="
              width: 256px;
              margin-bottom: 32px;
              margin-left: 32px;
            "
          >
            <div
              id="id-arrow-target"
              style="
                padding: 8px;
                width: min-content;
                border-radius: 8px;
                background-color: #e9d5ff;
              "
            >
              Target
            </div>
          </div>
          <div
            style="
              position: relative;
              width: 256px;
              height: 128px;
              border-radius: 16px;
              background-color: #dbeafe;
              border: 2px solid #93c5fd;
              box-shadow: 0 0 8px rgba(30, 58, 138, 0.24);
            "
          >
            <D1Arrow v-bind="args"/>
          </div>
        </div>
      </div>
    `}),play:async({canvasElement:e})=>{await k(()=>{let t=e.querySelector(`.d1-arrow`);E(t).toBeInTheDocument(),E(t).toHaveAttribute(`aria-hidden`,`true`),E(t?.querySelector(`.d1-arrow__arrowArea`)).toBeInTheDocument()})}},M={name:`Интерактивное автопозиционирование и update()`,render:()=>({components:{D1Arrow:_},setup(){let e=r(),t=r(),n=r(),i=r(`16px`),a=r(`8px`),o=r(0);return{arenaElement:e,targetElement:t,arrowComponent:n,positionX:i,positionY:a,updateCount:o,onArenaClick:r=>{if(e.value){let s=e.value.getBoundingClientRect(),c=0,l=0;if(t.value){let e=t.value.getBoundingClientRect();c=e.width/2,l=e.height/2}i.value=Math.round(r.clientX-s.left-c)+`px`,a.value=Math.round(r.clientY-s.top-l)+`px`,requestAnimationFrame(()=>{n.value?.update(),o.value+=1})}},onForceUpdate:()=>{n.value?.update(),o.value+=1}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button
              class="wiki-storybook-button"
              type="button"
              @click="onForceUpdate"
            >
              Call update() ({{ updateCount }})
            </button>
          </div>
          <div
            ref="arenaElement"
            class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--center"
            style="position: relative; cursor: crosshair; min-height: 240px;"
            @click="onArenaClick"
          >
            <div
              ref="targetElement"
              id="id-arrow-target-interactive"
              style="
                position: absolute;
                padding: 8px 12px;
                width: min-content;
                border-radius: 8px;
                background-color: #e9d5ff;
                text-wrap: nowrap;
                pointer-events: none;
              "
              :style="{ left: positionX, top: positionY }"
            >
              Target Element
            </div>
            <div
              style="
                position: relative;
                width: 240px;
                height: 96px;
                border-radius: 16px;
                background-color: #dbeafe;
                border: 2px solid #93c5fd;
                box-shadow: 0 0 8px rgba(30, 58, 138, 0.24);
                display: flex;
                align-items: center;
                justify-content: center;
              "
            >
              Click arena to move target
              <D1Arrow
                ref="arrowComponent"
                position="auto"
                element-target="#id-arrow-target-interactive"
              />
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=D(e);await k(()=>{let t=e.querySelector(`.d1-arrow`);E(t).toBeInTheDocument(),E(t).toHaveClass(`d1-arrow--position--auto`),E(t?.style.getPropertyValue(`--d1-arrow-sys-shift`)).not.toBe(``)}),await t(`Trigger manual update() button`,async()=>{let e=n.getByRole(`button`,{name:/Call update/i});await O.click(e),await E(e).toHaveTextContent(`Call update() (1)`)})}},N={name:`Статические позиции`,render:()=>({components:{D1Arrow:_},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">top</div>
            <div style="position: relative; width: 112px; height: 56px; border-radius: 10px; background-color: #dbeafe; display: flex; align-items: center; justify-content: center;">
              Top
              <D1Arrow position="top"/>
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">bottom</div>
            <div style="position: relative; width: 112px; height: 56px; border-radius: 10px; background-color: #dbeafe; display: flex; align-items: center; justify-content: center;">
              Bottom
              <D1Arrow position="bottom"/>
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">left</div>
            <div style="position: relative; width: 112px; height: 56px; border-radius: 10px; background-color: #dbeafe; display: flex; align-items: center; justify-content: center;">
              Left
              <D1Arrow position="left"/>
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">right</div>
            <div style="position: relative; width: 112px; height: 56px; border-radius: 10px; background-color: #dbeafe; display: flex; align-items: center; justify-content: center;">
              Right
              <D1Arrow position="right"/>
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await k(()=>{let t=e.querySelectorAll(`.d1-arrow`);E(t.length).toBe(4),E(t[0]).toHaveClass(`d1-arrow--position--top`),E(t[0]).toHaveClass(`d1-arrow--direction--top`),E(t[1]).toHaveClass(`d1-arrow--position--bottom`),E(t[1]).toHaveClass(`d1-arrow--direction--bottom`),E(t[2]).toHaveClass(`d1-arrow--position--left`),E(t[2]).toHaveClass(`d1-arrow--direction--left`),E(t[3]).toHaveClass(`d1-arrow--position--right`),E(t[3]).toHaveClass(`d1-arrow--direction--right`)})}},P={name:`Наследование фона и рамки родителя`,render:()=>({components:{D1Arrow:_},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Solid surface</div>
            <div style="position: relative; width: 140px; height: 64px; border-radius: 12px; background-color: #ede9fe; display: flex; align-items: center; justify-content: center;">
              Solid
              <D1Arrow position="top"/>
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Bordered + Rounded</div>
            <div style="position: relative; width: 140px; height: 64px; border-radius: 20px; background-color: #ffffff; border: 2px solid #2563eb; display: flex; align-items: center; justify-content: center;">
              Bordered
              <D1Arrow position="bottom"/>
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await k(()=>{let t=e.querySelectorAll(`.d1-arrow`);E(t.length).toBe(2);let n=t[0].parentElement;E(n).toHaveClass(`d1-arrow__parent`),E(n).not.toHaveAttribute(`data-arrow`,`border`),E(t[0].querySelector(`.d1-arrow__border`)).toBeNull();let r=t[1].parentElement;E(r).toHaveClass(`d1-arrow__parent`),E(r).toHaveAttribute(`data-arrow`,`border`),E(t[1].querySelector(`.d1-arrow__border`)).toBeInTheDocument(),E(t[1].style.getPropertyValue(`--d1-arrow-sys-borderWidth`)).toBe(`2px`),E(t[1].style.getPropertyValue(`--d1-arrow-sys-borderRadius`)).toBe(`20px`)})}},F={name:`Тест: форматы elementTarget и граничные случаи`,render:()=>({components:{D1Arrow:_},setup(){return{horizontalTargetElement:r()}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">CSS selector</div>
            <div style="display: flex; flex-direction: column; align-items: center; gap: 20px;">
              <div id="id-arrow-test-selector" style="padding: 6px 10px; border-radius: 6px; background-color: #e9d5ff;">
                Selector
              </div>
              <div style="position: relative; width: 120px; height: 48px; border-radius: 8px; background-color: #dbeafe; border: 2px solid #93c5fd; display: flex; align-items: center; justify-content: center;">
                Box
                <D1Arrow position="auto" element-target="#id-arrow-test-selector"/>
              </div>
            </div>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">HTMLElement ref</div>
            <div style="display: flex; flex-direction: row; align-items: center; gap: 20px;">
              <div ref="horizontalTargetElement" style="padding: 6px 10px; border-radius: 6px; background-color: #e9d5ff;">
                Left Ref
              </div>
              <div style="position: relative; width: 96px; height: 48px; border-radius: 8px; background-color: #dbeafe; border: 2px solid #93c5fd; display: flex; align-items: center; justify-content: center;">
                Box
                <D1Arrow position="auto" :element-target="horizontalTargetElement"/>
              </div>
            </div>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Missing selector</div>
            <div style="position: relative; width: 120px; height: 48px; border-radius: 8px; background-color: #dbeafe; display: flex; align-items: center; justify-content: center;">
              None
              <D1Arrow position="auto" element-target="#id-arrow-does-not-exist"/>
            </div>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">No elementTarget</div>
            <div style="position: relative; width: 120px; height: 48px; border-radius: 8px; background-color: #dbeafe; display: flex; align-items: center; justify-content: center;">
              Empty
              <D1Arrow position="auto"/>
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{await k(()=>{let t=e.querySelectorAll(`.d1-arrow`);E(t.length).toBe(4),t[0].getBoundingClientRect().width>0&&(E(t[0]).toHaveClass(`d1-arrow--direction--top`),E(t[1]).toHaveClass(`d1-arrow--direction--left`)),E(t[0].style.getPropertyValue(`--d1-arrow-sys-shift`)).not.toBe(``),E(t[1].style.getPropertyValue(`--d1-arrow-sys-shift`)).not.toBe(``),E(t[2]).toHaveClass(`d1-arrow--direction--hide`),E(t[2].style.getPropertyValue(`--d1-arrow-sys-shift`)).toBe(``),E(t[3]).toHaveClass(`d1-arrow--direction--hide`),E(t[3].style.getPropertyValue(`--d1-arrow-sys-shift`)).toBe(``)})}},I={name:`Тест: динамическая смена position и метод update()`,render:()=>({components:{D1Arrow:_},setup(){let e=r(`top`),t=r(),i=r(0);return{currentPosition:e,arrowDynamicComponent:t,manualUpdateCount:i,setPosition:async r=>{e.value=r,await n(),t.value?.update(),i.value+=1}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="setPosition('top')">top</button>
            <button class="wiki-storybook-button" type="button" @click="setPosition('bottom')">bottom</button>
            <button class="wiki-storybook-button" type="button" @click="setPosition('left')">left</button>
            <button class="wiki-storybook-button" type="button" @click="setPosition('right')">right</button>
            <button class="wiki-storybook-button" type="button" @click="setPosition('auto')">auto</button>
          </div>
          <div class="wiki-storybook-card">Updates: {{ manualUpdateCount }} | Mode: {{ currentPosition }}</div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--center" style="min-height: 180px;">
            <div style="display: flex; flex-direction: column; align-items: center; gap: 24px;">
              <div id="id-arrow-test-dynamic" style="padding: 6px 12px; border-radius: 6px; background-color: #e9d5ff;">
                Dynamic Target
              </div>
              <div style="position: relative; width: 160px; height: 64px; border-radius: 12px; background-color: #dbeafe; border: 2px solid #93c5fd; display: flex; align-items: center; justify-content: center;">
                Mode: {{ currentPosition }}
                <D1Arrow
                  ref="arrowDynamicComponent"
                  :position="currentPosition"
                  element-target="#id-arrow-test-dynamic"
                />
              </div>
            </div>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=D(e);await k(()=>{let t=e.querySelector(`.d1-arrow`);E(t).toHaveClass(`d1-arrow--position--top`),E(t).toHaveClass(`d1-arrow--direction--top`)});for(let r of[`bottom`,`left`,`right`,`auto`])await t(`Switch position to `+r,async()=>{await O.click(n.getByRole(`button`,{name:r})),await k(()=>{let t=e.querySelector(`.d1-arrow`);E(t).toHaveClass(`d1-arrow--position--`+r)})})}},L=[`Arrow`,`ArrowBasic`,`ArrowPositions`,`ArrowParentInheritance`,`ArrowTestElementTargetFormats`,`ArrowTestDynamicPositionSwitching`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Arrow },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--center">
        <div>
          <div
            style="
              width: 256px;
              margin-bottom: 32px;
              margin-left: 32px;
            "
          >
            <div
              id="id-arrow-target"
              style="
                padding: 8px;
                width: min-content;
                border-radius: 8px;
                background-color: #e9d5ff;
              "
            >
              Target
            </div>
          </div>
          <div
            style="
              position: relative;
              width: 256px;
              height: 128px;
              border-radius: 16px;
              background-color: #dbeafe;
              border: 2px solid #93c5fd;
              box-shadow: 0 0 8px rgba(30, 58, 138, 0.24);
            "
          >
            <D1Arrow v-bind="args"/>
          </div>
        </div>
      </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const arrow = canvasElement.querySelector('.d1-arrow')
      expect(arrow).toBeInTheDocument()
      expect(arrow).toHaveAttribute('aria-hidden', 'true')
      expect(arrow?.querySelector('.d1-arrow__arrowArea')).toBeInTheDocument()
    })
  }
  // :story-main [!] System label / Системная метка
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Интерактивное автопозиционирование и update()',
  render: () => ({
    components: { D1Arrow },
    setup() {
      const arenaElement = ref<HTMLElement>()
      const targetElement = ref<HTMLElement>()
      const arrowComponent = ref<{ update: () => void }>()

      const positionX = ref('16px')
      const positionY = ref('8px')
      const updateCount = ref(0)

      const onArenaClick = (event: PointerEvent) => {
        if (arenaElement.value) {
          const arenaRect = arenaElement.value.getBoundingClientRect()
          let offsetX = 0
          let offsetY = 0

          if (targetElement.value) {
            const targetRect = targetElement.value.getBoundingClientRect()
            offsetX = targetRect.width / 2
            offsetY = targetRect.height / 2
          }

          positionX.value = Math.round(event.clientX - arenaRect.left - offsetX) + 'px'
          positionY.value = Math.round(event.clientY - arenaRect.top - offsetY) + 'px'

          requestAnimationFrame(() => {
            arrowComponent.value?.update()
            updateCount.value += 1
          })
        }
      }

      const onForceUpdate = () => {
        arrowComponent.value?.update()
        updateCount.value += 1
      }

      return {
        arenaElement,
        targetElement,
        arrowComponent,
        positionX,
        positionY,
        updateCount,
        onArenaClick,
        onForceUpdate
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button
              class="wiki-storybook-button"
              type="button"
              @click="onForceUpdate"
            >
              Call update() ({{ updateCount }})
            </button>
          </div>
          <div
            ref="arenaElement"
            class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--center"
            style="position: relative; cursor: crosshair; min-height: 240px;"
            @click="onArenaClick"
          >
            <div
              ref="targetElement"
              id="id-arrow-target-interactive"
              style="
                position: absolute;
                padding: 8px 12px;
                width: min-content;
                border-radius: 8px;
                background-color: #e9d5ff;
                text-wrap: nowrap;
                pointer-events: none;
              "
              :style="{ left: positionX, top: positionY }"
            >
              Target Element
            </div>
            <div
              style="
                position: relative;
                width: 240px;
                height: 96px;
                border-radius: 16px;
                background-color: #dbeafe;
                border: 2px solid #93c5fd;
                box-shadow: 0 0 8px rgba(30, 58, 138, 0.24);
                display: flex;
                align-items: center;
                justify-content: center;
              "
            >
              Click arena to move target
              <D1Arrow
                ref="arrowComponent"
                position="auto"
                element-target="#id-arrow-target-interactive"
              />
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await waitFor(() => {
      const arrow = canvasElement.querySelector<HTMLElement>('.d1-arrow')
      expect(arrow).toBeInTheDocument()
      expect(arrow).toHaveClass('d1-arrow--position--auto')
      expect(arrow?.style.getPropertyValue('--d1-arrow-sys-shift')).not.toBe('')
    })

    await step('Trigger manual update() button', async () => {
      const updateButton = canvas.getByRole('button', { name: /Call update/i })
      await userEvent.click(updateButton)
      await expect(updateButton).toHaveTextContent('Call update() (1)')
    })
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Статические позиции',
  render: () => ({
    components: { D1Arrow },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">top</div>
            <div style="position: relative; width: 112px; height: 56px; border-radius: 10px; background-color: #dbeafe; display: flex; align-items: center; justify-content: center;">
              Top
              <D1Arrow position="top"/>
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">bottom</div>
            <div style="position: relative; width: 112px; height: 56px; border-radius: 10px; background-color: #dbeafe; display: flex; align-items: center; justify-content: center;">
              Bottom
              <D1Arrow position="bottom"/>
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">left</div>
            <div style="position: relative; width: 112px; height: 56px; border-radius: 10px; background-color: #dbeafe; display: flex; align-items: center; justify-content: center;">
              Left
              <D1Arrow position="left"/>
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">right</div>
            <div style="position: relative; width: 112px; height: 56px; border-radius: 10px; background-color: #dbeafe; display: flex; align-items: center; justify-content: center;">
              Right
              <D1Arrow position="right"/>
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const arrows = canvasElement.querySelectorAll('.d1-arrow')
      expect(arrows.length).toBe(4)

      expect(arrows[0]).toHaveClass('d1-arrow--position--top')
      expect(arrows[0]).toHaveClass('d1-arrow--direction--top')

      expect(arrows[1]).toHaveClass('d1-arrow--position--bottom')
      expect(arrows[1]).toHaveClass('d1-arrow--direction--bottom')

      expect(arrows[2]).toHaveClass('d1-arrow--position--left')
      expect(arrows[2]).toHaveClass('d1-arrow--direction--left')

      expect(arrows[3]).toHaveClass('d1-arrow--position--right')
      expect(arrows[3]).toHaveClass('d1-arrow--direction--right')
    })
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Наследование фона и рамки родителя',
  render: () => ({
    components: { D1Arrow },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Solid surface</div>
            <div style="position: relative; width: 140px; height: 64px; border-radius: 12px; background-color: #ede9fe; display: flex; align-items: center; justify-content: center;">
              Solid
              <D1Arrow position="top"/>
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Bordered + Rounded</div>
            <div style="position: relative; width: 140px; height: 64px; border-radius: 20px; background-color: #ffffff; border: 2px solid #2563eb; display: flex; align-items: center; justify-content: center;">
              Bordered
              <D1Arrow position="bottom"/>
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const arrows = canvasElement.querySelectorAll<HTMLElement>('.d1-arrow')
      expect(arrows.length).toBe(2)

      const solidParent = arrows[0].parentElement
      expect(solidParent).toHaveClass('d1-arrow__parent')
      expect(solidParent).not.toHaveAttribute('data-arrow', 'border')
      expect(arrows[0].querySelector('.d1-arrow__border')).toBeNull()

      const borderedParent = arrows[1].parentElement
      expect(borderedParent).toHaveClass('d1-arrow__parent')
      expect(borderedParent).toHaveAttribute('data-arrow', 'border')
      expect(arrows[1].querySelector('.d1-arrow__border')).toBeInTheDocument()
      expect(arrows[1].style.getPropertyValue('--d1-arrow-sys-borderWidth')).toBe('2px')
      expect(arrows[1].style.getPropertyValue('--d1-arrow-sys-borderRadius')).toBe('20px')
    })
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Тест: форматы elementTarget и граничные случаи',
  render: () => ({
    components: { D1Arrow },
    setup() {
      const horizontalTargetElement = ref<HTMLElement>()
      return { horizontalTargetElement }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">CSS selector</div>
            <div style="display: flex; flex-direction: column; align-items: center; gap: 20px;">
              <div id="id-arrow-test-selector" style="padding: 6px 10px; border-radius: 6px; background-color: #e9d5ff;">
                Selector
              </div>
              <div style="position: relative; width: 120px; height: 48px; border-radius: 8px; background-color: #dbeafe; border: 2px solid #93c5fd; display: flex; align-items: center; justify-content: center;">
                Box
                <D1Arrow position="auto" element-target="#id-arrow-test-selector"/>
              </div>
            </div>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">HTMLElement ref</div>
            <div style="display: flex; flex-direction: row; align-items: center; gap: 20px;">
              <div ref="horizontalTargetElement" style="padding: 6px 10px; border-radius: 6px; background-color: #e9d5ff;">
                Left Ref
              </div>
              <div style="position: relative; width: 96px; height: 48px; border-radius: 8px; background-color: #dbeafe; border: 2px solid #93c5fd; display: flex; align-items: center; justify-content: center;">
                Box
                <D1Arrow position="auto" :element-target="horizontalTargetElement"/>
              </div>
            </div>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">Missing selector</div>
            <div style="position: relative; width: 120px; height: 48px; border-radius: 8px; background-color: #dbeafe; display: flex; align-items: center; justify-content: center;">
              None
              <D1Arrow position="auto" element-target="#id-arrow-does-not-exist"/>
            </div>
          </div>

          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--center">
            <div class="wiki-storybook-item__label">No elementTarget</div>
            <div style="position: relative; width: 120px; height: 48px; border-radius: 8px; background-color: #dbeafe; display: flex; align-items: center; justify-content: center;">
              Empty
              <D1Arrow position="auto"/>
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => {
      const arrows = canvasElement.querySelectorAll('.d1-arrow')
      expect(arrows.length).toBe(4)

      const firstArrowRect = arrows[0].getBoundingClientRect()
      if (firstArrowRect.width > 0) {
        expect(arrows[0]).toHaveClass('d1-arrow--direction--top')
        expect(arrows[1]).toHaveClass('d1-arrow--direction--left')
      }

      expect((arrows[0] as HTMLElement).style.getPropertyValue('--d1-arrow-sys-shift')).not.toBe('')
      expect((arrows[1] as HTMLElement).style.getPropertyValue('--d1-arrow-sys-shift')).not.toBe('')

      expect(arrows[2]).toHaveClass('d1-arrow--direction--hide')
      expect((arrows[2] as HTMLElement).style.getPropertyValue('--d1-arrow-sys-shift')).toBe('')

      expect(arrows[3]).toHaveClass('d1-arrow--direction--hide')
      expect((arrows[3] as HTMLElement).style.getPropertyValue('--d1-arrow-sys-shift')).toBe('')
    })
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Тест: динамическая смена position и метод update()',
  render: () => ({
    components: { D1Arrow },
    setup() {
      const currentPosition = ref<'auto' | 'top' | 'bottom' | 'left' | 'right'>('top')
      const arrowDynamicComponent = ref<{ update: () => void }>()
      const manualUpdateCount = ref(0)

      const setPosition = async (nextPosition: 'auto' | 'top' | 'bottom' | 'left' | 'right') => {
        currentPosition.value = nextPosition
        await nextTick()
        arrowDynamicComponent.value?.update()
        manualUpdateCount.value += 1
      }

      return {
        currentPosition,
        arrowDynamicComponent,
        manualUpdateCount,
        setPosition
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" type="button" @click="setPosition('top')">top</button>
            <button class="wiki-storybook-button" type="button" @click="setPosition('bottom')">bottom</button>
            <button class="wiki-storybook-button" type="button" @click="setPosition('left')">left</button>
            <button class="wiki-storybook-button" type="button" @click="setPosition('right')">right</button>
            <button class="wiki-storybook-button" type="button" @click="setPosition('auto')">auto</button>
          </div>
          <div class="wiki-storybook-card">Updates: {{ manualUpdateCount }} | Mode: {{ currentPosition }}</div>
          <div class="wiki-storybook-item wiki-storybook-item--rectangle wiki-storybook-item--center" style="min-height: 180px;">
            <div style="display: flex; flex-direction: column; align-items: center; gap: 24px;">
              <div id="id-arrow-test-dynamic" style="padding: 6px 12px; border-radius: 6px; background-color: #e9d5ff;">
                Dynamic Target
              </div>
              <div style="position: relative; width: 160px; height: 64px; border-radius: 12px; background-color: #dbeafe; border: 2px solid #93c5fd; display: flex; align-items: center; justify-content: center;">
                Mode: {{ currentPosition }}
                <D1Arrow
                  ref="arrowDynamicComponent"
                  :position="currentPosition"
                  element-target="#id-arrow-test-dynamic"
                />
              </div>
            </div>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    await waitFor(() => {
      const arrow = canvasElement.querySelector('.d1-arrow')
      expect(arrow).toHaveClass('d1-arrow--position--top')
      expect(arrow).toHaveClass('d1-arrow--direction--top')
    })

    for (const mode of ['bottom', 'left', 'right', 'auto'] as const) {
      await step('Switch position to ' + mode, async () => {
        await userEvent.click(canvas.getByRole('button', { name: mode }))
        await waitFor(() => {
          const arrow = canvasElement.querySelector('.d1-arrow')
          expect(arrow).toHaveClass('d1-arrow--position--' + mode)
        })
      })
    }
  }
}`,...I.parameters?.docs?.source}}}})))()}export{T as a,w as c,N as i,M as n,R as o,P as r,C as s,j as t};