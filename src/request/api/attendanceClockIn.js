import {apiUpLoad,apiGet,apiPost} from '../../request/http';
const Api =  {
    ApplyList :'flow/process/applyList',
}

export function getApplyList() {
    return apiPost(Api.ApplyList)
}
