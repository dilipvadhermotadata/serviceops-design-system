import{n as e}from"./rolldown-runtime-DAXXjFlN.js";import{n as t,t as n}from"./runtime-DMGRmVmg.js";import{At as r,X as i,t as a}from"./vue.esm-bundler-DNBgFaE9.js";import{Lo as o,Ro as s,es as ee,ts as te}from"./modulesStore-C-GhMfZ8.js";import{n as c,t as l}from"./datetime-LGIVeXIk.js";import{l as u,n as d}from"./ticket-BiK8bbtM.js";import{C as f,T as p}from"./ticket-api-Bd_B7dqr.js";import{dr as m,fr as h,n as g,os as _,ss as ne,t as re,us as ie}from"./iframe-Be0r8N0f.js";import{r as ae,t as oe}from"./AutoVariants-CdN6_Ohk.js";import{i as se,n as ce,r as v,t as y}from"./crud-zMZ_JGl9.js";import{n as b,t as x}from"./keys-DVuBR6aH.js";var S,C=e((()=>{h(),re(),h(),S=g(m)})),w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;e((()=>{n(),a(),ee(),C(),s(),f(),d(),c(),ie(),v(),ae(),x(),t(),{expect:w,fn:T,userEvent:E,within:D,waitFor:O}=__STORYBOOK_MODULE_TEST__,k=[{key:`name`,name:`ID`,width:`110px`,sortable:!0},{key:`subject`,name:`Subject`,minWidth:`260px`,sortable:!0},{key:`requester`,name:`Requester`,width:`160px`},{key:`priorityId`,name:`Priority`,width:`120px`,sortable:!0},{key:`statusId`,name:`Status`,width:`130px`},{key:`createdAt`,name:`Created`,width:`170px`,sortable:!0},{key:`actions`,name:`Actions`,width:`100px`,resizable:!1}],A=e=>{let t=te(),n=t.preference.pageSize;t.preference.pageSize=e,i(()=>t.preference.pageSize=n)},j=(e,t)=>e.find(e=>e.id===t)||{},M=(e=y,t={})=>({method:`post`,url:/\/request\/search\/byqual/,response:se(e),...t}),N=5e3,P=[{method:`post`,url:/^\/?request$/,response:e=>{let t=JSON.parse(e.data||`{}`);return N+=1,{...ce(1)[0],...t,id:N,name:`INC-${N}`,statusId:1,createdTime:Date.now()}}},{method:`patch`,url:/\/request\/\d+/,response:e=>{let t=+e.url.split(`/`).pop();return{...y.find(e=>e.id===t),...JSON.parse(e.data||`{}`),id:t}}},{method:`delete`,url:/\/request\/\d+/,response:{}}],F=e=>(t,n,r)=>p(`request`,e?.value,t,n,r),I=e=>o.post(`/request`,{subject:e.subject,priorityId:e.priorityId,requesterName:e.requester}).then(u),L=e=>o.patch(`/request/${e.id}`,{subject:e.subject,priorityId:e.priorityId}).then(u),R=e=>o.delete(`/request/${e.id}`),z=`
<div style="height: 620px; display: flex; flex-direction: column">
  <FlotoCrudContainer
    ref="crudRef"
    v-bind="args"
    :fetch-fn="fetchFn"
    :create-fn="createFn"
    :update-fn="updateFn"
    :delete-fn="deleteFn"
    :columns="args.columns"
    :default-item="{ priorityId: 2 }"
    @items-received="args.onItemsReceived"
    @submitted="args.onSubmitted"
    @selection-change="args.onSelectionChange"
  >
    <template #add-controls="{ create, refreshList }">
      <div class="flex items-center justify-between mb-2">
        <div style="width: 380px">
          <FlotoSearchBar module-name="request" only-keywords :allow-save-search="false" @change="(e) => { search = e; refreshList() }" />
        </div>
        <MButton id="add-request-btn" @click="create()">Add Request</MButton>
      </div>
    </template>

    <template #form-header="{ item }">{{ item.id ? 'Edit ' + item.name : 'Add Request' }}</template>
    <template #form-items="{ item }">
      <FlotoFormItem v-model="item.subject" label="Subject" rules="required" placeholder="Short summary of the issue" id="subject-input" />
      <FlotoFormItem v-model="item.priorityId" label="Priority">
        <FlotoPriorityPicker v-model="item.priorityId" as-input />
      </FlotoFormItem>
    </template>
    <template #form-actions="{ submit, cancel, item, processing }">
      <MButton id="form-submit-btn" class="mr-2" :loading="processing" @click="submit">{{ item.id ? 'Update' : 'Add' }}</MButton>
      <MButton variant="default" @click="cancel">Cancel</MButton>
    </template>

    <template #name="{ item }">
      <td><span class="resource-name-pill">{{ item.name }}</span></td>
    </template>
    <template #subject="{ item, edit }">
      <td class="text-ellipsis"><FlotoAnchorLink @click="edit">{{ item.subject }}</FlotoAnchorLink></td>
    </template>
    <template #requester="{ item }">
      <td class="text-ellipsis">{{ item.requester }}</td>
    </template>
    <template #priorityId="{ item }">
      <td><FlotoPill dot :color="priority(item.priorityId).colourCode" :label="priority(item.priorityId).name" /></td>
    </template>
    <template #statusId="{ item }">
      <td><FlotoPill background :color="status(item.statusId).colourCode" :label="status(item.statusId).name" /></td>
    </template>
    <template #createdAt="{ item }">
      <td class="text-ellipsis">{{ datetime(item.createdAt) }}</td>
    </template>
    <template #actions="{ item, edit, remove }">
      <td>
        <div class="flex items-center">
          <MTooltip>
            <template #trigger>
              <MButton variant="transparent" class="small-icon-button" :aria-label="'Edit ' + item.name" @click="edit">
                <MIcon name="pencil" size="lg" />
              </MButton>
            </template>
            Edit
          </MTooltip>
          <FlotoDeleteBtn only-icon size="lg" :message="'Delete ' + item.name + '?'" @confirm="remove" />
        </div>
      </td>
    </template>
  </FlotoCrudContainer>
</div>`,B={title:`App Components/Data/Crud Container`,component:S,parameters:{layout:`padded`,mockApi:[M(),...P]},argTypes:{asTable:{control:`boolean`,description:"Render rows as a resizable table driven by `columns`."},columns:{control:`object`,description:"`{ key, name, width?, minWidth?, sortable?, resizable?, align?, class? }[]`"},paging:{control:`boolean`,description:`Page-by-page (true) or append/load-more (false).`},perPage:{control:`number`,description:"Fixed page size (defaults to the user preference `pageSize`). Setting it hides the pagination bar."},defaultSort:{control:`text`,description:"Initial sort key, `-` prefix for descending (e.g. `-createdAt`)."},selectable:{control:`boolean`,description:`Adds a checkbox column + bulk-action bar.`},maxAllowedSelection:{control:`number`},scrollable:{control:`boolean`,description:"Wrap the list in its own `FlotoScrollView`."},usePadding:{control:`boolean`},immediate:{control:`boolean`,description:`Fetch on mount.`},showNoData:{control:`boolean`},hideTableHeaders:{control:`boolean`},tableMinHeight:{control:`number`},prependNewItem:{control:`boolean`,description:`Created items go to the top instead of the bottom.`},resourceName:{control:`text`,description:`Noun in the pagination total ("1-10 of 42 requests").`},sortable:{control:`boolean`,description:"Drag-reorder rows (needs `bulkUpdateFn`)."},descendingSorting:{control:`boolean`},formWidth:{control:`text`},messageSize:{control:`text`},skeleton:{control:`text`,description:`Loader skeleton type.`},itemKeyProp:{control:`text`},page:{control:`number`},restoreThroughRefresh:{control:`boolean`},allowKeyboardNavigation:{control:`boolean`},selectedDisabled:{control:`boolean`},defaultSelected:{control:`object`},defaultSelectedItemIds:{control:`object`},moduleName:{control:`text`},allAvailableColumns:{control:`object`},fetchFn:{control:!1,description:"`(limit, offset, sortedColumn) => Promise<{ items, total }>` — required."},createFn:{control:!1,description:"`(item) => Promise<item>`"},updateFn:{control:!1,description:"`(item) => Promise<item>`"},deleteFn:{control:!1,description:"`(item) => Promise`"},getFn:{control:!1,description:`Loads the full item before editing.`},bulkUpdateFn:{control:!1},defaultItem:{control:!1},onItemsReceived:{action:`items-received`,table:{category:`Events`}},onSubmitted:{action:`submitted`,table:{category:`Events`}},onSelectionChange:{action:`selection-change`,table:{category:`Events`}},"select-item":{table:{category:`Events`},control:!1,description:`Single row selected.`},"form-hide":{table:{category:`Events`},control:!1},"drag-start":{table:{category:`Events`},control:!1},"drag-end":{table:{category:`Events`},control:!1},"add-controls":{table:{category:`Slots`},control:!1,description:"Toolbar above the list: `{ create, refreshList, items, … }`"},"<columnKey>":{table:{category:`Slots`},control:!1,description:"One per column (as-table): `{ item, edit, remove, update, index }` → render a `<td>`."},"form-header":{table:{category:`Slots`},control:!1},"form-items":{table:{category:`Slots`},control:!1,description:"`{ item }` — fields of the drawer form."},"form-actions":{table:{category:`Slots`},control:!1,description:"`{ submit, cancel, item, processing }`"},item:{table:{category:`Slots`},control:!1,description:"Row renderer when not `as-table`."},"bulk-actions":{table:{category:`Slots`},control:!1},"no-data":{table:{category:`Slots`},control:!1},error:{table:{category:`Slots`},control:!1,description:"`{ error, refresh }`"},pagination:{table:{category:`Slots`},control:!1}},args:{asTable:!0,columns:k,paging:!0,prependNewItem:!0,resourceName:`requests`,onItemsReceived:T(),onSubmitted:T(),onSelectionChange:T()},render:e=>({setup(){A(10);let t=r(null);return{args:e,search:t,fetchFn:F(t),createFn:I,updateFn:L,deleteFn:R,datetime:l,priority:e=>j(_,e),status:e=>j(ne,e)}},template:z})},V=e=>e.querySelectorAll(`table.item-list-table > tbody > tr`),H={play:async({canvasElement:e,args:t})=>{let n=D(e);await O(()=>w(n.getByText(`INC-1000`)).toBeVisible()),await w(V(e).length).toBe(10),await w(t.onItemsReceived).toHaveBeenCalled()}},U={args:{defaultSort:`subject`},play:async({canvasElement:e})=>{let t=D(e);await O(()=>w(V(e).length).toBe(10));let n=V(e)[0].textContent,r=t.getByText(`Subject`).closest(`td`);await E.click(r.querySelector(`.cursor-pointer`)||r.querySelector(`svg, i`)),await O(()=>w(V(e)[0]?.textContent).not.toBe(n));let i=window.__sbRequestLog.filter(e=>e.params?.sort_by);await w(i.at(-1).params.sort_by).toMatch(/subject/)}},W={play:async({canvasElement:e})=>{let t=D(e);await O(()=>w(t.getByText(`INC-1000`)).toBeVisible());let n=e.querySelector(`.ant-pagination-item-2, [title="2"]`);await E.click(n),await O(()=>w(t.getByText(`INC-1010`)).toBeVisible()),await w(t.queryByText(`INC-1000`)).toBeNull()}},G={play:async({canvasElement:e})=>{let t=D(e);await O(()=>w(t.getByText(`INC-1000`)).toBeVisible());let n=e.querySelector(`.search-param-selector input, input.search-param-selector`);await E.type(n,`VPN`),await b(n),await O(()=>w(V(e).length).toBe(2)),await w(t.getAllByText(/VPN disconnects/).length).toBe(2)}},K={args:{selectable:!0},play:async({canvasElement:e,args:t})=>{await O(()=>w(V(e).length).toBe(10));let n=V(e)[0].querySelector(`input[type="checkbox"]`);await E.click(n),await O(()=>w(t.onSelectionChange).toHaveBeenCalled()),await O(()=>w(D(e).getByText(/Total 1 records selected/)).toBeVisible())}},q={parameters:{mockApi:[M([])]},play:async({canvasElement:e})=>{await O(()=>w(e.querySelector(`table`)).toBeTruthy()),await O(()=>w(V(e).length).toBe(0))}},J={parameters:{mockApi:[M(y,{delay:600*1e3})]}},Y={name:`Error`,parameters:{mockApi:[{method:`post`,url:/\/request\/search\/byqual/,status:500,response:{userMessage:`Internal server error`}}]},play:async({canvasElement:e})=>{let t=D(e);await O(()=>w(t.getByRole(`button`,{name:/reload/i})).toBeVisible())}},X={play:async({canvasElement:e,args:t})=>{let n=D(e),r=D(document.body);await O(()=>w(n.getByText(`INC-1000`)).toBeVisible()),await E.click(n.getByRole(`button`,{name:`Add Request`}));let i=await O(()=>{let e=document.querySelector(`.ant-drawer-open .ant-drawer-content`);return w(e).toBeTruthy(),e});await O(()=>w(D(i).getByText(`Add Request`)).toBeVisible()),await E.click(D(i).getByRole(`button`,{name:`Add`})),await O(()=>w(i.querySelector(`.ant-form-item-explain-error, .ant-form-item-has-error`)).toBeTruthy());let a=i.querySelector(`input`);await E.type(a,`Laptop overheating during video calls`),await E.click(D(i).getByRole(`button`,{name:`Add`})),await O(()=>w(t.onSubmitted).toHaveBeenCalled()),await O(()=>w(n.getByText(`Laptop overheating during video calls`)).toBeVisible()),await O(()=>w(document.querySelector(`.ant-drawer-open`)).toBeNull()),await E.click(n.getByRole(`button`,{name:/Edit INC-1000/})),await O(()=>w(r.getByText(`Edit INC-1000`)).toBeVisible())}},Z={args:{asTable:!1},render:e=>({setup:()=>(A(5),{args:e,fetchFn:F(),priority:e=>j(_,e),datetime:l}),template:`
      <div style="height: 560px; display: flex; flex-direction: column">
        <FlotoCrudContainer v-bind="args" :fetch-fn="fetchFn">
          <template #item="{ item }">
            <div class="flex items-center justify-between p-3 mb-2 rounded border border-solid border-neutral-lighter">
              <div class="min-w-0">
                <span class="resource-name-pill">{{ item.name }}</span>
                <span class="ml-2">{{ item.subject }}</span>
                <div class="text-neutral-light md-text-xs mt-1">{{ item.requester }} · {{ datetime(item.createdAt) }}</div>
              </div>
              <FlotoPill dot :color="priority(item.priorityId).colourCode" :label="priority(item.priorityId).name" />
            </div>
          </template>
        </FlotoCrudContainer>
      </div>`}),play:async({canvasElement:e})=>{await O(()=>w(D(e).getByText(`INC-1004`)).toBeVisible())}},Q=oe(B,`FlotoCrudContainer`,{only:[`asTable`,`selectable`,`scrollable`,`showNoData`],max:4}),$=[`Playground`,`Sorting`,`Paging`,`Search`,`Selectable`,`Empty`,`Loading`,`LoadError`,`CreateAndEdit`,`CardList`,`AllVariants`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    await waitFor(() => expect(canvas.getByText('INC-1000')).toBeVisible())
    await expect(rows(canvasElement).length).toBe(10)
    await expect(args.onItemsReceived).toHaveBeenCalled()
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: { defaultSort: 'subject' },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await waitFor(() => expect(rows(canvasElement).length).toBe(10))
    const firstAsc = rows(canvasElement)[0].textContent
    const subjectHeader = canvas.getByText('Subject').closest('td')
    await userEvent.click(subjectHeader.querySelector('.cursor-pointer') || subjectHeader.querySelector('svg, i'))
    await waitFor(() => expect(rows(canvasElement)[0]?.textContent).not.toBe(firstAsc))
    const sorted = window.__sbRequestLog.filter((r) => r.params?.sort_by)
    await expect(sorted.at(-1).params.sort_by).toMatch(/subject/)
  },
}`,...U.parameters?.docs?.source},description:{story:"Clicking a sortable header re-fetches with `sort_by` and toggles direction.",...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await waitFor(() => expect(canvas.getByText('INC-1000')).toBeVisible())
    const page2 = canvasElement.querySelector('.ant-pagination-item-2, [title="2"]')
    await userEvent.click(page2)
    await waitFor(() => expect(canvas.getByText('INC-1010')).toBeVisible())
    await expect(canvas.queryByText('INC-1000')).toBeNull()
  },
}`,...W.parameters?.docs?.source},description:{story:`Page 2 requests offset=10; the footer shows "11-20 of 42".`,...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await waitFor(() => expect(canvas.getByText('INC-1000')).toBeVisible())
    const input = canvasElement.querySelector('.search-param-selector input, input.search-param-selector')
    await userEvent.type(input, 'VPN')
    await pressEnter(input)
    await waitFor(() => expect(rows(canvasElement).length).toBe(2))
    await expect(canvas.getAllByText(/VPN disconnects/).length).toBe(2)
  },
}`,...G.parameters?.docs?.source},description:{story:"Keyword search through `FlotoSearchBar` → re-fetch with a `keywordSet` qualification.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: { selectable: true },
  play: async ({ canvasElement, args }) => {
    await waitFor(() => expect(rows(canvasElement).length).toBe(10))
    const box = rows(canvasElement)[0].querySelector('input[type="checkbox"]')
    await userEvent.click(box)
    await waitFor(() => expect(args.onSelectionChange).toHaveBeenCalled())
    await waitFor(() => expect(within(canvasElement).getByText(/Total 1 records selected/)).toBeVisible())
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  parameters: { mockApi: [searchRoute([])] },
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(canvasElement.querySelector('table')).toBeTruthy())
    await waitFor(() => expect(rows(canvasElement).length).toBe(0))
  },
}`,...q.parameters?.docs?.source},description:{story:"Server returned no rows — the container renders `FlotoNoData`.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  parameters: { mockApi: [searchRoute(REQUEST_ROWS, { delay: 10 * 60 * 1000 })] },
}`,...J.parameters?.docs?.source},description:{story:`Request never resolves — skeleton loader stays up.`,...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  name: "Error",
  parameters: {
    mockApi: [{ method: 'post', url: /\\/request\\/search\\/byqual/, status: 500, response: { userMessage: 'Internal server error' } }],
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await waitFor(() => expect(canvas.getByRole('button', { name: /reload/i })).toBeVisible())
  },
}`,...Y.parameters?.docs?.source},description:{story:"500 from the server — `FlotoLoadError` with a Reload button.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)
    const body = within(document.body)
    await waitFor(() => expect(canvas.getByText('INC-1000')).toBeVisible())

    await userEvent.click(canvas.getByRole('button', { name: 'Add Request' }))
    const drawer = await waitFor(() => {
      const el = document.querySelector('.ant-drawer-open .ant-drawer-content')
      expect(el).toBeTruthy()
      return el
    })
    await waitFor(() => expect(within(drawer).getByText('Add Request')).toBeVisible())

    // Submitting empty shows the required-field error
    await userEvent.click(within(drawer).getByRole('button', { name: 'Add' }))
    await waitFor(() => expect(drawer.querySelector('.ant-form-item-explain-error, .ant-form-item-has-error')).toBeTruthy())

    const subject = drawer.querySelector('input')
    await userEvent.type(subject, 'Laptop overheating during video calls')
    await userEvent.click(within(drawer).getByRole('button', { name: 'Add' }))

    await waitFor(() => expect(args.onSubmitted).toHaveBeenCalled())
    await waitFor(() => expect(canvas.getByText('Laptop overheating during video calls')).toBeVisible())
    await waitFor(() => expect(document.querySelector('.ant-drawer-open')).toBeNull())

    // Edit the first row through its pencil action
    await userEvent.click(canvas.getByRole('button', { name: /Edit INC-1000/ }))
    await waitFor(() => expect(body.getByText('Edit INC-1000')).toBeVisible())
  },
}`,...X.parameters?.docs?.source},description:{story:`Full flow: Add Request → validate → fill → submit → new row prepended; then edit it.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: { asTable: false },
  render: (args) => ({
    setup: () => (usePageSize(5), { args, fetchFn: fetchRequests(), priority: (id) => byId(PRIORITIES, id), datetime }),
    template: \`
      <div style="height: 560px; display: flex; flex-direction: column">
        <FlotoCrudContainer v-bind="args" :fetch-fn="fetchFn">
          <template #item="{ item }">
            <div class="flex items-center justify-between p-3 mb-2 rounded border border-solid border-neutral-lighter">
              <div class="min-w-0">
                <span class="resource-name-pill">{{ item.name }}</span>
                <span class="ml-2">{{ item.subject }}</span>
                <div class="text-neutral-light md-text-xs mt-1">{{ item.requester }} · {{ datetime(item.createdAt) }}</div>
              </div>
              <FlotoPill dot :color="priority(item.priorityId).colourCode" :label="priority(item.priorityId).name" />
            </div>
          </template>
        </FlotoCrudContainer>
      </div>\`,
  }),
  play: async ({ canvasElement }) => {
    await waitFor(() => expect(within(canvasElement).getByText('INC-1004')).toBeVisible())
  },
}`,...Z.parameters?.docs?.source},description:{story:"Without `as-table` each row comes from the `#item` slot (card list).",...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`autoVariants(meta, 'FlotoCrudContainer', {
  only: ['asTable', 'selectable', 'scrollable', 'showNoData'],
  max: 4,
})`,...Q.parameters?.docs?.source},description:{story:`Every variant this component offers, with how often the product uses each one.`,...Q.parameters?.docs?.description}}}}))();export{Q as AllVariants,Z as CardList,X as CreateAndEdit,q as Empty,Y as LoadError,J as Loading,W as Paging,H as Playground,G as Search,K as Selectable,U as Sorting,$ as __namedExportsOrder,B as default};