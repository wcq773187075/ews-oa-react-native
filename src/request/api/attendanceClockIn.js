import {apiUpLoad,apiGet,apiPost} from '../../request/http';
const Api =  {
    ApplyList :'oa/mobile/flow/process/applyList',
}

// 获取应用列表
export function getApplyList(requestList) {
    return apiPost(Api.ApplyList,requestList)
}


