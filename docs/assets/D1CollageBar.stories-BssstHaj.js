import{n,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as e,Vn as c,vi as p,yi as a}from"./iframe-BzIxgMt0.js";import{n as u}from"./wikiDescriptions-CzUz71b0-C9HtJroQ.js";import{d,f,n as l,o,s,t}from"./wiki-B-HQl-Q9.js";import{i,n as m,r as h,t as g}from"./D1CollageBar-CEAozliT.js";var _,v,y,b;function x(){return(x=n((()=>{t(),i(),_=[{name:`button`,type:`string | number | ConstrBind<ButtonProps>`},{name:`buttonAttrs`,type:`ConstrBind<ButtonProps>`},{name:`description`,type:`string | number`},{name:`descriptionId`,type:`string`},{name:`detail`,type:`Record<string, any>`},{name:`href`,type:`string`},{name:`icon`,type:`IconValue<IconProps>`},{name:`index`,type:`string | number`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`position`,type:`string`,option:[`top`,`bottom`,`static`]},{name:`selected`,type:`boolean`},{name:`tag`,type:`string`},{name:`target`,type:`string`,option:[`_blank`,`_self`,`_parent`,`_top`]},{name:`textAlign`,type:`string`,option:[`left`,`center`,`right`]},{name:`to`,type:`string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric`},{name:`value`,type:`EventClickValue['value']`}],v=[{name:`body`,description:`Slot for the body / Слот для основного содержимого`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`default`,description:`Default slot content/ Содержимое слота по умолчанию`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`description`,description:`Description slot/ Слот описания`,properties:[{name:`props`,type:`(any) | undefined`}]},{name:`trailing`,description:`Slot for the trailing element / Слот для замыкающего элемента`,properties:[{name:`props`,type:`(any) | undefined`}]}],y=[{name:`click`,description:`Full click event with MouseEvent/ Полное событие клика с MouseEvent`,properties:[{name:`event`,type:`MouseEvent`},{name:`value`,type:`EventClickValue`}]},{name:`clickLite`,description:`Lightweight click event/ Упрощённое событие клика`,properties:[{name:`value`,type:`EventClickValue`}]},{name:`clickTo`,description:`Navigation by the to property was requested/ Запрошен переход по свойству to`,properties:[{name:`value`,type:`EventClickValue`}]}],b={component:`CollageBar`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=n((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,u)})))()}var w=r({CollageBar:()=>k,CollageBarPositions:()=>A,CollageBarSlots:()=>j,CollageBarTestStatesAndFormats:()=>M,__namedExportsOrder:()=>N,default:()=>O}),T,E,D,O,k,A,j,M,N;function P(){return(P=n((()=>{p(),m(),C(),c(),a(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/CollageBar`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:n=>({components:{D1CollageBar:g},setup:()=>({args:n}),template:`
      <D1CollageBar v-bind="args" />
    `}),play:async({canvasElement:n})=>{let r=n.querySelector(`.d1-collageBar`);await T(r).toBeInTheDocument()}},A={name:`Позиции`,render:()=>({components:{D1CollageBar:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1CollageBar
              position="static"
              label="Static Bar"
              description="Standard caption layout"
              button="Action"
              icon="visibility"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1CollageBar
              position="top"
              label="Top Overlay Bar"
              description="Anchored at the top"
              icon="more_vert"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1CollageBar
              position="bottom"
              label="Bottom Overlay Bar"
              description="Anchored at the bottom"
              button="View"
              icon="visibility"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-collageBar`);await T(r.length).toBe(3),await T(r[0]).toHaveClass(`d1-collageBar--position--static`),await T(r[1]).toHaveClass(`d1-collageBar--position--top`),await T(r[2]).toHaveClass(`d1-collageBar--position--bottom`)}},j={name:`Использование слотов`,render:()=>({components:{D1CollageBar:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1CollageBar>
              <template #default>Default slot</template>
              <template #description>Description slot</template>
              <template #trailing>Trailing slot</template>
            </D1CollageBar>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1CollageBar>
              <template #body>Body slot</template>
            </D1CollageBar>
          </div>
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=n.querySelectorAll(`.d1-collageBar`);await T(r.length).toBe(2),await T(r[0]).toHaveTextContent(`Default slot`),await T(r[0]).toHaveTextContent(`Description slot`),await T(r[0]).toHaveTextContent(`Trailing slot`),await T(r[1]).toHaveTextContent(`Body slot`)}},M={name:`Тест: Выбранное состояние, тег, href, числовой 0 и события`,render:()=>({components:{D1CollageBar:g},setup(){let n=e(``);return{lastClicked:n,onClickLite:r=>{n.value=String(r.value)}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <span data-testid="collage-bar-test-click">{{ lastClicked }}</span>
          <D1CollageBar
            selected
            tag="div"
            label="Selected Bar"
            description="With object button and click event"
            :button="{ label: 'Trigger' }"
            value="bar-42"
            @click-lite="onClickLite"
          />
          <D1CollageBar
            :label="0"
            :description="0"
            :button="0"
            href="#bar-zero"
          />
        </div>
      
    `}),play:async({canvasElement:n})=>{let r=E(n),e=n.querySelectorAll(`.d1-collageBar`);await T(e.length).toBe(2),await T(e[0].tagName).toBe(`DIV`),await T(e[0]).toHaveClass(`d1-collageBar--selected`),await T(e[1].querySelector(`.d1-collageBar__label`)).toHaveTextContent(`0`),await T(e[1].querySelector(`.d1-collageBar__description`)).toHaveTextContent(`0`),await T(e[1].querySelector(`a`)).toHaveAttribute(`href`,`#bar-zero`);let c=e[0].querySelector(`button`);c&&await D.click(c),await T(r.getByTestId(`collage-bar-test-click`)).toHaveTextContent(`bar-42`)}},N=[`CollageBar`,`CollageBarPositions`,`CollageBarSlots`,`CollageBarTestStatesAndFormats`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CollageBar },
    setup: () => ({ args }),
    template: \`
      <D1CollageBar v-bind="args" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-collageBar')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Позиции',
  render: () => ({
    components: { D1CollageBar },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1CollageBar
              position="static"
              label="Static Bar"
              description="Standard caption layout"
              button="Action"
              icon="visibility"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1CollageBar
              position="top"
              label="Top Overlay Bar"
              description="Anchored at the top"
              icon="more_vert"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1CollageBar
              position="bottom"
              label="Bottom Overlay Bar"
              description="Anchored at the bottom"
              button="View"
              icon="visibility"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-collageBar')
    await expect(items.length).toBe(3)
    await expect(items[0]).toHaveClass('d1-collageBar--position--static')
    await expect(items[1]).toHaveClass('d1-collageBar--position--top')
    await expect(items[2]).toHaveClass('d1-collageBar--position--bottom')
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Использование слотов',
  render: () => ({
    components: { D1CollageBar },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1CollageBar>
              <template #default>Default slot</template>
              <template #description>Description slot</template>
              <template #trailing>Trailing slot</template>
            </D1CollageBar>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <D1CollageBar>
              <template #body>Body slot</template>
            </D1CollageBar>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-collageBar')
    await expect(items.length).toBe(2)
    await expect(items[0]).toHaveTextContent('Default slot')
    await expect(items[0]).toHaveTextContent('Description slot')
    await expect(items[0]).toHaveTextContent('Trailing slot')
    await expect(items[1]).toHaveTextContent('Body slot')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Выбранное состояние, тег, href, числовой 0 и события',
  render: () => ({
    components: { D1CollageBar },
    setup() {
      const lastClicked = ref('')
      const onClickLite = (value: EventClickValue) => {
        lastClicked.value = String(value.value)
      }
      return { lastClicked, onClickLite }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <span data-testid="collage-bar-test-click">{{ lastClicked }}</span>
          <D1CollageBar
            selected
            tag="div"
            label="Selected Bar"
            description="With object button and click event"
            :button="{ label: 'Trigger' }"
            value="bar-42"
            @click-lite="onClickLite"
          />
          <D1CollageBar
            :label="0"
            :description="0"
            :button="0"
            href="#bar-zero"
          />
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const items = canvasElement.querySelectorAll('.d1-collageBar')
    await expect(items.length).toBe(2)
    await expect(items[0].tagName).toBe('DIV')
    await expect(items[0]).toHaveClass('d1-collageBar--selected')
    await expect(items[1].querySelector('.d1-collageBar__label')).toHaveTextContent('0')
    await expect(items[1].querySelector('.d1-collageBar__description')).toHaveTextContent('0')
    await expect(items[1].querySelector('a')).toHaveAttribute('href', '#bar-zero')
    const button = items[0].querySelector('button') as HTMLElement | null
    if (button) {
      await userEvent.click(button)
    }
    await expect(canvas.getByTestId('collage-bar-test-click')).toHaveTextContent('bar-42')
  }
}`,...M.parameters?.docs?.source}}}})))()}export{P as a,w as i,A as n,S as o,j as r,C as s,k as t};