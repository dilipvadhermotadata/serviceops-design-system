import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{Lt as t,Rt as n}from"./suggested-BHE8RDF5.js";import{n as r,t as i}from"./_base-no-data-BBFiuvMT.js";import{r as a,t as o}from"./AutoVariants-CdN6_Ohk.js";var s,c,l,u,d,f,p;e((()=>{r(),n(),a(),t(),s={title:`App Components/Feedback & Loading/No Data`,component:i,argTypes:{type:{control:`inline-radio`,options:[`flotomate`,`illustrated`],description:"`flotomate` = info line; anything else = `MNoData`."},size:{control:`inline-radio`,options:[void 0,`small`],description:"Attr: `small` = `h5` heading."},message:{control:!1,description:`Message text (flotomate type).`,table:{category:`Slots`}},action:{control:!1,description:`Call to action under the message (flotomate type).`,table:{category:`Slots`}},default:{control:!1,description:"Content passed to `MNoData` (other types).",table:{category:`Slots`}}},args:{type:`flotomate`,size:void 0},render:e=>({components:{FlotoNoData:i},setup:()=>({args:e}),template:`
      <div class="sb-frame flex flex-col" style="width:560px; min-height:220px">
        <FlotoNoData v-bind="args" />
      </div>`}),parameters:{docs:{description:{component:'Empty state for lists, panels and pickers. The default `flotomate` type is a\ncompact info line (message slot + optional action slot); any other `type`\nrenders the library\'s illustrated `MNoData`. `size="small"` uses an `h5`.\n\nUse it when a request succeeded with no rows; for failures use `FlotoLoadError`.'}}}},c={},l={args:{size:`small`}},u={render:()=>({template:`
      <div class="sb-frame flex flex-col" style="width:560px; min-height:220px">
        <FlotoNoData>
          <template #message>No incidents match “VPN” in Finance</template>
          <template #action>
            <div class="flex justify-center mt-3"><MButton>Create Incident</MButton></div>
          </template>
        </FlotoNoData>
      </div>`})},d={args:{type:`illustrated`}},f=o(s,`FlotoNoData`,{only:[`size`]}),p=[`Playground`,`Small`,`CustomMessageAndAction`,`Illustrated`,`AllVariants`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{ args: { size: 'small' } }`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => ({
    template: \`
      <div class="sb-frame flex flex-col" style="width:560px; min-height:220px">
        <FlotoNoData>
          <template #message>No incidents match “VPN” in Finance</template>
          <template #action>
            <div class="flex justify-center mt-3"><MButton>Create Incident</MButton></div>
          </template>
        </FlotoNoData>
      </div>\`,
  }),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{ args: { type: 'illustrated' } }`,...d.parameters?.docs?.source},description:{story:"Any non-`flotomate` type renders the illustrated `MNoData`.",...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoNoData', { only: ['size'] })`,...f.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...f.parameters?.docs?.description}}}}))();export{f as AllVariants,u as CustomMessageAndAction,d as Illustrated,c as Playground,l as Small,p as __namedExportsOrder,s as default};