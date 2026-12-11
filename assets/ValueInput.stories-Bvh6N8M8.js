import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,Ot as i,t as a}from"./vue.esm-bundler-DNBgFaE9.js";import{_r as o,n as s,t as c,vr as l}from"./iframe-Be0r8N0f.js";import{r as u,t as d}from"./AutoVariants-CdN6_Ohk.js";var f,p=e((()=>{l(),c(),l(),f=s(o)})),m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M;e((()=>{n(),a(),p(),u(),t(),{fn:m,expect:h,userEvent:g,within:_,waitFor:v}=__STORYBOOK_MODULE_TEST__,y=[{key:`email`,text:`Email`},{key:`portal`,text:`Support Portal`},{key:`phone`,text:`Phone`},{key:`chat`,text:`Chat`}],b={title:`App Components/Forms/Value Input`,component:f,argTypes:{inputType:{control:`select`,options:[`text`,`number`,`boolean`,`dropdown`,`multiSelectDropdown`,`priority`,`urgency`,`impact`,`status`,`technician`,`technicianGroup`,`department`,`location`,`date`,`dateTime`,`slaStatus`,`emails`,`tags`,`aiSentiment`,`nature_of_problem`],description:"Field type that selects the editor (~90 types; unknown → `MInput`)."},modelValue:{control:`object`,description:"Value (`v-model`)."},valueType:{control:`inline-radio`,options:[`string`,`integer`,`long`,`double`],description:"For `number`: integer/long → precision 0, step 1."},operator:{control:`text`,description:`Qualification operator (affects date/email editors).`},options:{control:`object`,description:"Options for `dropdown` / `multiSelectDropdown`."},asInput:{control:`boolean`,description:`Pickers render as input-style triggers.`},useBooleanDropdown:{control:`boolean`,description:"`boolean` as Yes/No dropdown instead of a switch."},onlyLeafNodeSelectable:{control:`boolean`,description:`Tree pickers (category, location, department).`},directInput:{control:`boolean`},value:{control:!1,description:"Legacy alias of `modelValue`."},"onUpdate:modelValue":{action:`update:modelValue`,table:{category:`Events`}},onChange:{action:`change`,table:{category:`Events`}},onSelected:{action:`selected`,table:{category:`Events`}}},args:{inputType:`dropdown`,modelValue:void 0,valueType:`string`,operator:void 0,options:y,asInput:!0,useBooleanDropdown:!1,onlyLeafNodeSelectable:!1,directInput:!1,"onUpdate:modelValue":m(),onChange:m()},render:e=>({components:{FlotoValueInput:f},setup(){let t=r(e.modelValue);return{args:e,value:t,onUpdate:n=>{t.value=n,e[`onUpdate:modelValue`]?.(n)}}},template:`
      <div style="width:320px; min-height:300px">
        <FlotoValueInput :key="args.inputType" v-bind="args" :model-value="value" placeholder="Select value" @update:model-value="onUpdate" />
        <p class="mt-3 text-neutral-light" data-testid="value">Value: <code>{{ JSON.stringify(value) }}</code></p>
      </div>`}),parameters:{docs:{description:{component:"Polymorphic value editor used by search/qualification builders, form rules,\nworkflows and bulk update: given an `inputType` (a field's type) it renders the\nmatching picker — priority, status, technician, department, date, switch,\ntags, number … — and falls back to a plain `MInput`. Extra attrs (e.g.\n`placeholder`, `multiple`, `module-name`) pass through to the picker.\n\nUse it when the field type is only known at runtime; when you know the field,\nuse the specific picker directly."}}}},x={},S={render:()=>({components:{FlotoValueInput:f},setup(){return{v:i({text:`VPN`,number:4,boolean:!0,dropdown:`portal`,priority:3,status:2,technician:101,department:1,date:Date.UTC(2026,10,15),slaStatus:!0,emails:[`priya.nair@example.com`]}),rows:[[`Subject contains`,`text`],[`Reopen count`,`number`],[`Is major incident`,`boolean`],[`Source`,`dropdown`],[`Priority`,`priority`],[`Status`,`status`],[`Assignee`,`technician`],[`Department`,`department`],[`Due by`,`date`],[`SLA status`,`slaStatus`],[`CC emails`,`emails`]],OPTIONS:y}},template:`
      <div style="display:grid; grid-template-columns:160px 300px; gap:12px 16px; align-items:center">
        <template v-for="[label, type] in rows" :key="type">
          <span class="sb-label">{{ label }} <code>({{ type }})</code></span>
          <FlotoValueInput v-model="v[type]" :input-type="type" :options="OPTIONS" value-type="integer" placeholder="Select value" />
        </template>
      </div>`})},C={args:{inputType:`text`,modelValue:``},play:async({canvasElement:e,args:t})=>{let n=_(e),r=e.querySelector(`input`);await g.type(r,`Outlook`),await v(()=>h(t[`onUpdate:modelValue`]).toHaveBeenLastCalledWith(`Outlook`)),await h(n.getByTestId(`value`)).toHaveTextContent(`"Outlook"`)}},w={args:{inputType:`number`,valueType:`integer`,modelValue:3}},T={args:{inputType:`boolean`,modelValue:!1},play:async({canvasElement:e,args:t})=>{await g.click(_(e).getByRole(`switch`)),await v(()=>h(t[`onUpdate:modelValue`]).toHaveBeenCalledWith(!0))}},E={args:{inputType:`boolean`,useBooleanDropdown:!0,modelValue:`false`}},D={args:{inputType:`multiSelectDropdown`,modelValue:[`email`,`chat`]}},O={args:{inputType:`priority`,modelValue:4}},k={args:{inputType:`technician`,modelValue:102}},A={args:{inputType:`slaStatus`,modelValue:!1}},j=d(b,`FlotoValueInput`),M=[`Playground`,`InputTypes`,`TextFallback`,`NumberInput`,`BooleanSwitch`,`BooleanAsDropdown`,`MultiSelectDropdown`,`PriorityPicker`,`TechnicianPicker`,`SlaStatus`,`AllVariants`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { FlotoValueInput },
    setup() {
      const v = reactive({
        text: 'VPN',
        number: 4,
        boolean: true,
        dropdown: 'portal',
        priority: 3,
        status: 2,
        technician: 101,
        department: 1,
        date: Date.UTC(2026, 10, 15),
        slaStatus: true,
        emails: ['priya.nair@example.com'],
      })
      const rows = [
        ['Subject contains', 'text'],
        ['Reopen count', 'number'],
        ['Is major incident', 'boolean'],
        ['Source', 'dropdown'],
        ['Priority', 'priority'],
        ['Status', 'status'],
        ['Assignee', 'technician'],
        ['Department', 'department'],
        ['Due by', 'date'],
        ['SLA status', 'slaStatus'],
        ['CC emails', 'emails'],
      ]
      return { v, rows, OPTIONS }
    },
    template: \`
      <div style="display:grid; grid-template-columns:160px 300px; gap:12px 16px; align-items:center">
        <template v-for="[label, type] in rows" :key="type">
          <span class="sb-label">{{ label }} <code>({{ type }})</code></span>
          <FlotoValueInput v-model="v[type]" :input-type="type" :options="OPTIONS" value-type="integer" placeholder="Select value" />
        </template>
      </div>\`,
  }),
}`,...S.parameters?.docs?.source},description:{story:`One field per common input type, as in the qualification builder.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: { inputType: 'text', modelValue: '' },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const input = canvasElement.querySelector('input')
    await userEvent.type(input, 'Outlook')
    await waitFor(() => expect(args['onUpdate:modelValue']).toHaveBeenLastCalledWith('Outlook'))
    await expect(canvas.getByTestId('value')).toHaveTextContent('"Outlook"')
  },
}`,...C.parameters?.docs?.source},description:{story:"Fallback: unknown/`text` type renders `MInput`; typing emits `update:modelValue`.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{ args: { inputType: 'number', valueType: 'integer', modelValue: 3 } }`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: { inputType: 'boolean', modelValue: false },
  play: async ({ canvasElement, args }) => {
    await userEvent.click(within(canvasElement).getByRole('switch'))
    await waitFor(() => expect(args['onUpdate:modelValue']).toHaveBeenCalledWith(true))
  },
}`,...T.parameters?.docs?.source},description:{story:"`boolean` renders a Yes/No switch; toggling emits the new value.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{ args: { inputType: 'boolean', useBooleanDropdown: true, modelValue: 'false' } }`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{ args: { inputType: 'multiSelectDropdown', modelValue: ['email', 'chat'] } }`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{ args: { inputType: 'priority', modelValue: 4 } }`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{ args: { inputType: 'technician', modelValue: 102 } }`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{ args: { inputType: 'slaStatus', modelValue: false } }`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoValueInput')`,...j.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...j.parameters?.docs?.description}}}}))();export{j as AllVariants,E as BooleanAsDropdown,T as BooleanSwitch,S as InputTypes,D as MultiSelectDropdown,w as NumberInput,x as Playground,O as PriorityPicker,A as SlaStatus,k as TechnicianPicker,C as TextFallback,M as __namedExportsOrder,b as default};