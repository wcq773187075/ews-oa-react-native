import {apiUpLoad,apiGet,apiPost} from '../../request/http';
const Api =  {
    ApplyList :'flow/process/applyList',
}

// 获取应用列表
export function getApplyList() {
    return apiPost(Api.ApplyList)
}


