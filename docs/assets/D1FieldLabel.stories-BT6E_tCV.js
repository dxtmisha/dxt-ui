import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Rn as n,mn as r,vr as i,yr as a}from"./iframe-DVSrIVEG.js";import{t as o}from"./wikiDescriptions-xZGY570R-CU-Frt0e.js";import{d as s,f as c,n as l,o as u,s as d,t as f}from"./wiki-DjMatuzr.js";import{i as p,n as m,r as h,t as g}from"./D1FieldLabel-DmLhBA8N.js";var _,v,y,b;function x(){return(x=e((()=>{f(),p(),_=[{name:`counter`,type:`string | number`},{name:`counterId`,type:`string`},{name:`counterShow`,type:`boolean`},{name:`counterTemplate`,type:`string`},{name:`fieldCounterAttrs`,type:`ConstrBind<FieldCounterProps>`},{name:`for`,type:`string`},{name:`isSkeleton`,type:`boolean`},{name:`label`,type:`NumberOrString`},{name:`labelId`,type:`string`},{name:`loading`,type:`boolean | ConstrBind<ProgressProps>`},{name:`maxlength`,type:`string | number`},{name:`required`,type:`boolean`}],v=[{name:`label`,description:`Label slot content/ Содержимое слота метки`,properties:[{name:`props`,type:`(any) | undefined`}]}],y=[],b={component:`FieldLabel`,props:_,slots:v,events:y,defaults:h,wikiDesign:l}})))()}var S;function C(){return(C=e((()=>{c(),u(),x(),S=new s(b.component,b.props,b.defaults,b.wikiDesign,d,o)})))()}var w=t({FieldLabel:()=>k,FieldLabelBasic:()=>A,FieldLabelCounter:()=>j,FieldLabelLoadingSkeleton:()=>M,FieldLabelSlots:()=>N,FieldLabelTestBoundaries:()=>F,FieldLabelTestReactivity:()=>P,__namedExportsOrder:()=>I,default:()=>O}),T,E,D,O,k,A,j,M,N,P,F,I;function L(){return(L=e((()=>{i(),m(),C(),r(),a(),{expect:T,within:E,userEvent:D}=__STORYBOOK_MODULE_TEST__,O={title:`Ui/FieldLabel`,component:g,parameters:{design:`d1`,docs:{description:{component:S.getDescription()}}},argTypes:S.getWiki(),args:S.getValues()},k={render:e=>({components:{D1FieldLabel:g},setup:()=>({args:e}),template:`
      <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--auto wiki-storybook-item--padding">
        <D1FieldLabel v-bind="args"/>
      </div>
    `}),play:async({canvasElement:e})=>{let t=e.querySelector(`.d1-fieldLabel`);t&&await T(t.tagName).toBe(`LABEL`)}},A={name:`Базовое отображение и связка for`,render:()=>({components:{D1FieldLabel:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Text Label</div>
            <D1FieldLabel label="Username"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Numeric Label</div>
            <D1FieldLabel :label="42"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Required Label</div>
            <D1FieldLabel label="Email Address" required/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Linked Input (for + labelId)</div>
            <D1FieldLabel
              label="Focus Target Label"
              for="wiki-field-label-target"
              label-id="wiki-field-label-heading"
              required
            />
            <input
              id="wiki-field-label-target"
              type="text"
              placeholder="Click label above"
              aria-labelledby="wiki-field-label-heading"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-fieldLabel`);await T(t.length).toBe(4),await T(t[0].textContent?.trim()).toBe(`Username`),await T(t[1].textContent?.trim()).toBe(`42`),await T(t[2].textContent?.trim()).toBe(`Email Address*`);let n=t[2].querySelector(`.d1-fieldLabel__required`);await T(n).toBeInTheDocument(),await T(n).toHaveAttribute(`aria-hidden`,`true`);let r=t[3];await T(r).toHaveAttribute(`for`,`wiki-field-label-target`);let i=r.querySelector(`#wiki-field-label-heading`);await T(i).toBeInTheDocument();let a=e.querySelector(`#wiki-field-label-target`);await T(a).toBeInTheDocument(),await T(a?.labels?.[0]).toBe(r),await T(r.control).toBe(a)}},j={name:`Счётчик символов и шаблоны`,render:()=>({components:{D1FieldLabel:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Label + Counter</div>
            <D1FieldLabel label="Bio" counter-show :counter="42" :maxlength="100"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Zero Counter</div>
            <D1FieldLabel label="Notes" counter-show :counter="0" :maxlength="50"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Custom Template, Once & ID</div>
            <D1FieldLabel
              label="Custom"
              counter-show
              :counter="92"
              :maxlength="100"
              :field-counter-attrs="{ maxlengthOnce: 7 }"
              counter-template="[c] of [m] chars"
              counter-id="wiki-field-label-counter-custom"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Custom fieldCounterAttrs</div>
            <D1FieldLabel
              label="Counter Attrs"
              counter-show
              :counter="12"
              :maxlength="30"
              :field-counter-attrs="{ class: 'wiki-custom-counter-attr', textCharacterRemaining: '[left] left' }"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Counter Only</div>
            <D1FieldLabel counter-show :counter="15" :maxlength="80"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Hidden When counterShow=false</div>
            <D1FieldLabel label="No Counter Shown" :counter="42" :maxlength="100"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-fieldLabel`);await T(t.length).toBe(6);let n=t[2].querySelector(`#wiki-field-label-counter-custom`);await T(n).toBeInTheDocument(),await T(n?.textContent?.trim()).toBe(`92 of 100 chars`),await T(t[2].querySelector(`[aria-live]`)).toBeNull();let r=t[3].querySelector(`.wiki-custom-counter-attr`);await T(r).toBeInTheDocument(),await T(r?.textContent?.trim()).toBe(`12 / 30`),await T(t[4].querySelector(`.d1-fieldLabel__label`)).toBeNull(),await T(t[4].textContent?.trim()).toBe(`15 / 80`),await T(t[5].textContent?.trim()).toBe(`No Counter Shown`)}},M={name:`Состояния загрузки и скелетона`,render:()=>({components:{D1FieldLabel:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Loading Boolean</div>
            <D1FieldLabel label="Syncing Data" loading/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Loading + Required + Counter</div>
            <D1FieldLabel
              label="Uploading"
              required
              loading
              counter-show
              :counter="24"
              :maxlength="60"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Loading Object Props</div>
            <D1FieldLabel
              label="Custom Progress"
              :loading="{ visible: true, circular: true, dense: true, inverse: false }"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Skeleton State</div>
            <D1FieldLabel label="Skeleton Field" required is-skeleton/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-fieldLabel`);await T(t.length).toBe(4),await T(t[0].querySelector(`[role="progressbar"], svg, .d1-fieldLabel__loading`)).toBeTruthy(),await T(t[1].querySelector(`.d1-fieldLabel__required`)).toBeInTheDocument(),await T(t[2].textContent?.trim()).toContain(`Custom Progress`),await T(t[3].className).toContain(`skeleton`)}},N={name:`Пользовательский слот #label`,render:()=>({components:{D1FieldLabel:g},template:`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Slot Only</div>
            <D1FieldLabel required counter-show :counter="10" :maxlength="50">
              <template #label>
                <span>Custom <strong>Label Slot</strong> Content</span>
              </template>
            </D1FieldLabel>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Label Prop + Slot</div>
            <D1FieldLabel label="Prefix: " required>
              <template #label>
                <span>Appended Slot</span>
              </template>
            </D1FieldLabel>
          </div>
        </div>
      
    `}),play:async({canvasElement:e})=>{let t=e.querySelectorAll(`.d1-fieldLabel`);await T(t.length).toBe(2),await T(t[0].querySelector(`strong`)).toBeInTheDocument(),await T(t[0].textContent?.trim()).toContain(`Custom Label Slot Content`),await T(t[1].textContent?.trim()).toContain(`Prefix: Appended Slot`)}},P={name:`Тест: Реактивность и условное размонтирование`,render:()=>({components:{D1FieldLabel:g},setup(){return{labelText:n(`Profile Name`),required:n(!0),loading:n(!1),isSkeleton:n(!1),counterShow:n(!0),counter:n(18)}},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="labelText = labelText ? '' : 'Profile Name'">Toggle Label</button>
            <button type="button" class="wiki-storybook-button" @click="required = !required">Toggle Required</button>
            <button type="button" class="wiki-storybook-button" @click="loading = !loading">Toggle Loading</button>
            <button type="button" class="wiki-storybook-button" @click="isSkeleton = !isSkeleton">Toggle Skeleton</button>
            <button type="button" class="wiki-storybook-button" @click="counterShow = !counterShow">Toggle Counter</button>
            <button type="button" class="wiki-storybook-button" @click="counter = counter + 10">Increment Counter</button>
          </div>
          <div class="reactive-host">
            <D1FieldLabel
              :label="labelText"
              :required="required"
              :loading="loading"
              :is-skeleton="isSkeleton"
              :counter-show="counterShow"
              :counter="counter"
              :maxlength="50"
            />
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{let n=E(e),r=e.querySelector(`.reactive-host`);await t(`Initial state renders label, required marker, and counter`,async()=>{let e=r.querySelector(`.d1-fieldLabel`);await T(e).toBeInTheDocument(),await T(e?.querySelector(`.d1-fieldLabel__required`)).toBeInTheDocument(),await T(e?.textContent?.trim()).toContain(`18 / 50`)}),await t(`Incrementing counter updates rendered counter text`,async()=>{await D.click(n.getByRole(`button`,{name:`Increment Counter`})),await T(r.textContent?.trim()).toContain(`28 / 50`)}),await t(`Toggling required removes and restores the asterisk`,async()=>{let e=n.getByRole(`button`,{name:`Toggle Required`});await D.click(e),await T(r.querySelector(`.d1-fieldLabel__required`)).toBeNull(),await D.click(e),await T(r.querySelector(`.d1-fieldLabel__required`)).toBeInTheDocument()}),await t(`Turning off label and counterShow before loading unmounts root completely`,async()=>{let e=n.getByRole(`button`,{name:`Toggle Label`}),t=n.getByRole(`button`,{name:`Toggle Counter`});await D.click(e),await D.click(t),await T(r.querySelector(`.d1-fieldLabel`)).toBeNull(),await D.click(e),await D.click(t),await T(r.querySelector(`.d1-fieldLabel`)).toBeInTheDocument()}),await t(`Toggling loading and skeleton applies and cleans up states`,async()=>{let e=n.getByRole(`button`,{name:`Toggle Skeleton`});await D.click(e),await T(r.querySelector(`.d1-fieldLabel`)?.className).toContain(`skeleton`),await D.click(e),await T(r.querySelector(`.d1-fieldLabel`)?.className).not.toContain(`skeleton`);let t=n.getByRole(`button`,{name:`Toggle Loading`});await D.click(t),await T(r.querySelector(`.d1-fieldLabel`)).toBeInTheDocument(),await D.click(t),await T(r.querySelector(`.d1-fieldLabel`)).toBeInTheDocument()})}},F={name:`Тест: Граничные значения, RTL и безопасность XSS`,render:()=>({components:{D1FieldLabel:g},template:`
        
        <div class="wiki-storybook-flex-column">
          <div class="empty-host">
            <D1FieldLabel label=""/>
          </div>
          <div class="zero-host">
            <D1FieldLabel :label="0"/>
          </div>
          <div class="multilingual-host">
            <D1FieldLabel
              label="Học tiếng Việt — Метка поля 🚀✨"
              required
              counter-show
              :counter="31"
              :maxlength="100"
            />
          </div>
          <div class="rtl-host" dir="rtl">
            <D1FieldLabel
              label="اسم المستخدم المطلوب"
              required
              counter-show
              :counter="12"
              :maxlength="50"
            />
          </div>
          <div class="xss-host">
            <D1FieldLabel label="<img src=x onerror=alert(1)>"/>
          </div>
        </div>
      
    `}),play:async({canvasElement:e,step:t})=>{await t(`Empty label without counter or loading renders nothing in DOM`,async()=>{await T(e.querySelector(`.empty-host .d1-fieldLabel`)).toBeNull(),await T(e.querySelector(`.zero-host .d1-fieldLabel__label`)).toHaveTextContent(`0`)}),await t(`Multilingual diacritics, Cyrillic, Emoji, and RTL render cleanly`,async()=>{let t=e.querySelector(`.multilingual-host .d1-fieldLabel`);await T(t).toBeInTheDocument(),await T(t?.textContent?.trim()).toContain(`Học tiếng Việt — Метка поля 🚀✨`);let n=e.querySelector(`.rtl-host .d1-fieldLabel`);await T(n).toBeInTheDocument(),await T(window.getComputedStyle(n).direction).toBe(`rtl`)}),await t(`HTML/XSS string renders strictly as escaped text`,async()=>{let t=e.querySelector(`.xss-host .d1-fieldLabel`);await T(t).toBeInTheDocument(),await T(t?.textContent?.trim()).toBe(`<img src=x onerror=alert(1)>`),await T(t?.querySelector(`img`)).toBeNull()})}},I=[`FieldLabel`,`FieldLabelBasic`,`FieldLabelCounter`,`FieldLabelLoadingSkeleton`,`FieldLabelSlots`,`FieldLabelTestReactivity`,`FieldLabelTestBoundaries`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FieldLabel },
    setup: () => ({ args }),
    template: \`
      <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--auto wiki-storybook-item--padding">
        <D1FieldLabel v-bind="args"/>
      </div>
    \`
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-fieldLabel')
    if (component) {
      await expect(component.tagName).toBe('LABEL')
    }
  }
  // :story-main [!] System label / Системная метка
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Базовое отображение и связка for',
  render: () => ({
    components: { D1FieldLabel },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Text Label</div>
            <D1FieldLabel label="Username"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Numeric Label</div>
            <D1FieldLabel :label="42"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Required Label</div>
            <D1FieldLabel label="Email Address" required/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Linked Input (for + labelId)</div>
            <D1FieldLabel
              label="Focus Target Label"
              for="wiki-field-label-target"
              label-id="wiki-field-label-heading"
              required
            />
            <input
              id="wiki-field-label-target"
              type="text"
              placeholder="Click label above"
              aria-labelledby="wiki-field-label-heading"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const labels = canvasElement.querySelectorAll<HTMLLabelElement>('.d1-fieldLabel')
    await expect(labels.length).toBe(4)
    await expect(labels[0].textContent?.trim()).toBe('Username')
    await expect(labels[1].textContent?.trim()).toBe('42')
    await expect(labels[2].textContent?.trim()).toBe('Email Address*')

    const requiredMark = labels[2].querySelector<HTMLElement>('.d1-fieldLabel__required')
    await expect(requiredMark).toBeInTheDocument()
    await expect(requiredMark).toHaveAttribute('aria-hidden', 'true')

    const linkedLabel = labels[3]
    await expect(linkedLabel).toHaveAttribute('for', 'wiki-field-label-target')
    const headingSpan = linkedLabel.querySelector<HTMLElement>('#wiki-field-label-heading')
    await expect(headingSpan).toBeInTheDocument()

    const targetInput = canvasElement.querySelector<HTMLInputElement>('#wiki-field-label-target')
    await expect(targetInput).toBeInTheDocument()
    await expect(targetInput?.labels?.[0]).toBe(linkedLabel)
    await expect(linkedLabel.control).toBe(targetInput)
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  name: 'Счётчик символов и шаблоны',
  render: () => ({
    components: { D1FieldLabel },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Label + Counter</div>
            <D1FieldLabel label="Bio" counter-show :counter="42" :maxlength="100"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Zero Counter</div>
            <D1FieldLabel label="Notes" counter-show :counter="0" :maxlength="50"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Custom Template, Once & ID</div>
            <D1FieldLabel
              label="Custom"
              counter-show
              :counter="92"
              :maxlength="100"
              :field-counter-attrs="{ maxlengthOnce: 7 }"
              counter-template="[c] of [m] chars"
              counter-id="wiki-field-label-counter-custom"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Custom fieldCounterAttrs</div>
            <D1FieldLabel
              label="Counter Attrs"
              counter-show
              :counter="12"
              :maxlength="30"
              :field-counter-attrs="{ class: 'wiki-custom-counter-attr', textCharacterRemaining: '[left] left' }"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Counter Only</div>
            <D1FieldLabel counter-show :counter="15" :maxlength="80"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Hidden When counterShow=false</div>
            <D1FieldLabel label="No Counter Shown" :counter="42" :maxlength="100"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const labels = canvasElement.querySelectorAll<HTMLElement>('.d1-fieldLabel')
    await expect(labels.length).toBe(6)

    const customCounter = labels[2].querySelector<HTMLElement>('#wiki-field-label-counter-custom')
    await expect(customCounter).toBeInTheDocument()
    await expect(customCounter?.textContent?.trim()).toBe('92 of 100 chars')
    await expect(labels[2].querySelector('[aria-live]')).toBeNull()

    const customAttrCounter = labels[3].querySelector<HTMLElement>('.wiki-custom-counter-attr')
    await expect(customAttrCounter).toBeInTheDocument()
    await expect(customAttrCounter?.textContent?.trim()).toBe('12 / 30')

    await expect(labels[4].querySelector('.d1-fieldLabel__label')).toBeNull()
    await expect(labels[4].textContent?.trim()).toBe('15 / 80')

    await expect(labels[5].textContent?.trim()).toBe('No Counter Shown')
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Состояния загрузки и скелетона',
  render: () => ({
    components: { D1FieldLabel },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Loading Boolean</div>
            <D1FieldLabel label="Syncing Data" loading/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Loading + Required + Counter</div>
            <D1FieldLabel
              label="Uploading"
              required
              loading
              counter-show
              :counter="24"
              :maxlength="60"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Loading Object Props</div>
            <D1FieldLabel
              label="Custom Progress"
              :loading="{ visible: true, circular: true, dense: true, inverse: false }"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Skeleton State</div>
            <D1FieldLabel label="Skeleton Field" required is-skeleton/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const labels = canvasElement.querySelectorAll<HTMLElement>('.d1-fieldLabel')
    await expect(labels.length).toBe(4)
    await expect(labels[0].querySelector('[role="progressbar"], svg, .d1-fieldLabel__loading')).toBeTruthy()
    await expect(labels[1].querySelector('.d1-fieldLabel__required')).toBeInTheDocument()
    await expect(labels[2].textContent?.trim()).toContain('Custom Progress')
    await expect(labels[3].className).toContain('skeleton')
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Пользовательский слот #label',
  render: () => ({
    components: { D1FieldLabel },
    template: \`
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Slot Only</div>
            <D1FieldLabel required counter-show :counter="10" :maxlength="50">
              <template #label>
                <span>Custom <strong>Label Slot</strong> Content</span>
              </template>
            </D1FieldLabel>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Label Prop + Slot</div>
            <D1FieldLabel label="Prefix: " required>
              <template #label>
                <span>Appended Slot</span>
              </template>
            </D1FieldLabel>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement }) => {
    const labels = canvasElement.querySelectorAll<HTMLElement>('.d1-fieldLabel')
    await expect(labels.length).toBe(2)
    await expect(labels[0].querySelector('strong')).toBeInTheDocument()
    await expect(labels[0].textContent?.trim()).toContain('Custom Label Slot Content')
    await expect(labels[1].textContent?.trim()).toContain('Prefix: Appended Slot')
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Реактивность и условное размонтирование',
  render: () => ({
    components: { D1FieldLabel },
    setup() {
      const labelText = ref('Profile Name')
      const required = ref(true)
      const loading = ref(false)
      const isSkeleton = ref(false)
      const counterShow = ref(true)
      const counter = ref(18)

      return {
        labelText,
        required,
        loading,
        isSkeleton,
        counterShow,
        counter
      }
    },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="labelText = labelText ? '' : 'Profile Name'">Toggle Label</button>
            <button type="button" class="wiki-storybook-button" @click="required = !required">Toggle Required</button>
            <button type="button" class="wiki-storybook-button" @click="loading = !loading">Toggle Loading</button>
            <button type="button" class="wiki-storybook-button" @click="isSkeleton = !isSkeleton">Toggle Skeleton</button>
            <button type="button" class="wiki-storybook-button" @click="counterShow = !counterShow">Toggle Counter</button>
            <button type="button" class="wiki-storybook-button" @click="counter = counter + 10">Increment Counter</button>
          </div>
          <div class="reactive-host">
            <D1FieldLabel
              :label="labelText"
              :required="required"
              :loading="loading"
              :is-skeleton="isSkeleton"
              :counter-show="counterShow"
              :counter="counter"
              :maxlength="50"
            />
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const host = canvasElement.querySelector<HTMLElement>('.reactive-host')!

    await step('Initial state renders label, required marker, and counter', async () => {
      const rootLabel = host.querySelector<HTMLElement>('.d1-fieldLabel')
      await expect(rootLabel).toBeInTheDocument()
      await expect(rootLabel?.querySelector('.d1-fieldLabel__required')).toBeInTheDocument()
      await expect(rootLabel?.textContent?.trim()).toContain('18 / 50')
    })

    await step('Incrementing counter updates rendered counter text', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Increment Counter' }))
      await expect(host.textContent?.trim()).toContain('28 / 50')
    })

    await step('Toggling required removes and restores the asterisk', async () => {
      const toggleRequiredButton = canvas.getByRole('button', { name: 'Toggle Required' })
      await userEvent.click(toggleRequiredButton)
      await expect(host.querySelector('.d1-fieldLabel__required')).toBeNull()
      await userEvent.click(toggleRequiredButton)
      await expect(host.querySelector('.d1-fieldLabel__required')).toBeInTheDocument()
    })

    await step('Turning off label and counterShow before loading unmounts root completely', async () => {
      const toggleLabelButton = canvas.getByRole('button', { name: 'Toggle Label' })
      const toggleCounterButton = canvas.getByRole('button', { name: 'Toggle Counter' })
      await userEvent.click(toggleLabelButton)
      await userEvent.click(toggleCounterButton)
      await expect(host.querySelector('.d1-fieldLabel')).toBeNull()
      await userEvent.click(toggleLabelButton)
      await userEvent.click(toggleCounterButton)
      await expect(host.querySelector('.d1-fieldLabel')).toBeInTheDocument()
    })

    await step('Toggling loading and skeleton applies and cleans up states', async () => {
      const toggleSkeletonButton = canvas.getByRole('button', { name: 'Toggle Skeleton' })
      await userEvent.click(toggleSkeletonButton)
      await expect(host.querySelector('.d1-fieldLabel')?.className).toContain('skeleton')
      await userEvent.click(toggleSkeletonButton)
      await expect(host.querySelector('.d1-fieldLabel')?.className).not.toContain('skeleton')

      const toggleLoadingButton = canvas.getByRole('button', { name: 'Toggle Loading' })
      await userEvent.click(toggleLoadingButton)
      await expect(host.querySelector('.d1-fieldLabel')).toBeInTheDocument()
      await userEvent.click(toggleLoadingButton)
      await expect(host.querySelector('.d1-fieldLabel')).toBeInTheDocument()
    })
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Тест: Граничные значения, RTL и безопасность XSS',
  render: () => ({
    components: { D1FieldLabel },
    template: \`
        
        <div class="wiki-storybook-flex-column">
          <div class="empty-host">
            <D1FieldLabel label=""/>
          </div>
          <div class="zero-host">
            <D1FieldLabel :label="0"/>
          </div>
          <div class="multilingual-host">
            <D1FieldLabel
              label="Học tiếng Việt — Метка поля 🚀✨"
              required
              counter-show
              :counter="31"
              :maxlength="100"
            />
          </div>
          <div class="rtl-host" dir="rtl">
            <D1FieldLabel
              label="اسم المستخدم المطلوب"
              required
              counter-show
              :counter="12"
              :maxlength="50"
            />
          </div>
          <div class="xss-host">
            <D1FieldLabel label="<img src=x onerror=alert(1)>"/>
          </div>
        </div>
      
    \`
  }),
  play: async ({ canvasElement, step }) => {
    await step('Empty label without counter or loading renders nothing in DOM', async () => {
      await expect(canvasElement.querySelector('.empty-host .d1-fieldLabel')).toBeNull()
      await expect(canvasElement.querySelector('.zero-host .d1-fieldLabel__label')).toHaveTextContent('0')
    })

    await step('Multilingual diacritics, Cyrillic, Emoji, and RTL render cleanly', async () => {
      const multi = canvasElement.querySelector<HTMLElement>('.multilingual-host .d1-fieldLabel')
      await expect(multi).toBeInTheDocument()
      await expect(multi?.textContent?.trim()).toContain('Học tiếng Việt — Метка поля 🚀✨')

      const rtl = canvasElement.querySelector<HTMLElement>('.rtl-host .d1-fieldLabel')
      await expect(rtl).toBeInTheDocument()
      await expect(window.getComputedStyle(rtl!).direction).toBe('rtl')
    })

    await step('HTML/XSS string renders strictly as escaped text', async () => {
      const xss = canvasElement.querySelector<HTMLElement>('.xss-host .d1-fieldLabel')
      await expect(xss).toBeInTheDocument()
      await expect(xss?.textContent?.trim()).toBe('<img src=x onerror=alert(1)>')
      await expect(xss?.querySelector('img')).toBeNull()
    })
  }
}`,...F.parameters?.docs?.source}}}})))()}export{M as a,S as c,j as i,C as l,k as n,N as o,A as r,L as s,w as t};