import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,N as i,it as a,t as o}from"./vue.esm-bundler-DNBgFaE9.js";import{n as s,t as c}from"./InputGroup-B19waHUN.js";import{n as l,t as u}from"./iframe-Be0r8N0f.js";import{n as d,t as f}from"./VariantSheet-D-YiejSQ.js";import{n as p,t as m}from"./_known-ant-warnings-CQOMnDpo.js";import{a as h,i as g,n as _}from"./_variant-items-BVap0D92.js";var v,y=e((()=>{s(),u(),s(),v=l(c)})),b,x,S,C,w,T,E,D,O,k,A,j;e((()=>{n(),o(),y(),m(),d(),_(),t(),{expect:b,userEvent:x,within:S,waitFor:C}=__STORYBOOK_MODULE_TEST__,p(),w={title:`Components/Input Group`,component:v,argTypes:{compact:{control:`boolean`,description:`Joins children into one bordered control (no gaps).`},size:{control:`inline-radio`,options:[void 0,`small`,`default`,`large`],description:`Size applied to the group.`},default:{control:!1,description:`Inputs / selects to group.`,table:{category:`Slots`}}},args:{compact:!0,size:`default`},render:e=>({components:{MInputGroup:v},setup(){return{args:e,operator:r(`greater_than`),hours:r(`4`)}},template:`
      <div style="width:420px">
        <MInputGroup :key="JSON.stringify(args)" v-bind="args">
          <MSelect v-model:value="operator" style="width:45%" :allow-clear="false" :options="[
            { value: 'greater_than', label: 'Greater than' },
            { value: 'less_than', label: 'Less than' },
            { value: 'equal', label: 'Equal to' },
          ]" />
          <MInput v-model="hours" style="width:55%" placeholder="Hours since last update" />
        </MInputGroup>
        <div class="sb-label" style="margin-top:8px">Rule: <code data-testid="rule">{{ operator }} {{ hours }}</code></div>
      </div>`}),parameters:{docs:{description:{component:'Lays several inputs out as one control, e.g. an operator + value pair in a\nfilter row, or "country code + phone". Use `compact` to join the borders.\nFor a single field with a fixed label use the `addonBefore` / `addonAfter`\nslots of **Input** instead.'}}}},T={},E=()=>[i(a(`MInput`),{placeholder:`Host`,style:`width:60%`}),i(a(`MInput`),{placeholder:`Port`,style:`width:40%`})],D={render:()=>({components:{MInputGroup:v},template:`
      <div class="sb-col" style="width:420px">
        <MInputGroup compact>
          <MInput style="width:30%" model-value="+91" />
          <MInput style="width:70%" model-value="98250 12345" placeholder="Phone number" />
        </MInputGroup>
        <MInputGroup compact>
          <MInput style="width:50%" placeholder="Start IP" model-value="10.20.0.1" />
          <MInput style="width:50%" placeholder="End IP" model-value="10.20.0.254" />
        </MInputGroup>
      </div>`})},O={render:()=>({components:{MInputGroup:v},template:`
      <div style="width:420px">
        <MInputGroup>
          <MRow :gutter="8">
            <MCol :size="6"><MInput placeholder="First name" model-value="Priya" /></MCol>
            <MCol :size="6"><MInput placeholder="Last name" model-value="Sharma" /></MCol>
          </MRow>
        </MInputGroup>
      </div>`})},k={play:async({canvasElement:e})=>{let t=S(e),n=t.getByPlaceholderText(`Hours since last update`);await x.clear(n),await x.type(n,`24`),await C(()=>b(t.getByTestId(`rule`)).toHaveTextContent(`greater_than 24`))}},A=f({component:v,name:`MInputGroup`,slot:E,wrap:h(260),sections:[g(`MInputGroup`,`compact`,[!1,!0],{default:!1}),g(`MInputGroup`,`size`,[`small`,`default`,`large`],{default:`default`,props:{compact:!0}})]}),j=[`Playground`,`Compact`,`NotCompact`,`EditGroupedValue`,`AllVariants`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MInputGroup },
    template: \`
      <div class="sb-col" style="width:420px">
        <MInputGroup compact>
          <MInput style="width:30%" model-value="+91" />
          <MInput style="width:70%" model-value="98250 12345" placeholder="Phone number" />
        </MInputGroup>
        <MInputGroup compact>
          <MInput style="width:50%" placeholder="Start IP" model-value="10.20.0.1" />
          <MInput style="width:50%" placeholder="End IP" model-value="10.20.0.254" />
        </MInputGroup>
      </div>\`,
  }),
}`,...D.parameters?.docs?.source},description:{story:`MInputGroup: compact on or off, and sizes.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MInputGroup },
    template: \`
      <div style="width:420px">
        <MInputGroup>
          <MRow :gutter="8">
            <MCol :size="6"><MInput placeholder="First name" model-value="Priya" /></MCol>
            <MCol :size="6"><MInput placeholder="Last name" model-value="Sharma" /></MCol>
          </MRow>
        </MInputGroup>
      </div>\`,
  }),
}`,...O.parameters?.docs?.source},description:{story:"Without `compact` the children keep their own borders and spacing comes from the grid.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByPlaceholderText('Hours since last update')
    await userEvent.clear(input)
    await userEvent.type(input, '24')
    await waitFor(() => expect(canvas.getByTestId('rule')).toHaveTextContent('greater_than 24'))
  },
}`,...k.parameters?.docs?.source},description:{story:`Interaction test: typing into the grouped input updates its own value independently.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`allVariants({
  component: MInputGroup,
  name: 'MInputGroup',
  slot: groupSlot,
  wrap: width(260),
  sections: [
    section('MInputGroup', 'compact', [false, true], { default: false }),
    section('MInputGroup', 'size', ['small', 'default', 'large'], { default: 'default', props: { compact: true } }),
  ],
})`,...A.parameters?.docs?.source}}}}))();export{A as AllVariants,D as Compact,k as EditGroupedValue,O as NotCompact,T as Playground,j as __namedExportsOrder,w as default};