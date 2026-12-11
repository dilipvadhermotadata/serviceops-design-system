import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,pt as i,t as a,y as o}from"./vue.esm-bundler-DNBgFaE9.js";import{a as s,o as c}from"./components-DiZw3HHf.js";import{n as l,t as u}from"./iframe-Be0r8N0f.js";import{n as d,t as f}from"./VariantSheet-D-YiejSQ.js";import{a as p,i as m,n as h,r as g,t as _}from"./_variant-items-BVap0D92.js";var v,y=e((()=>{c(),u(),c(),v=l(s)})),b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;e((()=>{n(),a(),y(),d(),h(),t(),{fn:b,expect:x,userEvent:S,within:C,fireEvent:w}=__STORYBOOK_MODULE_TEST__,T={title:`Components/Input`,component:v,argTypes:{type:{control:`select`,options:[`text`,`password`,`email`,`textarea`,`search`,`number`],description:"Picks the rendered control: ant `Input`, `Input.TextArea`, `MInputSearch` or `MInputNumber`.",table:{defaultValue:{summary:`text`}}},modelValue:{control:`text`,description:"Bound value (`v-model`). `value` is accepted for backward compatibility."},defaultValue:{control:`text`,description:`Initial value for an uncontrolled input.`},autoFocus:{control:`boolean`,description:`Focuses the input ~100 ms after mount.`,table:{defaultValue:{summary:`false`}}},placeholder:{control:`text`,description:"Passed through to ant `Input`."},size:{control:`inline-radio`,options:[`small`,`middle`,`large`],description:"Passed through to ant `Input`."},disabled:{control:`boolean`},readonly:{control:`boolean`,description:"Native `readonly` attribute."},allowClear:{control:`boolean`,description:`Shows a clear (x) icon when the field has a value.`},maxlength:{control:`number`,description:`Native max length.`},showCount:{control:`boolean`,description:"Shows the `n / maxlength` counter."},status:{control:`inline-radio`,options:[void 0,`error`,`warning`],description:`Validation status colouring.`},"onUpdate:modelValue":{action:`update:modelValue`,table:{category:`Events`}},onChange:{action:`change`,description:`Emits the new string value on every keystroke.`,table:{category:`Events`}},onEnterKey:{action:`enterKey`,description:`Enter pressed (native KeyboardEvent).`,table:{category:`Events`}},onSearch:{action:`search`,description:'Only for `type="search"`.',table:{category:`Events`}},prefix:{control:!1,description:`Content inside the box, before the text.`,table:{category:`Slots`}},suffix:{control:!1,description:`Content inside the box, after the text.`,table:{category:`Slots`}},addonBefore:{control:!1,description:`Attached label before the box.`,table:{category:`Slots`}},addonAfter:{control:!1,description:`Attached label after the box.`,table:{category:`Slots`}}},args:{type:`text`,placeholder:`Enter request subject`,size:`middle`,disabled:!1,readonly:!1,allowClear:!1,autoFocus:!1,onChange:b(),onEnterKey:b(),"onUpdate:modelValue":b()},render:e=>({components:{MInput:v},setup(){let t=r(e.modelValue??``),n=o(()=>{let{modelValue:t,...n}=e;return n});return i(()=>e.modelValue,e=>t.value=e),{rest:n,value:t}},template:`
      <div style="width:360px">
        <MInput v-bind="rest" v-model="value" />
        <div class="sb-label" style="margin-top:8px">Value: <code data-testid="value">{{ value }}</code></div>
      </div>`}),parameters:{docs:{description:{component:"Single-line text entry (subjects, names, e-mail addresses). `type` switches the\nrendered control: `textarea` for descriptions, `search` for an input with a\nsearch button (see **Input Search**) and `number` for numeric values (prefer\n**Input Number** directly). Bind with `v-model` — never `v-model:value`.\nFor picking from a known list use **Select**; for free text with suggestions\nuse **AutoComplete**."}}}},E={},D={render:()=>({components:{MInput:v},template:`
      <div class="sb-col" style="width:360px">
        <MInput size="small" placeholder="Small" />
        <MInput placeholder="Middle (default)" />
        <MInput size="large" placeholder="Large" />
      </div>`})},O={name:`Prefix / Suffix`,render:()=>({components:{MInput:v},template:`
      <div class="sb-col" style="width:360px">
        <MInput placeholder="Search requests">
          <template #prefix><MIcon name="search" class="text-neutral-light" /></template>
        </MInput>
        <MInput placeholder="Requester e-mail" model-value="john.doe@acme.com">
          <template #prefix><MIcon name="envelope" class="text-neutral-light" /></template>
          <template #suffix><MIcon name="check-circle" class="text-success" /></template>
        </MInput>
        <MInput placeholder="Assigned technician">
          <template #prefix><MIcon name="user" class="text-neutral-light" /></template>
        </MInput>
      </div>`})},k={render:()=>({components:{MInput:v},template:`
      <div class="sb-col" style="width:420px">
        <MInput model-value="servicedesk">
          <template #addonBefore>https://</template>
          <template #addonAfter>.motadata.com</template>
        </MInput>
        <MInput model-value="REQ-1042" placeholder="Ticket ID">
          <template #addonBefore>Request</template>
        </MInput>
        <MInput model-value="48">
          <template #addonAfter>hours</template>
        </MInput>
      </div>`})},A={render:()=>({components:{MInput:v},template:`
      <div class="sb-col" style="width:360px">
        <div class="sb-label">Empty</div>
        <MInput placeholder="Enter request subject" />
        <div class="sb-label">Filled</div>
        <MInput model-value="Unable to connect to VPN from home" />
        <div class="sb-label">Disabled</div>
        <MInput model-value="REQ-1042" disabled />
        <div class="sb-label">Read-only</div>
        <MInput model-value="Created by system on 12 Nov 2026" readonly />
        <div class="sb-label">Allow clear</div>
        <MInput model-value="Laptop battery drains quickly" allow-clear />
      </div>`})},j={render:()=>({components:{MInput:v},template:`
      <div class="sb-col" style="width:360px;gap:4px">
        <MInput model-value="john.doe@" status="error" placeholder="Requester e-mail">
          <template #prefix><MIcon name="envelope" /></template>
        </MInput>
        <div class="text-error" style="font-size:12px">Please enter a valid e-mail address.</div>
        <MInput model-value="" status="warning" placeholder="Subject (recommended)" style="margin-top:12px" />
      </div>`})},M={args:{maxlength:80,showCount:!0,modelValue:`Outlook keeps asking for password`}},N={args:{type:`password`,placeholder:`Enter password`,modelValue:`S3cret!pass`}},P={args:{type:`textarea`,rows:4,placeholder:`Describe the issue`,maxlength:500,showCount:!0,modelValue:`Since this morning my laptop cannot connect to the office Wi-Fi. Other devices work fine.`}},F={args:{modelValue:`Users in the Finance department are unable to access the shared drive \\\\fs01\\finance after the weekend maintenance window and receive an access denied error`}},I={args:{placeholder:`Subject`},play:async({canvasElement:e,args:t})=>{let n=C(e),r=n.getByPlaceholderText(`Subject`);await S.type(r,`Printer offline`),await x(r).toHaveValue(`Printer offline`),await x(n.getByTestId(`value`)).toHaveTextContent(`Printer offline`),await x(t.onChange).toHaveBeenLastCalledWith(`Printer offline`),await x(t[`onUpdate:modelValue`]).toHaveBeenLastCalledWith(`Printer offline`),await w.keyDown(r,{key:`Enter`,code:`Enter`,keyCode:13}),await x(t.onEnterKey).toHaveBeenCalledTimes(1)}},L={args:{allowClear:!0,modelValue:`VPN not working`},play:async({canvasElement:e})=>{let t=C(e),n=t.getByDisplayValue(`VPN not working`),r=e.querySelector(`.ant-input-clear-icon`);await S.click(r),await x(n).toHaveValue(``),await x(t.getByTestId(`value`)).toHaveTextContent(``)}},R=f({component:v,name:`MInput`,base:{placeholder:`Type here`},wrap:p(200),sections:_([m(`MInput`,`type`,[`text`,`password`,`textarea`,`number`,`search`],{default:`text`}),m(`MInput`,`size`,[`small`,`middle`,`large`],{default:`middle`}),m(`MInput`,`bordered`,[!0,!1],{default:!0}),m(`MInput`,`allowClear`,[!1,!0],{default:!1,props:{modelValue:`VPN issue`}}),m(`MInput`,`disabled`,[!1,!0],{default:!1,props:{modelValue:`VPN issue`}}),m(`MInput`,`readOnly`,[!1,!0],{default:!1,props:{modelValue:`VPN issue`}}),g(`MInput`,[`clearable`,`readonly`,`loading`],`not MInput props: clearable and loading do nothing (use allowClear); readonly only works as a plain HTML attribute (use readOnly)`)])}),z=[`Playground`,`Sizes`,`PrefixAndSuffix`,`Addons`,`States`,`Invalid`,`MaxLengthWithCount`,`Password`,`Textarea`,`LongContent`,`TypingBehaviour`,`ClearBehaviour`,`AllVariants`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MInput },
    template: \`
      <div class="sb-col" style="width:360px">
        <MInput size="small" placeholder="Small" />
        <MInput placeholder="Middle (default)" />
        <MInput size="large" placeholder="Large" />
      </div>\`,
  }),
}`,...D.parameters?.docs?.source},description:{story:`Every type, size and state of MInput, with how often the product uses each.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Prefix / Suffix',
  render: () => ({
    components: { MInput },
    template: \`
      <div class="sb-col" style="width:360px">
        <MInput placeholder="Search requests">
          <template #prefix><MIcon name="search" class="text-neutral-light" /></template>
        </MInput>
        <MInput placeholder="Requester e-mail" model-value="john.doe@acme.com">
          <template #prefix><MIcon name="envelope" class="text-neutral-light" /></template>
          <template #suffix><MIcon name="check-circle" class="text-success" /></template>
        </MInput>
        <MInput placeholder="Assigned technician">
          <template #prefix><MIcon name="user" class="text-neutral-light" /></template>
        </MInput>
      </div>\`,
  }),
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MInput },
    template: \`
      <div class="sb-col" style="width:420px">
        <MInput model-value="servicedesk">
          <template #addonBefore>https://</template>
          <template #addonAfter>.motadata.com</template>
        </MInput>
        <MInput model-value="REQ-1042" placeholder="Ticket ID">
          <template #addonBefore>Request</template>
        </MInput>
        <MInput model-value="48">
          <template #addonAfter>hours</template>
        </MInput>
      </div>\`,
  }),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MInput },
    template: \`
      <div class="sb-col" style="width:360px">
        <div class="sb-label">Empty</div>
        <MInput placeholder="Enter request subject" />
        <div class="sb-label">Filled</div>
        <MInput model-value="Unable to connect to VPN from home" />
        <div class="sb-label">Disabled</div>
        <MInput model-value="REQ-1042" disabled />
        <div class="sb-label">Read-only</div>
        <MInput model-value="Created by system on 12 Nov 2026" readonly />
        <div class="sb-label">Allow clear</div>
        <MInput model-value="Laptop battery drains quickly" allow-clear />
      </div>\`,
  }),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MInput },
    template: \`
      <div class="sb-col" style="width:360px;gap:4px">
        <MInput model-value="john.doe@" status="error" placeholder="Requester e-mail">
          <template #prefix><MIcon name="envelope" /></template>
        </MInput>
        <div class="text-error" style="font-size:12px">Please enter a valid e-mail address.</div>
        <MInput model-value="" status="warning" placeholder="Subject (recommended)" style="margin-top:12px" />
      </div>\`,
  }),
}`,...j.parameters?.docs?.source},description:{story:'Validation error: `status="error"` colours the border; the message lives below the field.',...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: { maxlength: 80, showCount: true, modelValue: 'Outlook keeps asking for password' },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: { type: 'password', placeholder: 'Enter password', modelValue: 'S3cret!pass' },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'textarea',
    rows: 4,
    placeholder: 'Describe the issue',
    maxlength: 500,
    showCount: true,
    modelValue: 'Since this morning my laptop cannot connect to the office Wi-Fi. Other devices work fine.',
  },
}`,...P.parameters?.docs?.source},description:{story:'`type="textarea"` renders ant `Input.TextArea` (rows / autoSize pass through).',...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    modelValue:
      'Users in the Finance department are unable to access the shared drive \\\\\\\\fs01\\\\finance after the weekend maintenance window and receive an access denied error',
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: { placeholder: 'Subject' },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByPlaceholderText('Subject')
    await userEvent.type(input, 'Printer offline')
    await expect(input).toHaveValue('Printer offline')
    await expect(canvas.getByTestId('value')).toHaveTextContent('Printer offline')
    await expect(args.onChange).toHaveBeenLastCalledWith('Printer offline')
    await expect(args['onUpdate:modelValue']).toHaveBeenLastCalledWith('Printer offline')
    // ant's Input checks \`keyCode === 13\`, which user-event does not set.
    await fireEvent.keyDown(input, { key: 'Enter', code: 'Enter', keyCode: 13 })
    await expect(args.onEnterKey).toHaveBeenCalledTimes(1)
  },
}`,...I.parameters?.docs?.source},description:{story:"Interaction test: typing updates `v-model` and fires `change` per keystroke; Enter fires `enterKey`.",...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: { allowClear: true, modelValue: 'VPN not working' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByDisplayValue('VPN not working')
    const clear = canvasElement.querySelector('.ant-input-clear-icon')
    await userEvent.click(clear)
    await expect(input).toHaveValue('')
    await expect(canvas.getByTestId('value')).toHaveTextContent('')
  },
}`,...L.parameters?.docs?.source},description:{story:`Interaction test: the clear icon empties the field.`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`allVariants({
  component: MInput,
  name: 'MInput',
  base: { placeholder: 'Type here' },
  wrap: width(200),
  sections: compact([
    section('MInput', 'type', ['text', 'password', 'textarea', 'number', 'search'], { default: 'text' }),
    section('MInput', 'size', ['small', 'middle', 'large'], { default: 'middle' }),
    section('MInput', 'bordered', [true, false], { default: true }),
    section('MInput', 'allowClear', [false, true], { default: false, props: { modelValue: 'VPN issue' } }),
    section('MInput', 'disabled', [false, true], { default: false, props: { modelValue: 'VPN issue' } }),
    section('MInput', 'readOnly', [false, true], { default: false, props: { modelValue: 'VPN issue' } }),
    notProps('MInput', ['clearable', 'readonly', 'loading'], 'not MInput props: clearable and loading do nothing (use allowClear); readonly only works as a plain HTML attribute (use readOnly)'),
  ]),
})`,...R.parameters?.docs?.source}}}}))();export{k as Addons,R as AllVariants,L as ClearBehaviour,j as Invalid,F as LongContent,M as MaxLengthWithCount,N as Password,E as Playground,O as PrefixAndSuffix,D as Sizes,A as States,P as Textarea,I as TypingBehaviour,z as __namedExportsOrder,T as default};