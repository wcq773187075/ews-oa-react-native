import {apiUpLoad,apiGet,apiPost} from '../../request/http';
const Api =  {
    List :'flow/processInstance/myProcess',
}

// 获取考勤管理
export function getManagementList(data) {
    return apiPost(Api.List,data)
}


