import {apiGet,apiPost} from '../../../request/http';
const Api =  {
    CityTree :'oa/china/city/getFilterTree',
    CostType :'oa/cost/type/getLevelTree',
    AmountComputeRule :'oa/finance/cost/standard/getCityCostStandard?',
}


// 获取城市树
export function getChinaCity(data) {
    return apiPost(Api.CityTree,data)
}

// 获取费用类型
export function getCostTypeList(data) {
    return apiPost(Api.CostType,data)
}

// 获取费用计算规则
export function getAmountComputeRules(costCode, cityId, INITIATOR) {
    if(INITIATOR){
        return apiGet(Api.AmountComputeRule+`costCode=${costCode}&cityId=${cityId}&INITIATOR=${INITIATOR}`)
    }else{
        return apiGet(Api.AmountComputeRule+`costCode=${costCode}&cityId=${cityId}`)
    }
}


