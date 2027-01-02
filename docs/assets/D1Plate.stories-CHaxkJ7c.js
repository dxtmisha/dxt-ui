import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as g,Vn as h,Yn as i,bi as p,dr as v,rr as s,yi as c}from"./iframe-DcaNqZNv.js";import{n}from"./wikiDescriptions-DKCsB7NY-Cy32ceHj.js";import{n as u,r as m,t}from"./plate-DHdwc7Zu.js";import{a,d,f,l,n as _,o,t as y}from"./wiki-_4Is9OVk.js";var b;function x(){return(x=e((()=>{u(),b={...m}})))()}var S;function C(){return(C=e((()=>{h(),u(),x(),S=s({name:`D1Plate`,inheritAttrs:!1,__name:`D1Plate`,props:v({tag:{},inverse:{type:Boolean}},b),setup(e,{expose:r,emit:g}){let h=e,p=i(()=>({main:{"d1-plate":!0,"d1-plate--inverse":h.inverse}})),v=i(()=>({})),s=new t(`d1.plate`,h,{emits:g,classes:p,styles:v}),c=s.render();return r(s.expose()),c}})})))()}var w;function T(){return(T=e((()=>{C(),w=S})))()}var E,D,O,k;function A(){return(A=e((()=>{y(),x(),E=[{name:`inverse`,type:`boolean`},{name:`tag`,type:`string`}],D=[{name:`default`,description:`Content placed on the plate / Содержимое, размещаемое на подложке`,properties:[{name:`props`,type:`((props?: Record<string, unknown> | undefined) => any) | undefined`}]}],O=[],k={component:`Plate`,props:E,slots:D,events:O,defaults:b,wikiDesign:_}})))()}var j;function M(){return(M=e((()=>{f(),o(),A(),j=new d(k.component,k.props,k.defaults,k.wikiDesign,l,n)})))()}var N=r({Plate:()=>R,PlateInverse:()=>B,PlateOverImage:()=>z,PlateTag:()=>V,PlateTestContent:()=>U,PlateTestTagAndAttributes:()=>H,__namedExportsOrder:()=>W,default:()=>L}),P,F,I,L,R,z,B,V,H,U,W;function G(){return(G=e((()=>{c(),T(),M(),h(),o(),p(),{expect:P,within:F,userEvent:I}=__STORYBOOK_MODULE_TEST__,L={title:`Ui/Plate`,component:w,parameters:{design:`d1`,docs:{description:{component:j.getDescription()}}},argTypes:j.getWiki(),args:j.getValues()},R={render:e=>({components:{D1Plate:w},setup:()=>({args:e}),template:`
      <D1Plate v-bind="args">
      <span>Plate content</span>
    </D1Plate>
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`.d1-plate`);await P(r).toBeInTheDocument(),await P(r?.tagName).toBe(`DIV`),await P(r).toHaveTextContent(`Plate content`)}},z={name:`Содержимое поверх изображения`,render:()=>({components:{D1Plate:w},setup(){return{image1:a}},template:`
        
        <div
          :style="{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '16px',
            boxSizing: 'border-box',
            minHeight: '320px',
            padding: '16px',
            background: 'url(' + image1 + ') center / cover'
          }"
        >
          <D1Plate data-testid="plate-caption">
            <span>Caption over the picture</span>
          </D1Plate>
          <D1Plate
            tag="footer"
            style="align-self: stretch; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px;"
            data-testid="plate-bar"
          >
            <strong>Page title</strong>
            <span>© 2007 Company</span>
          </D1Plate>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelectorAll(`.d1-plate`);await P(r.length).toBe(2);let g=e.querySelector(`[data-testid="plate-bar"]`);await P(g?.tagName).toBe(`FOOTER`),await P(g?.children.length).toBe(2),await P(g?.style.display).toBe(`flex`)}},B={name:`Инверсия`,render:()=>({components:{D1Plate:w},setup(){return{image1:a}},template:`
        
        <div
          :style="{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            gap: '16px',
            boxSizing: 'border-box',
            minHeight: '240px',
            padding: '16px',
            background: 'url(' + image1 + ') center / cover'
          }"
        >
          <D1Plate>
            <span>Default</span>
          </D1Plate>
          <D1Plate inverse>
            <span>Inverse</span>
          </D1Plate>
        </div>
      
    `})},V={name:`Корневой тег`,render:()=>({components:{D1Plate:w},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1Plate tag="header">
            <span>header</span>
          </D1Plate>
          <D1Plate tag="footer">
            <span>footer</span>
          </D1Plate>
          <D1Plate>
            <span>div</span>
          </D1Plate>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelectorAll(`.d1-plate`);await P(Array.from(r,e=>e.tagName)).toEqual([`HEADER`,`FOOTER`,`DIV`])}},H={name:`Тест: Запасные значения тега и слияние атрибутов`,render:()=>({components:{D1Plate:w},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">section + attrs</div>
            <D1Plate
              tag="section"
              aria-label="Toolbar"
              class="custom-plate-class"
              style="min-height: 24px;"
              data-testid="plate-section"
            >
              <span>Section content</span>
            </D1Plate>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">empty tag</div>
            <D1Plate tag="" data-testid="plate-empty-tag">
              <span>Empty tag fallback</span>
            </D1Plate>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">blank tag</div>
            <D1Plate tag="   " data-testid="plate-blank-tag">
              <span>Blank tag fallback</span>
            </D1Plate>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">tag with spaces</div>
            <D1Plate tag=" footer " data-testid="plate-trimmed-tag">
              <span>Trimmed footer</span>
            </D1Plate>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`[data-testid="plate-section"]`);await P(r?.tagName).toBe(`SECTION`),await P(r).toHaveAttribute(`aria-label`,`Toolbar`),await P(r).toHaveClass(`d1-plate`),await P(r).toHaveClass(`custom-plate-class`),await P(r?.style.minHeight).toBe(`24px`),await P(e.querySelector(`[data-testid="plate-empty-tag"]`)?.tagName).toBe(`DIV`),await P(e.querySelector(`[data-testid="plate-blank-tag"]`)?.tagName).toBe(`DIV`),await P(e.querySelector(`[data-testid="plate-trimmed-tag"]`)?.tagName).toBe(`FOOTER`)}},U={name:`Тест: Пустое, длинное, многоязычное и интерактивное содержимое`,render:()=>({components:{D1Plate:w},setup(){return{count:g(0)}},template:`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1Plate data-testid="plate-empty"/>
          <D1Plate data-testid="plate-long">
            SuperLongUnbrokenPlateContentWithoutSpaces1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ
          </D1Plate>
          <D1Plate data-testid="plate-multilingual">
            Học tiếng Việt — Привет мир — 🚀
          </D1Plate>
          <D1Plate data-testid="plate-interactive">
            <button type="button" class="wiki-storybook-button" @click="count++">Click me</button>
            <a href="#plate">Link</a>
            <span data-testid="plate-count">{{ count }}</span>
          </D1Plate>
        </div>
      
    `}),play:async({canvasElement:e,step:r})=>{let g=F(e),h=e.querySelector(`[data-testid="plate-empty"]`);await P(h?.textContent?.trim()).toBe(``);let i=e.querySelector(`[data-testid="plate-long"]`);await P(i?.scrollWidth).toBeLessThanOrEqual(i?.clientWidth??0);let p=e.querySelector(`[data-testid="plate-interactive"]`);await P(p?.children.length).toBe(3),await r(`Content stays interactive`,async()=>{await I.click(g.getByRole(`button`,{name:`Click me`})),await P(g.getByTestId(`plate-count`)).toHaveTextContent(`1`)})}},W=[`Plate`,`PlateOverImage`,`PlateInverse`,`PlateTag`,`PlateTestTagAndAttributes`,`PlateTestContent`],R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Plate },
    setup: () => ({ args }),
    template: \`
      <D1Plate v-bind="args">
      <span>Plate content</span>
    </D1Plate>
    \`
  }),
  play: async ({ canvasElement }) => {
    const plate = canvasElement.querySelector<HTMLElement>('.d1-plate')
    await expect(plate).toBeInTheDocument()
    await expect(plate?.tagName).toBe('DIV')
    await expect(plate).toHaveTextContent('Plate content')
  }
  // :story-main [!] System label / Системная метка
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  name: 'Содержимое поверх изображения',
  render: () => ({
    components: { D1Plate },
    setup() {
      return { image1 }
    },
    template: \`
        
        <div
          :style="{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '16px',
            boxSizing: 'border-box',
            minHeight: '320px',
            padding: '16px',
            background: 'url(' + image1 + ') center / cover'
          }"
        >
          <D1Plate data-testid="plate-caption">
            <span>Caption over the picture</span>
          </D1Plate>
          <D1Plate
            tag="footer"
            style="align-self: stretch; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px;"
            data-testid="plate-bar"
          >
            <strong>Page title</strong>
            <span>© 2007 Company</span>
          </D1Plate>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const plates = canvasElement.querySelectorAll('.d1-plate')
    await expect(plates.length).toBe(2)

    const bar = canvasElement.querySelector<HTMLElement>('[data-testid="plate-bar"]')
    await expect(bar?.tagName).toBe('FOOTER')
    await expect(bar?.children.length).toBe(2)
    await expect(bar?.style.display).toBe('flex')
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  name: 'Инверсия',
  render: () => ({
    components: { D1Plate },
    setup() {
      return { image1 }
    },
    template: \`
        
        <div
          :style="{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            gap: '16px',
            boxSizing: 'border-box',
            minHeight: '240px',
            padding: '16px',
            background: 'url(' + image1 + ') center / cover'
          }"
        >
          <D1Plate>
            <span>Default</span>
          </D1Plate>
          <D1Plate inverse>
            <span>Inverse</span>
          </D1Plate>
        </div>
      
    \`
  })
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  name: 'Корневой тег',
  render: () => ({
    components: { D1Plate },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1Plate tag="header">
            <span>header</span>
          </D1Plate>
          <D1Plate tag="footer">
            <span>footer</span>
          </D1Plate>
          <D1Plate>
            <span>div</span>
          </D1Plate>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const plates = canvasElement.querySelectorAll('.d1-plate')
    await expect(Array.from(plates, plate => plate.tagName)).toEqual(['HEADER', 'FOOTER', 'DIV'])
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Запасные значения тега и слияние атрибутов',
  render: () => ({
    components: { D1Plate },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">section + attrs</div>
            <D1Plate
              tag="section"
              aria-label="Toolbar"
              class="custom-plate-class"
              style="min-height: 24px;"
              data-testid="plate-section"
            >
              <span>Section content</span>
            </D1Plate>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">empty tag</div>
            <D1Plate tag="" data-testid="plate-empty-tag">
              <span>Empty tag fallback</span>
            </D1Plate>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">blank tag</div>
            <D1Plate tag="   " data-testid="plate-blank-tag">
              <span>Blank tag fallback</span>
            </D1Plate>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">tag with spaces</div>
            <D1Plate tag=" footer " data-testid="plate-trimmed-tag">
              <span>Trimmed footer</span>
            </D1Plate>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const section = canvasElement.querySelector<HTMLElement>('[data-testid="plate-section"]')
    await expect(section?.tagName).toBe('SECTION')
    await expect(section).toHaveAttribute('aria-label', 'Toolbar')
    await expect(section).toHaveClass('d1-plate')
    await expect(section).toHaveClass('custom-plate-class')
    await expect(section?.style.minHeight).toBe('24px')

    await expect(canvasElement.querySelector('[data-testid="plate-empty-tag"]')?.tagName).toBe('DIV')
    await expect(canvasElement.querySelector('[data-testid="plate-blank-tag"]')?.tagName).toBe('DIV')
    await expect(canvasElement.querySelector('[data-testid="plate-trimmed-tag"]')?.tagName).toBe('FOOTER')
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Пустое, длинное, многоязычное и интерактивное содержимое',
  render: () => ({
    components: { D1Plate },
    setup() {
      const count = ref(0)

      return { count }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1Plate data-testid="plate-empty"/>
          <D1Plate data-testid="plate-long">
            SuperLongUnbrokenPlateContentWithoutSpaces1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ
          </D1Plate>
          <D1Plate data-testid="plate-multilingual">
            Học tiếng Việt — Привет мир — 🚀
          </D1Plate>
          <D1Plate data-testid="plate-interactive">
            <button type="button" class="wiki-storybook-button" @click="count++">Click me</button>
            <a href="#plate">Link</a>
            <span data-testid="plate-count">{{ count }}</span>
          </D1Plate>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)

    const empty = canvasElement.querySelector<HTMLElement>('[data-testid="plate-empty"]')
    await expect(empty?.textContent?.trim()).toBe('')

    const long = canvasElement.querySelector<HTMLElement>('[data-testid="plate-long"]')
    await expect(long?.scrollWidth).toBeLessThanOrEqual(long?.clientWidth ?? 0)

    const interactive = canvasElement.querySelector<HTMLElement>('[data-testid="plate-interactive"]')
    await expect(interactive?.children.length).toBe(3)

    await step('Content stays interactive', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Click me' }))
      await expect(canvas.getByTestId('plate-count')).toHaveTextContent('1')
    })
  }
}`,...U.parameters?.docs?.source}}}})))()}export{V as a,M as c,z as i,R as n,G as o,B as r,j as s,N as t};