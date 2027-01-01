import{n as e,r}from"./rolldown-runtime-Dxh6kD9_.js";import{Pr as n,Vn as u,vi as p,yi as a}from"./iframe-iCmjGDZ9.js";import{t}from"./wikiDescriptions-gY4ro_PM-BezRN1jh.js";import{d,f,n as l,o,s,t as c}from"./wiki-DYkaeY2K.js";import{i,n as m,r as h,t as g}from"./D1TextareaAutosize-DzGMXd0Y.js";var _,v,y,b;function x(){return(x=e((()=>{c(),i(),_=[{name:`autosize`,type:`boolean`},{name:`height`,type:`string`,option:[`xs`,`sm`,`md`,`lg`,`xl`,`auto`]},{name:`inputAttrs`,type:`ConstrBind`},{name:`value`,type:`string`}],v=[],y=[{name:`input`,description:`Event triggered on input / Событие при вводе`,properties:[{name:`event`,type:`InputEvent`}]}],b={component:`TextareaAutosize`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{f(),o(),x(),S=new d(b.component,b.props,b.defaults,b.wikiDesign,s,t)})))()}var w=r({TextareaAutosize:()=>A,TextareaAutosizeBasic:()=>j,TextareaAutosizeEventsAndExpose:()=>M,TextareaAutosizeTestAttributesAndStates:()=>N,__namedExportsOrder:()=>P,default:()=>k}),T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{p(),m(),C(),u(),a(),{expect:T,within:E,userEvent:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k={title:`Ui/TextareaAutosize`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},A={render:e=>({components:{D1TextareaAutosize:g},setup:()=>({args:e}),template:`
      <D1TextareaAutosize v-bind="args" :inputAttrs="{ style: 'width: 240px; border: 1px solid #90A1B9FF' }" />
    `}),play:async({canvasElement:e})=>{let r=e.querySelector(`textarea.d1-textareaAutosize`);await T(r).toBeInTheDocument();let n=e.querySelector(`.d1-textareaAutosize__clone`);await T(n).toBeInTheDocument(),await T(n).toHaveAttribute(`aria-hidden`,`true`)}},j={name:`Авторазмер и фиксированная высота`,render:()=>({components:{D1TextareaAutosize:g},setup(){return{initialLines:`First line
Second line`}},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">autosize: true (default)</div>
            <D1TextareaAutosize
              :value="initialLines"
              :input-attrs="{ placeholder: 'Type multiple lines...', style: 'width: 240px; border: 1px solid #90A1B9FF; padding: 8px;' }"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">autosize: false</div>
            <D1TextareaAutosize
              :autosize="false"
              value="Fixed height textarea"
              :input-attrs="{ rows: 3, cols: 24, placeholder: 'Fixed height', style: 'width: 240px; border: 1px solid #90A1B9FF; padding: 8px;' }"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:r})=>{let n=e.querySelectorAll(`textarea.d1-textareaAutosize`);await T(n.length).toBe(2),await T(n[0]).toHaveClass(`d1-textareaAutosize--autosize`),await T(n[1]).not.toHaveClass(`d1-textareaAutosize--autosize`),await T(n[1]).toHaveAttribute(`rows`,`3`),await T(n[1]).toHaveAttribute(`cols`,`24`);let u=e.querySelectorAll(`.d1-textareaAutosize__clone`);await T(u.length).toBe(2),await T(u[0]).toHaveAttribute(`aria-hidden`,`true`),await T(u[1]).toHaveAttribute(`aria-hidden`,`true`),await r(`Type additional line into autosize textarea`,async()=>{await D.click(n[0]),await D.type(n[0],` updated`),await T(n[0].value).toContain(`updated`)})}},M={name:`Событие input и метод getValue()`,render:()=>({components:{D1TextareaAutosize:g},setup(){let e=n(null),r=n(`Initial note`),u=n(`none`),p=n(`none`);return{textareaAutosizeReference:e,textValue:r,lastInputValue:u,exposedValue:p,onTextInput:e=>{let n=e.target;n&&(r.value=n.value,u.value=n.value)},readExposedValue:()=>{p.value=e.value?.getValue()??``},setReactiveValue:()=>{r.value=`Programmatic text`}}},template:`
        
        <div class="wiki-storybook-flex-column">
          <D1TextareaAutosize
            ref="textareaAutosizeReference"
            :value="textValue"
            :input-attrs="{ placeholder: 'Enter notes...', style: 'width: 280px; border: 1px solid #90A1B9FF; padding: 8px;' }"
            @input="onTextInput"
          />
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="readExposedValue">Read getValue</button>
            <button class="wiki-storybook-button" @click="setReactiveValue">Set reactive value</button>
            <span data-testid="autosize-input-output">{{ lastInputValue }}</span>
            <span data-testid="autosize-expose-output">{{ exposedValue }}</span>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:r})=>{let n=E(e),u=e.querySelector(`textarea.d1-textareaAutosize`);await T(u).toBeInTheDocument(),await T(u?.value).toBe(`Initial note`),await r(`Type into textarea and check @input and getValue()`,async()=>{await D.clear(u),await D.type(u,`Hello autosize`),await T(n.getByTestId(`autosize-input-output`)).toHaveTextContent(`Hello autosize`),await D.click(n.getByRole(`button`,{name:`Read getValue`})),await T(n.getByTestId(`autosize-expose-output`)).toHaveTextContent(`Hello autosize`)}),await r(`Update reactive value prop and verify DOM and getValue()`,async()=>{await D.click(n.getByRole(`button`,{name:`Set reactive value`})),await O(()=>{T(u?.value).toBe(`Programmatic text`)}),await D.click(n.getByRole(`button`,{name:`Read getValue`})),await T(n.getByTestId(`autosize-expose-output`)).toHaveTextContent(`Programmatic text`)})}},N={name:`Тест: Нативные атрибуты, inputAttrs, состояния disabled и readonly`,render:()=>({components:{D1TextareaAutosize:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">rows + cols + maxlength + placeholder</div>
            <D1TextareaAutosize
              :autosize="true"
              value=""
              :input-attrs="{ rows: 4, cols: 30, maxlength: 10, placeholder: 'Max 10 chars', 'aria-label': 'Limited note', 'data-custom-textarea': 'limited', style: 'width: 240px; border: 1px solid #90A1B9FF; padding: 6px;' }"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">disabled + autosize</div>
            <D1TextareaAutosize
              :autosize="true"
              value="Locked text"
              :input-attrs="{ disabled: true, 'aria-label': 'Disabled note', style: 'width: 240px; border: 1px solid #90A1B9FF; padding: 6px;' }"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">readonly + autosize: false</div>
            <D1TextareaAutosize
              :autosize="false"
              value="Read only content"
              :input-attrs="{ readonly: true, rows: 2, 'aria-label': 'Readonly note', style: 'width: 240px; border: 1px solid #90A1B9FF; padding: 6px;' }"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:r})=>{let n=e.querySelectorAll(`textarea.d1-textareaAutosize`);await T(n.length).toBe(3);let u=e.querySelectorAll(`.d1-textareaAutosize__clone`);await T(u.length).toBe(3),u.forEach(e=>{T(e).toHaveAttribute(`aria-hidden`,`true`)}),await T(n[0]).toHaveClass(`d1-textareaAutosize--autosize`),await T(n[0]).toHaveAttribute(`rows`,`4`),await T(n[0]).toHaveAttribute(`cols`,`30`),await T(n[0]).toHaveAttribute(`maxlength`,`10`),await T(n[0]).toHaveAttribute(`placeholder`,`Max 10 chars`),await T(n[0]).toHaveAttribute(`aria-label`,`Limited note`),await T(n[0]).toHaveAttribute(`data-custom-textarea`,`limited`),await r(`Enforce maxlength constraint on input`,async()=>{await D.click(n[0]),await D.type(n[0],`123456789012345`),await T(n[0].value).toBe(`1234567890`)}),await T(n[1]).toBeDisabled(),await T(n[1]).toHaveClass(`d1-textareaAutosize--autosize`),await T(n[1].value).toBe(`Locked text`),await T(n[2]).toHaveAttribute(`readonly`),await T(n[2]).not.toHaveClass(`d1-textareaAutosize--autosize`),await T(n[2]).toHaveAttribute(`rows`,`2`),await T(n[2].value).toBe(`Read only content`),await r(`Verify readonly textarea rejects user typing`,async()=>{await D.click(n[2]),await D.type(n[2],`extra`),await T(n[2].value).toBe(`Read only content`)})}},P=[`TextareaAutosize`,`TextareaAutosizeBasic`,`TextareaAutosizeEventsAndExpose`,`TextareaAutosizeTestAttributesAndStates`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1TextareaAutosize },
    setup: () => ({ args }),
    template: \`
      <D1TextareaAutosize v-bind="args" :inputAttrs="{ style: 'width: 240px; border: 1px solid #90A1B9FF' }" />
    \`
  }),
  play: async ({ canvasElement }) => {
    const textarea = canvasElement.querySelector<HTMLTextAreaElement>('textarea.d1-textareaAutosize')
    await expect(textarea).toBeInTheDocument()

    const clone = canvasElement.querySelector<HTMLElement>('.d1-textareaAutosize__clone')
    await expect(clone).toBeInTheDocument()
    await expect(clone).toHaveAttribute('aria-hidden', 'true')
  }
  // :story-main [!] System label / Системная метка
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Авторазмер и фиксированная высота',
  render: () => ({
    components: { D1TextareaAutosize },
    setup() {
      const initialLines = 'First line\\nSecond line'
      return {
        initialLines
      }
    },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">autosize: true (default)</div>
            <D1TextareaAutosize
              :value="initialLines"
              :input-attrs="{ placeholder: 'Type multiple lines...', style: 'width: 240px; border: 1px solid #90A1B9FF; padding: 8px;' }"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">autosize: false</div>
            <D1TextareaAutosize
              :autosize="false"
              value="Fixed height textarea"
              :input-attrs="{ rows: 3, cols: 24, placeholder: 'Fixed height', style: 'width: 240px; border: 1px solid #90A1B9FF; padding: 8px;' }"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const textareas = canvasElement.querySelectorAll<HTMLTextAreaElement>('textarea.d1-textareaAutosize')
    await expect(textareas.length).toBe(2)

    await expect(textareas[0]).toHaveClass('d1-textareaAutosize--autosize')
    await expect(textareas[1]).not.toHaveClass('d1-textareaAutosize--autosize')
    await expect(textareas[1]).toHaveAttribute('rows', '3')
    await expect(textareas[1]).toHaveAttribute('cols', '24')

    const clones = canvasElement.querySelectorAll<HTMLElement>('.d1-textareaAutosize__clone')
    await expect(clones.length).toBe(2)
    await expect(clones[0]).toHaveAttribute('aria-hidden', 'true')
    await expect(clones[1]).toHaveAttribute('aria-hidden', 'true')

    await step('Type additional line into autosize textarea', async () => {
      await userEvent.click(textareas[0])
      await userEvent.type(textareas[0], ' updated')
      await expect(textareas[0].value).toContain('updated')
    })
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Событие input и метод getValue()',
  render: () => ({
    components: { D1TextareaAutosize },
    setup() {
      const textareaAutosizeReference = ref<TextareaAutosizeExpose | null>(null)
      const textValue = ref('Initial note')
      const lastInputValue = ref('none')
      const exposedValue = ref('none')

      const onTextInput = (event: InputEvent) => {
        const target = event.target as HTMLTextAreaElement | null
        if (target) {
          textValue.value = target.value
          lastInputValue.value = target.value
        }
      }

      const readExposedValue = () => {
        exposedValue.value = textareaAutosizeReference.value?.getValue() ?? ''
      }

      const setReactiveValue = () => {
        textValue.value = 'Programmatic text'
      }

      return {
        textareaAutosizeReference,
        textValue,
        lastInputValue,
        exposedValue,
        onTextInput,
        readExposedValue,
        setReactiveValue
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <D1TextareaAutosize
            ref="textareaAutosizeReference"
            :value="textValue"
            :input-attrs="{ placeholder: 'Enter notes...', style: 'width: 280px; border: 1px solid #90A1B9FF; padding: 8px;' }"
            @input="onTextInput"
          />
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="readExposedValue">Read getValue</button>
            <button class="wiki-storybook-button" @click="setReactiveValue">Set reactive value</button>
            <span data-testid="autosize-input-output">{{ lastInputValue }}</span>
            <span data-testid="autosize-expose-output">{{ exposedValue }}</span>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const textarea = canvasElement.querySelector<HTMLTextAreaElement>('textarea.d1-textareaAutosize')
    await expect(textarea).toBeInTheDocument()
    await expect(textarea?.value).toBe('Initial note')

    await step('Type into textarea and check @input and getValue()', async () => {
      await userEvent.clear(textarea!)
      await userEvent.type(textarea!, 'Hello autosize')
      await expect(canvas.getByTestId('autosize-input-output')).toHaveTextContent('Hello autosize')

      await userEvent.click(canvas.getByRole('button', { name: 'Read getValue' }))
      await expect(canvas.getByTestId('autosize-expose-output')).toHaveTextContent('Hello autosize')
    })

    await step('Update reactive value prop and verify DOM and getValue()', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Set reactive value' }))
      await waitFor(() => {
        expect(textarea?.value).toBe('Programmatic text')
      })
      await userEvent.click(canvas.getByRole('button', { name: 'Read getValue' }))
      await expect(canvas.getByTestId('autosize-expose-output')).toHaveTextContent('Programmatic text')
    })
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Нативные атрибуты, inputAttrs, состояния disabled и readonly',
  render: () => ({
    components: { D1TextareaAutosize },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">rows + cols + maxlength + placeholder</div>
            <D1TextareaAutosize
              :autosize="true"
              value=""
              :input-attrs="{ rows: 4, cols: 30, maxlength: 10, placeholder: 'Max 10 chars', 'aria-label': 'Limited note', 'data-custom-textarea': 'limited', style: 'width: 240px; border: 1px solid #90A1B9FF; padding: 6px;' }"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">disabled + autosize</div>
            <D1TextareaAutosize
              :autosize="true"
              value="Locked text"
              :input-attrs="{ disabled: true, 'aria-label': 'Disabled note', style: 'width: 240px; border: 1px solid #90A1B9FF; padding: 6px;' }"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">readonly + autosize: false</div>
            <D1TextareaAutosize
              :autosize="false"
              value="Read only content"
              :input-attrs="{ readonly: true, rows: 2, 'aria-label': 'Readonly note', style: 'width: 240px; border: 1px solid #90A1B9FF; padding: 6px;' }"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const textareas = canvasElement.querySelectorAll<HTMLTextAreaElement>('textarea.d1-textareaAutosize')
    await expect(textareas.length).toBe(3)

    const clones = canvasElement.querySelectorAll<HTMLElement>('.d1-textareaAutosize__clone')
    await expect(clones.length).toBe(3)
    clones.forEach((clone) => {
      expect(clone).toHaveAttribute('aria-hidden', 'true')
    })

    // 1. rows, cols, maxlength, placeholder, custom data attr
    await expect(textareas[0]).toHaveClass('d1-textareaAutosize--autosize')
    await expect(textareas[0]).toHaveAttribute('rows', '4')
    await expect(textareas[0]).toHaveAttribute('cols', '30')
    await expect(textareas[0]).toHaveAttribute('maxlength', '10')
    await expect(textareas[0]).toHaveAttribute('placeholder', 'Max 10 chars')
    await expect(textareas[0]).toHaveAttribute('aria-label', 'Limited note')
    await expect(textareas[0]).toHaveAttribute('data-custom-textarea', 'limited')

    await step('Enforce maxlength constraint on input', async () => {
      await userEvent.click(textareas[0])
      await userEvent.type(textareas[0], '123456789012345')
      await expect(textareas[0].value).toBe('1234567890')
    })

    // 2. disabled textarea
    await expect(textareas[1]).toBeDisabled()
    await expect(textareas[1]).toHaveClass('d1-textareaAutosize--autosize')
    await expect(textareas[1].value).toBe('Locked text')

    // 3. readonly textarea with autosize disabled
    await expect(textareas[2]).toHaveAttribute('readonly')
    await expect(textareas[2]).not.toHaveClass('d1-textareaAutosize--autosize')
    await expect(textareas[2]).toHaveAttribute('rows', '2')
    await expect(textareas[2].value).toBe('Read only content')

    await step('Verify readonly textarea rejects user typing', async () => {
      await userEvent.click(textareas[2])
      await userEvent.type(textareas[2], 'extra')
      await expect(textareas[2].value).toBe('Read only content')
    })
  }
}`,...N.parameters?.docs?.source}}}})))()}export{F as a,M as i,A as n,S as o,j as r,C as s,w as t};