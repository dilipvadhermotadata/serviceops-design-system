import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{A as r,N as i,t as a}from"./vue.esm-bundler-DNBgFaE9.js";import{i as o,n as s,o as c,t as l}from"./List-BMsdxhhd.js";import{n as u,t as d}from"./iframe-Be0r8N0f.js";import{H as f,U as p}from"./suggested-BHE8RDF5.js";import{n as m,t as h}from"./VariantSheet-D-YiejSQ.js";import{a as g,n as _,r as v,t as y}from"./data-display-DyI5DX1W.js";import{n as b,t as x}from"./Tag-BEMv8B9E.js";var S,C,w,T=e((()=>{l(),d(),l(),S=u(c),C=u(o),w=u(s)})),E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;e((()=>{n(),a(),m(),p(),T(),b(),g(),t(),{expect:E,userEvent:D,within:O,waitFor:k}=__STORYBOOK_MODULE_TEST__,A={title:`Components/List`,component:S,subcomponents:{MListItem:C,MListItemMeta:w},argTypes:{data:{control:`object`,description:`Rows (required)`},bordered:{control:`boolean`,table:{defaultValue:{summary:`false`}}},split:{control:`boolean`,description:`Divider between rows`,table:{defaultValue:{summary:`false`}}},itemLayout:{control:`inline-radio`,options:[`horizontal`,`vertical`],table:{defaultValue:{summary:`horizontal`}}},pagination:{control:`object`,description:"`false` or Ant pagination config (`{ pageSize }`)",table:{defaultValue:{summary:`false`}}},paginationPosition:{control:`inline-radio`,options:[void 0,`top`,`bottom`,`both`]},grid:{control:`object`,description:"Ant grid config, e.g. `{ gutter: 16, column: 3 }`"},rowKey:{control:!1,description:"Row key function. Default: `item.key || item.id`"},locale:{control:!1,description:"Declared as String; Ant expects `{ emptyText }`"},loading:{control:`boolean`,description:"Falls through to Ant `loading` (not a declared prop)"},item:{control:!1,description:"Row renderer, receives `{ item }`",table:{category:`Slots`}},header:{control:!1,table:{category:`Slots`}},footer:{control:!1,table:{category:`Slots`}},loadMore:{control:!1,table:{category:`Slots`}}},args:{data:v.slice(0,4),bordered:!0,split:!0,itemLayout:`horizontal`,pagination:!1,loading:!1},render:e=>({components:{MList:S,MListItem:C,MListItemMeta:w,MTag:x},setup:()=>({args:e,STATUS_TAG:_}),template:`
      <div style="width:620px">
        <MList v-bind="args">
          <template #item="{ item }">
            <MListItem>
              <MListItemMeta>
                <template #title><a href="javascript:;">{{ item.displayName }}</a> · {{ item.subject }}</template>
                {{ item.requester }} · {{ item.group }} · {{ item.createdAt }}
              </MListItemMeta>
              <template #actions>
                <MTag :closable="false" :variant="STATUS_TAG[item.status]">{{ item.status }}</MTag>
              </template>
            </MListItem>
          </template>
        </MList>
      </div>`}),parameters:{docs:{description:{component:"A simple vertical list of homogeneous items — recent tickets, technicians,\nattachments. Rows are rendered through the `#item` slot (`{ item }`) using\n`MListItem` + `MListItemMeta`. For sortable/filterable columns use `MTable`\n(or `FlotoCrudContainer`) instead.\n\nNote: `split` has no default, so rows have **no dividers** unless `split` is set."}}}},j={},M={render:()=>({components:{MList:S,MListItem:C,MListItemMeta:w},setup:()=>({agents:y.slice(0,4)}),template:`
      <div style="width:560px">
        <MList :data="agents" split>
          <template #header><b>Technicians — Service Desk</b></template>
          <template #item="{ item }">
            <MListItem>
              <MListItemMeta :avatar-src="item.avatar">
                <template #title>{{ item.name }}</template>
                {{ item.role }} · {{ item.group }}
              </MListItemMeta>
              <template #actions>
                <a href="javascript:;">Assign</a>
                <a href="javascript:;">Profile</a>
              </template>
            </MListItem>
          </template>
        </MList>
      </div>`})},N={render:()=>({components:{MList:S,MListItem:C,MListItemMeta:w},setup:()=>({rows:v.slice(0,2),agents:y}),template:`
      <div style="width:620px">
        <MList :data="rows" item-layout="vertical" split bordered>
          <template #item="{ item }">
            <MListItem>
              <MListItemMeta :avatar-src="agents[0].avatar">
                <template #title><a href="javascript:;">{{ item.displayName }}: {{ item.subject }}</a></template>
                Reported by {{ item.requester }} · {{ item.createdAt }}
              </MListItemMeta>
              Users across the {{ item.group }} queue reported this issue. Initial triage shows it started after the latest patch cycle.
              <template #actions>
                <span><MIcon name="message-square" size="sm" /> 4</span>
                <span><MIcon name="paperclip" size="sm" /> 2</span>
              </template>
              <template #extraContent>
                <div style="width:120px;height:72px;background:#eef2f6;border-radius:4px;display:flex;align-items:center;justify-content:center"><MIcon name="image" size="2x" /></div>
              </template>
            </MListItem>
          </template>
        </MList>
      </div>`})},P={args:{loading:!0}},F={args:{data:[]}},I={render:()=>({components:{MList:S,MListItem:C},setup:()=>({files:[`vpn-client-log.txt (24 KB)`,`screenshot-error.png (310 KB)`,`event-viewer-export.evtx (1.2 MB)`].map((e,t)=>({id:t,name:e}))}),template:`
      <div style="width:420px">
        <MList :data="files" bordered split>
          <template #header><b>Attachments</b></template>
          <template #item="{ item }">
            <MListItem><MIcon name="paperclip" size="sm" style="margin-inline-end:8px" />{{ item.name }}</MListItem>
          </template>
          <template #footer><a href="javascript:;">Download all</a></template>
        </MList>
      </div>`})},L={render:()=>({components:{MList:S,MListItem:C},setup:()=>({agents:y}),template:`
      <div style="width:640px">
        <MList :data="agents" :grid="{ gutter: 12, column: 3 }">
          <template #item="{ item }">
            <MListItem>
              <MCard :body-style="{ padding: '12px' }">
                <div style="display:flex;gap:8px;align-items:center">
                  <MAvatar :size="32" :src="item.avatar" :alt="item.name" />
                  <div><div style="font-weight:500">{{ item.name }}</div><small class="text-neutral">{{ item.group }}</small></div>
                </div>
              </MCard>
            </MListItem>
          </template>
        </MList>
      </div>`})},R={args:{data:v,pagination:{pageSize:3,size:`small`}},play:async({canvasElement:e})=>{let t=O(e);await k(()=>E(t.getByText(/INC-1042/)).toBeVisible()),await D.click(e.querySelector(`.ant-pagination-item-2`)),await k(()=>E(t.getByText(/INC-1045/)).toBeVisible()),await E(t.queryByText(/INC-1042/)).toBeNull()}},z=y.slice(0,3).map(e=>({id:e.id,title:e.name,description:e.role})),B=r({inheritAttrs:!1,setup:(e,{attrs:t})=>()=>i(S,{data:z,...t},{item:({item:e})=>i(C,null,()=>i(w,{title:e.title,description:e.description}))})}),V=h({component:B,name:`MList`,wrap:f(280),sections:[{prop:`bordered`,default:`false`,values:[!1,!0]},{prop:`split`,hint:`divider between rows`,default:`true`,values:[!0,!1]},{prop:`itemLayout`,default:`horizontal`,values:[`horizontal`,`vertical`]},{title:`pagination`,items:[{label:`pagination (2 per page)`,props:{pagination:{pageSize:2,size:`small`}}}]}]}),H=[`Playground`,`WithAvatarAndActions`,`Vertical`,`Loading`,`Empty`,`HeaderAndFooter`,`GridLayout`,`Paginated`,`AllVariants`],j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MList, MListItem, MListItemMeta },
    setup: () => ({ agents: AGENTS.slice(0, 4) }),
    template: \`
      <div style="width:560px">
        <MList :data="agents" split>
          <template #header><b>Technicians — Service Desk</b></template>
          <template #item="{ item }">
            <MListItem>
              <MListItemMeta :avatar-src="item.avatar">
                <template #title>{{ item.name }}</template>
                {{ item.role }} · {{ item.group }}
              </MListItemMeta>
              <template #actions>
                <a href="javascript:;">Assign</a>
                <a href="javascript:;">Profile</a>
              </template>
            </MListItem>
          </template>
        </MList>
      </div>\`,
  }),
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MList, MListItem, MListItemMeta },
    setup: () => ({ rows: TICKETS.slice(0, 2), agents: AGENTS }),
    template: \`
      <div style="width:620px">
        <MList :data="rows" item-layout="vertical" split bordered>
          <template #item="{ item }">
            <MListItem>
              <MListItemMeta :avatar-src="agents[0].avatar">
                <template #title><a href="javascript:;">{{ item.displayName }}: {{ item.subject }}</a></template>
                Reported by {{ item.requester }} · {{ item.createdAt }}
              </MListItemMeta>
              Users across the {{ item.group }} queue reported this issue. Initial triage shows it started after the latest patch cycle.
              <template #actions>
                <span><MIcon name="message-square" size="sm" /> 4</span>
                <span><MIcon name="paperclip" size="sm" /> 2</span>
              </template>
              <template #extraContent>
                <div style="width:120px;height:72px;background:#eef2f6;border-radius:4px;display:flex;align-items:center;justify-content:center"><MIcon name="image" size="2x" /></div>
              </template>
            </MListItem>
          </template>
        </MList>
      </div>\`,
  }),
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{ args: { loading: true } }`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{ args: { data: [] } }`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MList, MListItem },
    setup: () => ({ files: ['vpn-client-log.txt (24 KB)', 'screenshot-error.png (310 KB)', 'event-viewer-export.evtx (1.2 MB)'].map((name, id) => ({ id, name })) }),
    template: \`
      <div style="width:420px">
        <MList :data="files" bordered split>
          <template #header><b>Attachments</b></template>
          <template #item="{ item }">
            <MListItem><MIcon name="paperclip" size="sm" style="margin-inline-end:8px" />{{ item.name }}</MListItem>
          </template>
          <template #footer><a href="javascript:;">Download all</a></template>
        </MList>
      </div>\`,
  }),
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => ({
    components: { MList, MListItem },
    setup: () => ({ agents: AGENTS }),
    template: \`
      <div style="width:640px">
        <MList :data="agents" :grid="{ gutter: 12, column: 3 }">
          <template #item="{ item }">
            <MListItem>
              <MCard :body-style="{ padding: '12px' }">
                <div style="display:flex;gap:8px;align-items:center">
                  <MAvatar :size="32" :src="item.avatar" :alt="item.name" />
                  <div><div style="font-weight:500">{{ item.name }}</div><small class="text-neutral">{{ item.group }}</small></div>
                </div>
              </MCard>
            </MListItem>
          </template>
        </MList>
      </div>\`,
  }),
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: { data: TICKETS, pagination: { pageSize: 3, size: 'small' } },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await waitFor(() => expect(canvas.getByText(/INC-1042/)).toBeVisible())
    await userEvent.click(canvasElement.querySelector('.ant-pagination-item-2'))
    await waitFor(() => expect(canvas.getByText(/INC-1045/)).toBeVisible())
    await expect(canvas.queryByText(/INC-1042/)).toBeNull()
  },
}`,...R.parameters?.docs?.source},description:{story:`Interaction: pagination moves to page 2 and shows the next rows.`,...R.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`allVariants({
  component: VsList,
  name: 'MList',
  wrap: box(280),
  sections: [
    { prop: 'bordered', default: 'false', values: [false, true] },
    { prop: 'split', hint: 'divider between rows', default: 'true', values: [true, false] },
    { prop: 'itemLayout', default: 'horizontal', values: ['horizontal', 'vertical'] },
    { title: 'pagination', items: [{ label: 'pagination (2 per page)', props: { pagination: { pageSize: 2, size: 'small' } } }] },
  ],
})`,...V.parameters?.docs?.source},description:{story:`Bordered, layout, split and pagination, with product usage.`,...V.parameters?.docs?.description}}}}))();export{V as AllVariants,F as Empty,L as GridLayout,I as HeaderAndFooter,P as Loading,R as Paginated,j as Playground,N as Vertical,M as WithAvatarAndActions,H as __namedExportsOrder,A as default};