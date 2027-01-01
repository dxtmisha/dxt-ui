import{n,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as g,pr as m,vi as a,yi as c}from"./iframe-iCmjGDZ9.js";import{t as l}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as u,o,s,t as p}from"./wiki-DYkaeY2K.js";import{i,n as h,r,t as _}from"./D1Arrow-Dqs7bTQF.js";var v,y,b,x;function S(){return(S=n((()=>{p(),i(),v=[{name:`elementTarget`,type:`string | HTMLElement`},{name:`position`,type:`string`,option:[`auto`,`top`,`bottom`,`left`,`right`]},{name:`size`,type:`string`,option:[`sm`,`md`,`lg`]}],y=[],b=[],x={component:`Arrow`,props:v,slots:y,events:b,defaults:r,wikiDesign:u}})))()}var C;function w(){return(w=n((()=>{f(),o(),S(),C=new d(x.component,x.props,x.defaults,x.wikiDesign,s,l)})))()}var T=t({Arrow:()=>j,ArrowPositions:()=>M,ArrowTestDynamicPositionSwitching:()=>P,ArrowTestElementTargetFormats:()=>N,__namedExportsOrder:()=>F,default:()=>A}),E,D,O,k,A,j,M,N,P,F;function I(){return(I=n((()=>{a(),h(),w(),g(),c(),{expect:E,within:D,userEvent:O,waitFor:k}=__STORYBOOK_MODULE_TEST__,A={title:`Ui/Arrow`,component:_,parameters:{design:`d1`,docs:{description:{component:C.getDescription()}}},argTypes:C.getWiki(),args:C.getValues()},j={render:n=>({components:{D1Arrow:_},setup:()=>({args:n}),template:`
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
    `}),play:async({canvasElement:n})=>{await k(()=>{let t=n.querySelector(`.d1-arrow`);E(t).toBeInTheDocument(),E(t).toHaveAttribute(`aria-hidden`,`true`),E(t?.querySelector(`.d1-arrow__arrowArea`)).toBeInTheDocument()})}},M={name:`Статические позиции`,render:()=>({components:{D1Arrow:_},template:`
        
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
      
    `}),play:async({canvasElement:n})=>{await k(()=>{let t=n.querySelectorAll(`.d1-arrow`);E(t.length).toBe(4),E(t[0]).toHaveClass(`d1-arrow--position--top`),E(t[0]).toHaveClass(`d1-arrow--direction--top`),E(t[1]).toHaveClass(`d1-arrow--position--bottom`),E(t[1]).toHaveClass(`d1-arrow--direction--bottom`),E(t[2]).toHaveClass(`d1-arrow--position--left`),E(t[2]).toHaveClass(`d1-arrow--direction--left`),E(t[3]).toHaveClass(`d1-arrow--position--right`),E(t[3]).toHaveClass(`d1-arrow--direction--right`)})}},N={name:`Тест: форматы elementTarget и граничные случаи`,render:()=>({components:{D1Arrow:_},setup(){return{horizontalTargetElement:e()}},template:`
        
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
      
    `}),play:async({canvasElement:n})=>{await k(()=>{let t=n.querySelectorAll(`.d1-arrow`);E(t.length).toBe(4),t[0].getBoundingClientRect().width>0&&(E(t[0]).toHaveClass(`d1-arrow--direction--top`),E(t[1]).toHaveClass(`d1-arrow--direction--left`)),E(t[0].style.getPropertyValue(`--d1-arrow-sys-shift`)).not.toBe(``),E(t[1].style.getPropertyValue(`--d1-arrow-sys-shift`)).not.toBe(``),E(t[2]).toHaveClass(`d1-arrow--direction--hide`),E(t[2].style.getPropertyValue(`--d1-arrow-sys-shift`)).toBe(``),E(t[3]).toHaveClass(`d1-arrow--direction--hide`),E(t[3].style.getPropertyValue(`--d1-arrow-sys-shift`)).toBe(``)})}},P={name:`Тест: динамическая смена position и метод update()`,render:()=>({components:{D1Arrow:_},setup(){let n=e(`top`),t=e(),g=e(0);return{currentPosition:n,arrowDynamicComponent:t,manualUpdateCount:g,setPosition:async e=>{n.value=e,await m(),t.value?.update(),g.value+=1}}},template:`
        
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
      
    `}),play:async({canvasElement:n,step:t})=>{let e=D(n);await k(()=>{let t=n.querySelector(`.d1-arrow`);E(t).toHaveClass(`d1-arrow--position--top`),E(t).toHaveClass(`d1-arrow--direction--top`)});for(let g of[`bottom`,`left`,`right`,`auto`])await t(`Switch position to `+g,async()=>{await O.click(e.getByRole(`button`,{name:g})),await k(()=>{let t=n.querySelector(`.d1-arrow`);E(t).toHaveClass(`d1-arrow--position--`+g)})})}},F=[`Arrow`,`ArrowPositions`,`ArrowTestElementTargetFormats`,`ArrowTestDynamicPositionSwitching`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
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
}`,...P.parameters?.docs?.source}}}})))()}export{C as a,I as i,M as n,w as o,T as r,j as t};