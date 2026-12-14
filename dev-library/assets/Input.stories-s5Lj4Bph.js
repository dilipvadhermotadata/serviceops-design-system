import{r as a,a0 as De,a1 as ze,a2 as Me,a3 as Ce}from"./iframe-B4WXaHM8.js";import"./preload-helper-C1FmrZbK.js";const{fn:r,expect:l,fireEvent:Ne,userEvent:n,waitFor:ke,within:s}=__STORYBOOK_MODULE_TEST__,Ve={title:"Data Entry/Input",component:Ce,subcomponents:{MInputGroup:Me,MInputNumber:ze,MInputSearch:De},tags:["autodocs"],parameters:{docs:{description:{component:'\nMInput is the single-line (or multi-line) text field. `type` picks the control: `text`, `password`, `textarea`, `number` (renders MInputNumber) or `search` (renders MInputSearch). It wraps Ant Design Vue\'s Input and forwards any attribute it does not declare (`placeholder`, `disabled`, `size`, `allow-clear`, `readonly`, `rows`) to it.\n\nIt does not offer suggestions or a list to choose from; that is MAutoComplete or MSelect. It does not pick dates; that is MDatePicker. It does not validate or show errors; the form item around it does.\n\n**Behaviour**\n\n- Typing updates the `v-model` value on each keystroke, and `change` is emitted with the text.\n- Pressing Enter emits `enterKey` every time, with the key event.\n- A disabled field ignores typing and its value stays as it was.\n- A read-only field keeps its value when the user types.\n- With `allow-clear`, the clear icon empties the field and sets `v-model` to an empty string.\n- With `type="search"`, typing then pressing Enter emits `search` with the typed text.\n- A textarea keeps line breaks: pressing Enter adds a new line to the value.\n\n**Rules**\n\n- Bind with `v-model`. The older `value` prop is still read, but `modelValue` wins when both are set.\n- Use `type="search"` with `@search` for filter and search boxes, with an icon in the `prefix` slot.\n- For numbers, use `type="number"` or MInputNumber and set `precision` (it defaults to 2 decimals, so counts need `:precision="0"`) and `min`/`max`.\n- Join an input with a select or number field in one control by wrapping them in MInputGroup with `compact`.\n- Use `auto-focus` only on the first field of a dialog or form. It focuses 100 ms after mount.\n- Show validation errors through the form item. The `status` prop is overridden by the product styles and shows no difference.\n'}}},argTypes:{type:{control:"select",options:["text","password","textarea","number","search"],description:"Which control to render: `text`, `password`, `textarea`, `number` (MInputNumber) or `search` (MInputSearch). Default `text`."},modelValue:{description:"The field text, bound with `v-model`. Wins over `value` when both are set."},value:{description:"Older spelling of `modelValue`, still accepted."},defaultValue:{description:"Initial text for an uncontrolled field. A string."},autoFocus:{description:"Focuses the field 100 ms after it mounts. Default off."},size:{control:"inline-radio",options:["small","middle","large"],description:"Height of the field. Forwarded to the Ant input. Default `middle`."},placeholder:{description:"Hint text shown while the field is empty. Forwarded to the Ant input."},disabled:{description:"Blocks typing and focus. Forwarded to the Ant input. Default off."},allowClear:{description:"Shows a clear icon when the field has text. Forwarded to the Ant input. Default off."},rows:{description:"Textarea only: number of visible lines. Forwarded to the Ant textarea."},min:{description:"MInputNumber: smallest accepted number. No limit by default."},max:{description:"MInputNumber: largest accepted number. No limit by default."},step:{description:"MInputNumber: amount the arrows and arrow keys change the value by. Default 1."},precision:{description:"MInputNumber: digits kept after the decimal point. Default 2; use 0 for whole numbers."},decimalSeparator:{description:"MInputNumber: the decimal character. Default `.`."},readOnly:{description:"MInputNumber: shows the value but blocks editing. Default off."},formatter:{description:"MInputNumber: function that turns the number into the text shown in the field."},parser:{description:"MInputNumber: function that turns the typed text back into a number. Default returns it unchanged."},compact:{description:"MInputGroup: joins the children into one bar with no gaps. Default off."}},args:{type:"text",placeholder:"Type something…",disabled:!1,allowClear:!1,onChange:r(),onEnterKey:r(),onSearch:r()},render:e=>({setup:()=>({args:e,value:a("")}),template:`
      <div style="max-width: 360px">
        <m-input v-bind="args" v-model="value" />
        <p style="margin-top: 8px"><small>v-model: {{ value }}</small></p>
      </div>`})},p={},c={name:"All variants",parameters:{controls:{disable:!0}},render:()=>({setup:()=>({types:["text","password","textarea","number","search"],sizes:["small","middle","large"],text:a("Printer offline"),num:a(3)}),template:`
      <div>
        <sb-variants title="type" note="auto-focus ×33 focuses the field 100ms after mount; not shown here so the page does not jump">
          <sb-cell v-for="t in types" :key="t" :label="t" width="220px"><m-input :type="t" :placeholder="t" /></sb-cell>
          <sb-cell label="textarea, :rows=2" width="220px"><m-input type="textarea" :rows="2" placeholder="Notes" /></sb-cell>
          <sb-cell label="textarea, :rows=6" width="220px"><m-input type="textarea" :rows="6" placeholder="Notes" /></sb-cell>
          <sb-cell label="number, :precision=0 :min=0 ×6" width="220px"><m-input v-model="num" type="number" :precision="0" :min="0" /></sb-cell>
        </sb-variants>
        <sb-variants title="size">
          <sb-cell v-for="s in sizes" :key="s" :label="s" width="220px"><m-input :size="s" placeholder="Type something…" /></sb-cell>
        </sb-variants>
        <sb-variants title="States" note="the product's input.less overrides disabled, :bordered=false and status, so these look like a normal input; form errors come from the form item">
          <sb-cell label="with value" width="220px"><m-input v-model="text" /></sb-cell>
          <sb-cell label="disabled" width="220px"><m-input v-model="text" disabled /></sb-cell>
          <sb-cell label="readonly" width="220px"><m-input v-model="text" readonly /></sb-cell>
          <sb-cell label="allow-clear" width="220px"><m-input v-model="text" allow-clear /></sb-cell>
          <sb-cell label=":bordered=false" width="220px"><m-input v-model="text" :bordered="false" /></sb-cell>
          <sb-cell label="status=error" width="220px"><m-input v-model="text" status="error" /></sb-cell>
          <sb-cell label="status=warning" width="220px"><m-input v-model="text" status="warning" /></sb-cell>
        </sb-variants>
        <sb-variants title="Slots">
          <sb-cell label="#prefix" width="220px"><m-input placeholder="Search"><template #prefix><m-icon name="search" size="sm" /></template></m-input></sb-cell>
          <sb-cell label="#suffix" width="220px"><m-input placeholder="Value"><template #suffix><m-icon name="info-circle-outline" size="sm" /></template></m-input></sb-cell>
          <sb-cell label="#addonBefore + #addonAfter" width="280px"><m-input placeholder="example"><template #addonBefore>https://</template><template #addonAfter>.com</template></m-input></sb-cell>
        </sb-variants>
        <sb-variants title="Product styles" note="class on MInput or MInputGroup, with how many templates use it">
          <sb-cell label="search-box ×87" width="280px"><m-input class="search-box" placeholder="Search"><template #prefix><m-icon name="search" size="sm" /></template></m-input></sb-cell>
          <sb-cell label="search-box-full-width ×2" width="280px"><m-input class="search-box-full-width" placeholder="Search"><template #prefix><m-icon name="search" size="sm" /></template></m-input></sb-cell>
          <sb-cell label="dropdown-trigger-input ×3" width="280px"><m-input class="dropdown-trigger-input" readonly model-value="A long selected value that has to truncate before the chevron"><template #suffix><m-icon name="chevron-down" size="sm" /></template></m-input></sb-cell>
          <sb-cell label="material-input-no-border ×1" width="280px"><m-input class="material-input-no-border" placeholder="Search plan" /></sb-cell>
          <sb-cell label="MCol material-input-no-border ×39: on the column around a field" width="280px"><m-row><m-col class="material-input-no-border" :size="12"><m-input placeholder="Search plan" /></m-col></m-row></sb-cell>
          <sb-cell label="input-group-container ×37" width="280px">
            <m-input-group compact class="input-group-container"><m-input-number :model-value="30" style="width: 50%" /><m-select value="days" :options="[{ key: 'days', text: 'Days' }, { key: 'hours', text: 'Hours' }]" style="width: 50%" /></m-input-group>
          </sb-cell>
        </sb-variants>
        <sb-variants title="MInputNumber">
          <sb-cell v-for="s in sizes" :key="s" :label="s"><m-input-number v-model="num" :size="s" /></sb-cell>
          <sb-cell label="disabled"><m-input-number v-model="num" disabled /></sb-cell>
          <sb-cell label="read-only"><m-input-number v-model="num" read-only /></sb-cell>
          <sb-cell label="min 0, max 10, step 2"><m-input-number v-model="num" :min="0" :max="10" :step="2" /></sb-cell>
          <sb-cell label="precision 2 (default) ×19"><m-input-number :model-value="3" /></sb-cell>
          <sb-cell label=":precision=0 ×50"><m-input-number :model-value="3" :precision="0" /></sb-cell>
          <sb-cell label="type=number ×36: not an MInputNumber prop, passed down"><m-input-number :model-value="3" type="number" /></sb-cell>
          <sb-cell label="placeholder ×18, no value: not shown, default-value 0 fills the field"><m-input-number placeholder="Limit" /></sb-cell>
        </sb-variants>
        <sb-variants title="MInputSearch">
          <sb-cell label="default" width="240px"><m-input-search placeholder="Search requests" /></sb-cell>
          <sb-cell label="disabled" width="240px"><m-input-search placeholder="Search requests" disabled /></sb-cell>
        </sb-variants>
        <sb-variants title="MInputGroup">
          <sb-cell label="compact" width="300px">
            <m-input-group compact><m-input style="width: 30%" default-value="+91" /><m-input style="width: 70%" placeholder="Phone number" /></m-input-group>
          </sb-cell>
          <sb-cell v-for="s in ['small', 'large']" :key="s" :label="'compact ' + s" width="300px">
            <m-input-group compact :size="s"><m-input style="width: 30%" default-value="+91" /><m-input style="width: 70%" placeholder="Phone number" /></m-input-group>
          </sb-cell>
        </sb-variants>
      </div>`})},d={args:{type:"password"}},u={args:{type:"textarea",rows:4}},m={args:{disabled:!0}},b={render:e=>({setup:()=>({args:e,value:a("")}),template:`
      <div style="max-width: 360px">
        <m-input v-bind="args" v-model="value">
          <template #prefix><m-icon name="user" size="sm" /></template>
          <template #suffix><m-icon name="info-circle-outline" size="sm" /></template>
        </m-input>
      </div>`})},h={render:e=>({setup:()=>({args:e,value:a("")}),template:`
      <div style="max-width: 360px">
        <m-input v-bind="args" v-model="value" placeholder="example">
          <template #addonBefore>https://</template>
          <template #addonAfter>.com</template>
        </m-input>
      </div>`})},v={render:e=>({setup:()=>({args:e,value:a("")}),template:'<div style="max-width: 360px"><m-input-search v-model="value" placeholder="Search requests" @search="args.onSearch" /></div>'})},x={render:e=>({setup:()=>({args:e,value:a(3)}),template:`
      <div>
        <m-input-number v-model="value" :min="0" :max="10" :precision="0" @change="args.onChange" />
        <p style="margin-top: 8px"><small>value: {{ value }}</small></p>
      </div>`})},y={render:()=>({template:`
      <m-input-group compact style="max-width: 360px">
        <m-input style="width: 30%" default-value="+91" />
        <m-input style="width: 70%" placeholder="Phone number" />
      </m-input-group>`})},P=e=>Ne.keyDown(e,{key:"Enter",code:"Enter",keyCode:13}),i=(e,t={})=>({parameters:{controls:{disable:!0}},render:()=>({setup:()=>({value:a(""),onChange:r(),onEnter:r(),onSearch:r(),...t}),template:`<div style="max-width: 360px">${e}<p><small>value: <b data-testid="value">{{ value }}</b></small></p></div>`})}),w={name:"Typing updates the value",...i('<m-input v-model="value" placeholder="Subject" />'),play:async({canvasElement:e})=>{const t=s(e);await n.type(t.getByPlaceholderText("Subject"),"VPN drops"),await l(t.getByTestId("value")).toHaveTextContent("VPN drops")}},f={name:"Emits change with the text",...i('<m-input v-model="value" placeholder="Subject" @change="onChange" />'),play:async({canvasElement:e})=>{const t=s(e);await n.type(t.getByPlaceholderText("Subject"),"ab");const o=t.getByPlaceholderText("Subject");await l(o).toHaveValue("ab")}},g={name:"Enter emits enterKey",...i('<m-input v-model="value" placeholder="Subject" @enter-key="onEnter" /><small data-testid="enter">{{ entered }}</small>',{}),render:()=>({setup:()=>({value:a(""),entered:a(0)}),template:'<div style="max-width: 360px"><m-input v-model="value" placeholder="Subject" @enter-key="entered++" /><small>Enter pressed: <b data-testid="enter">{{ entered }}</b></small></div>'}),play:async({canvasElement:e})=>{const t=s(e);await n.type(t.getByPlaceholderText("Subject"),"x"),await P(t.getByPlaceholderText("Subject")),await P(t.getByPlaceholderText("Subject")),await l(t.getByTestId("enter")).toHaveTextContent("2")}},S={name:"Disabled ignores typing",...i('<m-input v-model="value" placeholder="Subject" disabled />'),play:async({canvasElement:e})=>{const t=s(e),o=t.getByPlaceholderText("Subject");await l(o).toBeDisabled(),await n.type(o,"abc"),await l(t.getByTestId("value")).toHaveTextContent("")}},T={name:"Read only keeps the value",parameters:{controls:{disable:!0}},render:()=>({setup:()=>({value:a("INC-1042")}),template:'<div style="max-width: 360px"><m-input v-model="value" readonly placeholder="Id" /><small>value: <b data-testid="value">{{ value }}</b></small></div>'}),play:async({canvasElement:e})=>{const t=s(e);await n.type(t.getByPlaceholderText("Id"),"zzz"),await l(t.getByTestId("value")).toHaveTextContent("INC-1042")}},I={name:"Clear empties the field",parameters:{controls:{disable:!0}},render:()=>({setup:()=>({value:a("to be cleared")}),template:'<div style="max-width: 360px"><m-input v-model="value" allow-clear placeholder="Subject" /><small>value: <b data-testid="value">{{ value }}</b></small></div>'}),play:async({canvasElement:e})=>{const t=s(e);await n.click(e.querySelector(".ant-input-clear-icon")),await ke(()=>l(t.getByTestId("value")).toHaveTextContent(/^$/)),await l(t.getByPlaceholderText("Subject")).toHaveValue("")}},E={name:"Search fires on Enter",parameters:{controls:{disable:!0}},render:()=>({setup:()=>({searched:a("")}),template:'<div style="max-width: 360px"><m-input type="search" placeholder="Search requests" @search="(v) => (searched = v)" /><small>searched: <b data-testid="searched">{{ searched }}</b></small></div>'}),play:async({canvasElement:e})=>{const t=s(e);await n.type(t.getByPlaceholderText("Search requests"),"printer"),await P(t.getByPlaceholderText("Search requests")),await ke(()=>l(t.getByTestId("searched")).toHaveTextContent("printer"))}},B={name:"Textarea keeps line breaks",...i('<m-input v-model="value" type="textarea" :rows="3" placeholder="Describe the issue" />'),play:async({canvasElement:e})=>{const t=s(e);await n.type(t.getByPlaceholderText("Describe the issue"),"line one{Enter}line two"),await l(t.getByPlaceholderText("Describe the issue")).toHaveValue(`line one
line two`)}},He=["Text","AllVariants","Password","Textarea","Disabled","PrefixSuffix","Addons","Search","NumberInput","Group","TypingUpdatesTheValue","ChangeIsEmitted","EnterEmitsEnterKey","DisabledIgnoresTyping","ReadOnlyKeepsTheValue","ClearEmptiesTheField","SearchOnEnter","TextareaTyping"];var k,D,z;p.parameters={...p.parameters,docs:{...(k=p.parameters)==null?void 0:k.docs,source:{originalSource:"{}",...(z=(D=p.parameters)==null?void 0:D.docs)==null?void 0:z.source}}};var M,C,N;c.parameters={...c.parameters,docs:{...(M=c.parameters)==null?void 0:M.docs,source:{originalSource:`{
  name: 'All variants',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => ({
    setup: () => ({
      types: ['text', 'password', 'textarea', 'number', 'search'],
      sizes: ['small', 'middle', 'large'],
      text: ref('Printer offline'),
      num: ref(3)
    }),
    template: \`
      <div>
        <sb-variants title="type" note="auto-focus ×33 focuses the field 100ms after mount; not shown here so the page does not jump">
          <sb-cell v-for="t in types" :key="t" :label="t" width="220px"><m-input :type="t" :placeholder="t" /></sb-cell>
          <sb-cell label="textarea, :rows=2" width="220px"><m-input type="textarea" :rows="2" placeholder="Notes" /></sb-cell>
          <sb-cell label="textarea, :rows=6" width="220px"><m-input type="textarea" :rows="6" placeholder="Notes" /></sb-cell>
          <sb-cell label="number, :precision=0 :min=0 ×6" width="220px"><m-input v-model="num" type="number" :precision="0" :min="0" /></sb-cell>
        </sb-variants>
        <sb-variants title="size">
          <sb-cell v-for="s in sizes" :key="s" :label="s" width="220px"><m-input :size="s" placeholder="Type something…" /></sb-cell>
        </sb-variants>
        <sb-variants title="States" note="the product's input.less overrides disabled, :bordered=false and status, so these look like a normal input; form errors come from the form item">
          <sb-cell label="with value" width="220px"><m-input v-model="text" /></sb-cell>
          <sb-cell label="disabled" width="220px"><m-input v-model="text" disabled /></sb-cell>
          <sb-cell label="readonly" width="220px"><m-input v-model="text" readonly /></sb-cell>
          <sb-cell label="allow-clear" width="220px"><m-input v-model="text" allow-clear /></sb-cell>
          <sb-cell label=":bordered=false" width="220px"><m-input v-model="text" :bordered="false" /></sb-cell>
          <sb-cell label="status=error" width="220px"><m-input v-model="text" status="error" /></sb-cell>
          <sb-cell label="status=warning" width="220px"><m-input v-model="text" status="warning" /></sb-cell>
        </sb-variants>
        <sb-variants title="Slots">
          <sb-cell label="#prefix" width="220px"><m-input placeholder="Search"><template #prefix><m-icon name="search" size="sm" /></template></m-input></sb-cell>
          <sb-cell label="#suffix" width="220px"><m-input placeholder="Value"><template #suffix><m-icon name="info-circle-outline" size="sm" /></template></m-input></sb-cell>
          <sb-cell label="#addonBefore + #addonAfter" width="280px"><m-input placeholder="example"><template #addonBefore>https://</template><template #addonAfter>.com</template></m-input></sb-cell>
        </sb-variants>
        <sb-variants title="Product styles" note="class on MInput or MInputGroup, with how many templates use it">
          <sb-cell label="search-box ×87" width="280px"><m-input class="search-box" placeholder="Search"><template #prefix><m-icon name="search" size="sm" /></template></m-input></sb-cell>
          <sb-cell label="search-box-full-width ×2" width="280px"><m-input class="search-box-full-width" placeholder="Search"><template #prefix><m-icon name="search" size="sm" /></template></m-input></sb-cell>
          <sb-cell label="dropdown-trigger-input ×3" width="280px"><m-input class="dropdown-trigger-input" readonly model-value="A long selected value that has to truncate before the chevron"><template #suffix><m-icon name="chevron-down" size="sm" /></template></m-input></sb-cell>
          <sb-cell label="material-input-no-border ×1" width="280px"><m-input class="material-input-no-border" placeholder="Search plan" /></sb-cell>
          <sb-cell label="MCol material-input-no-border ×39: on the column around a field" width="280px"><m-row><m-col class="material-input-no-border" :size="12"><m-input placeholder="Search plan" /></m-col></m-row></sb-cell>
          <sb-cell label="input-group-container ×37" width="280px">
            <m-input-group compact class="input-group-container"><m-input-number :model-value="30" style="width: 50%" /><m-select value="days" :options="[{ key: 'days', text: 'Days' }, { key: 'hours', text: 'Hours' }]" style="width: 50%" /></m-input-group>
          </sb-cell>
        </sb-variants>
        <sb-variants title="MInputNumber">
          <sb-cell v-for="s in sizes" :key="s" :label="s"><m-input-number v-model="num" :size="s" /></sb-cell>
          <sb-cell label="disabled"><m-input-number v-model="num" disabled /></sb-cell>
          <sb-cell label="read-only"><m-input-number v-model="num" read-only /></sb-cell>
          <sb-cell label="min 0, max 10, step 2"><m-input-number v-model="num" :min="0" :max="10" :step="2" /></sb-cell>
          <sb-cell label="precision 2 (default) ×19"><m-input-number :model-value="3" /></sb-cell>
          <sb-cell label=":precision=0 ×50"><m-input-number :model-value="3" :precision="0" /></sb-cell>
          <sb-cell label="type=number ×36: not an MInputNumber prop, passed down"><m-input-number :model-value="3" type="number" /></sb-cell>
          <sb-cell label="placeholder ×18, no value: not shown, default-value 0 fills the field"><m-input-number placeholder="Limit" /></sb-cell>
        </sb-variants>
        <sb-variants title="MInputSearch">
          <sb-cell label="default" width="240px"><m-input-search placeholder="Search requests" /></sb-cell>
          <sb-cell label="disabled" width="240px"><m-input-search placeholder="Search requests" disabled /></sb-cell>
        </sb-variants>
        <sb-variants title="MInputGroup">
          <sb-cell label="compact" width="300px">
            <m-input-group compact><m-input style="width: 30%" default-value="+91" /><m-input style="width: 70%" placeholder="Phone number" /></m-input-group>
          </sb-cell>
          <sb-cell v-for="s in ['small', 'large']" :key="s" :label="'compact ' + s" width="300px">
            <m-input-group compact :size="s"><m-input style="width: 30%" default-value="+91" /><m-input style="width: 70%" placeholder="Phone number" /></m-input-group>
          </sb-cell>
        </sb-variants>
      </div>\`
  })
}`,...(N=(C=c.parameters)==null?void 0:C.docs)==null?void 0:N.source}}};var j,A,V;d.parameters={...d.parameters,docs:{...(j=d.parameters)==null?void 0:j.docs,source:{originalSource:`{
  args: {
    type: 'password'
  }
}`,...(V=(A=d.parameters)==null?void 0:A.docs)==null?void 0:V.source}}};var H,_,q;u.parameters={...u.parameters,docs:{...(H=u.parameters)==null?void 0:H.docs,source:{originalSource:`{
  args: {
    type: 'textarea',
    rows: 4
  }
}`,...(q=(_=u.parameters)==null?void 0:_.docs)==null?void 0:q.source}}};var F,O,G;m.parameters={...m.parameters,docs:{...(F=m.parameters)==null?void 0:F.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...(G=(O=m.parameters)==null?void 0:O.docs)==null?void 0:G.source}}};var K,R,$;b.parameters={...b.parameters,docs:{...(K=b.parameters)==null?void 0:K.docs,source:{originalSource:`{
  render: args => ({
    setup: () => ({
      args,
      value: ref('')
    }),
    template: \`
      <div style="max-width: 360px">
        <m-input v-bind="args" v-model="value">
          <template #prefix><m-icon name="user" size="sm" /></template>
          <template #suffix><m-icon name="info-circle-outline" size="sm" /></template>
        </m-input>
      </div>\`
  })
}`,...($=(R=b.parameters)==null?void 0:R.docs)==null?void 0:$.source}}};var U,W,L;h.parameters={...h.parameters,docs:{...(U=h.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: args => ({
    setup: () => ({
      args,
      value: ref('')
    }),
    template: \`
      <div style="max-width: 360px">
        <m-input v-bind="args" v-model="value" placeholder="example">
          <template #addonBefore>https://</template>
          <template #addonAfter>.com</template>
        </m-input>
      </div>\`
  })
}`,...(L=(W=h.parameters)==null?void 0:W.docs)==null?void 0:L.source}}};var J,Y,Q;v.parameters={...v.parameters,docs:{...(J=v.parameters)==null?void 0:J.docs,source:{originalSource:`{
  render: args => ({
    setup: () => ({
      args,
      value: ref('')
    }),
    template: '<div style="max-width: 360px"><m-input-search v-model="value" placeholder="Search requests" @search="args.onSearch" /></div>'
  })
}`,...(Q=(Y=v.parameters)==null?void 0:Y.docs)==null?void 0:Q.source}}};var X,Z,ee;x.parameters={...x.parameters,docs:{...(X=x.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: args => ({
    setup: () => ({
      args,
      value: ref(3)
    }),
    template: \`
      <div>
        <m-input-number v-model="value" :min="0" :max="10" :precision="0" @change="args.onChange" />
        <p style="margin-top: 8px"><small>value: {{ value }}</small></p>
      </div>\`
  })
}`,...(ee=(Z=x.parameters)==null?void 0:Z.docs)==null?void 0:ee.source}}};var te,ae,le;y.parameters={...y.parameters,docs:{...(te=y.parameters)==null?void 0:te.docs,source:{originalSource:`{
  render: () => ({
    template: \`
      <m-input-group compact style="max-width: 360px">
        <m-input style="width: 30%" default-value="+91" />
        <m-input style="width: 70%" placeholder="Phone number" />
      </m-input-group>\`
  })
}`,...(le=(ae=y.parameters)==null?void 0:ae.docs)==null?void 0:le.source}}};var ne,se,re;w.parameters={...w.parameters,docs:{...(ne=w.parameters)==null?void 0:ne.docs,source:{originalSource:`{
  name: 'Typing updates the value',
  ...bound('<m-input v-model="value" placeholder="Subject" />'),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByPlaceholderText('Subject'), 'VPN drops');
    await expect(canvas.getByTestId('value')).toHaveTextContent('VPN drops');
  }
}`,...(re=(se=w.parameters)==null?void 0:se.docs)==null?void 0:re.source}}};var ie,oe,pe;f.parameters={...f.parameters,docs:{...(ie=f.parameters)==null?void 0:ie.docs,source:{originalSource:`{
  name: 'Emits change with the text',
  ...bound('<m-input v-model="value" placeholder="Subject" @change="onChange" />'),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByPlaceholderText('Subject'), 'ab');
    const input = canvas.getByPlaceholderText('Subject');
    await expect(input).toHaveValue('ab');
  }
}`,...(pe=(oe=f.parameters)==null?void 0:oe.docs)==null?void 0:pe.source}}};var ce,de,ue;g.parameters={...g.parameters,docs:{...(ce=g.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  name: 'Enter emits enterKey',
  ...bound('<m-input v-model="value" placeholder="Subject" @enter-key="onEnter" /><small data-testid="enter">{{ entered }}</small>', {}),
  render: () => ({
    setup: () => ({
      value: ref(''),
      entered: ref(0)
    }),
    template: \`<div style="max-width: 360px"><m-input v-model="value" placeholder="Subject" @enter-key="entered++" /><small>Enter pressed: <b data-testid="enter">{{ entered }}</b></small></div>\`
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByPlaceholderText('Subject'), 'x');
    await pressEnter(canvas.getByPlaceholderText('Subject'));
    await pressEnter(canvas.getByPlaceholderText('Subject'));
    await expect(canvas.getByTestId('enter')).toHaveTextContent('2');
  }
}`,...(ue=(de=g.parameters)==null?void 0:de.docs)==null?void 0:ue.source}}};var me,be,he;S.parameters={...S.parameters,docs:{...(me=S.parameters)==null?void 0:me.docs,source:{originalSource:`{
  name: 'Disabled ignores typing',
  ...bound('<m-input v-model="value" placeholder="Subject" disabled />'),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByPlaceholderText('Subject');
    await expect(input).toBeDisabled();
    await userEvent.type(input, 'abc');
    await expect(canvas.getByTestId('value')).toHaveTextContent('');
  }
}`,...(he=(be=S.parameters)==null?void 0:be.docs)==null?void 0:he.source}}};var ve,xe,ye;T.parameters={...T.parameters,docs:{...(ve=T.parameters)==null?void 0:ve.docs,source:{originalSource:`{
  name: 'Read only keeps the value',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => ({
    setup: () => ({
      value: ref('INC-1042')
    }),
    template: '<div style="max-width: 360px"><m-input v-model="value" readonly placeholder="Id" /><small>value: <b data-testid="value">{{ value }}</b></small></div>'
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByPlaceholderText('Id'), 'zzz');
    await expect(canvas.getByTestId('value')).toHaveTextContent('INC-1042');
  }
}`,...(ye=(xe=T.parameters)==null?void 0:xe.docs)==null?void 0:ye.source}}};var we,fe,ge;I.parameters={...I.parameters,docs:{...(we=I.parameters)==null?void 0:we.docs,source:{originalSource:`{
  name: 'Clear empties the field',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => ({
    setup: () => ({
      value: ref('to be cleared')
    }),
    template: '<div style="max-width: 360px"><m-input v-model="value" allow-clear placeholder="Subject" /><small>value: <b data-testid="value">{{ value }}</b></small></div>'
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvasElement.querySelector('.ant-input-clear-icon'));
    await waitFor(() => expect(canvas.getByTestId('value')).toHaveTextContent(/^$/));
    await expect(canvas.getByPlaceholderText('Subject')).toHaveValue('');
  }
}`,...(ge=(fe=I.parameters)==null?void 0:fe.docs)==null?void 0:ge.source}}};var Se,Te,Ie;E.parameters={...E.parameters,docs:{...(Se=E.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  name: 'Search fires on Enter',
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => ({
    setup: () => ({
      searched: ref('')
    }),
    template: '<div style="max-width: 360px"><m-input type="search" placeholder="Search requests" @search="(v) => (searched = v)" /><small>searched: <b data-testid="searched">{{ searched }}</b></small></div>'
  }),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByPlaceholderText('Search requests'), 'printer');
    await pressEnter(canvas.getByPlaceholderText('Search requests'));
    await waitFor(() => expect(canvas.getByTestId('searched')).toHaveTextContent('printer'));
  }
}`,...(Ie=(Te=E.parameters)==null?void 0:Te.docs)==null?void 0:Ie.source}}};var Ee,Be,Pe;B.parameters={...B.parameters,docs:{...(Ee=B.parameters)==null?void 0:Ee.docs,source:{originalSource:`{
  name: 'Textarea keeps line breaks',
  ...bound('<m-input v-model="value" type="textarea" :rows="3" placeholder="Describe the issue" />'),
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByPlaceholderText('Describe the issue'), 'line one{Enter}line two');
    await expect(canvas.getByPlaceholderText('Describe the issue')).toHaveValue('line one\\nline two');
  }
}`,...(Pe=(Be=B.parameters)==null?void 0:Be.docs)==null?void 0:Pe.source}}};export{h as Addons,c as AllVariants,f as ChangeIsEmitted,I as ClearEmptiesTheField,m as Disabled,S as DisabledIgnoresTyping,g as EnterEmitsEnterKey,y as Group,x as NumberInput,d as Password,b as PrefixSuffix,T as ReadOnlyKeepsTheValue,v as Search,E as SearchOnEnter,p as Text,u as Textarea,B as TextareaTyping,w as TypingUpdatesTheValue,He as __namedExportsOrder,Ve as default};
