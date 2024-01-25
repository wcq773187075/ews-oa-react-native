import {apiUpLoad,apiGet,apiPost} from '../../request/http';
const Api =  {
    ProcessDefRecord :'oa/mobile/flow/process/getProcessDefRecord',
    GetProcess :'oa/mobile/flow/process/getProcess',
    InitiateProcess : 'oa/mobile/flow/processInstance/initiateProcess',
    GetStartForm :'oa/mobile/flow/process/getStartForm',

}

/**
 * 获得审批流程
 * @param procDefId 流程id
 * @returns 
 */
export function getProcessDefRecord(processId) {
    return apiGet(Api.ProcessDefRecord+ '/' + processId)
}

// 获取流程数据
export function getProcess(category) {
    return apiGet(Api.GetProcess + '/' + category)
}

// 发起流程
export function initiateProcess(data) {
    console.log('请求的书数据，',data);
    return apiPost(Api.InitiateProcess,data)
}
// 获取异步组件地址
export function getStartForm(id) {
    return apiGet(Api.GetStartForm + '/' + id)
}