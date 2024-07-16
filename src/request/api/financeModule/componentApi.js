import {apiGet,apiPost} from '../../../request/http';
const Api =  {
    CityTree :'oa/china/city/getFilterTree',
    CostType :'oa/cost/type/getLevelTree',
}


// 获取城市树
export function getChinaCity(data) {
    return apiPost(Api.CityTree,data)
}

// 获取费用类型
export function getCostTypeList(data) {
    return apiPost(Api.CostType,data)
}


