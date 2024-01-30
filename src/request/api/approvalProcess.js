import {apiUpLoad,apiGet,apiPost} from '../../request/http';
const Api =  {
    ProcessDefRecord :'flow/process/getProcessDefRecord',
    GetProcess :'flow/process/getProcess',
    InitiateProcess : 'flow/processInstance/initiateProcess',
    GetStartForm :'flow/process/getStartForm',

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