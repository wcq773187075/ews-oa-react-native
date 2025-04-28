import {apiGet,apiPost} from '../../../request/http';
const Api =  {
    CityTree :'oa/china/city/getFilterTree',
    // CostType :'oa/cost/type/getLevelTree',
    CostType :'oa/cost/type/getTree/filters',
    ParentName:'oa/cost/type/parent/names?costCode=',
    AmountComputeRule :'oa/finance/cost/standard/getCityCostStandard?',
    PayRecord :'oa/pay/record/list',
    PersonalCostNotice :'oa/personal/cost_record/list',
    AddPersonalCostNotice :'oa/personal/cost_record/add',
    DeletePersonalCostNotice :'oa/personal/cost_record/delete',
    UpdatePersonalCostNotice :'oa/personal/cost_record/update',
    UpdatePersonalCostNotices :'oa/personal/cost_record/batch_update_mobile',
    RepayCount :'oa/loan/application/repay/count',//还款统计
    RepayCountDetail :'oa/loan/application/repay/count/detail?processInstanceId=',//还款统计详情
}

// 随手记删除
export function deletePersonalCostNotice(data) {
    return apiPost(Api.DeletePersonalCostNotice,data)
}

// 随手记新增
export function addPersonalCostNotice(data) {
    return apiPost(Api.AddPersonalCostNotice,data)
}

// 随手记编辑
export function updatePersonalCostNotice(data) {
    return apiPost(Api.UpdatePersonalCostNotice,data)
}

// 随手记批量编辑
export function updatePersonalCostNotices(datas) {
    return apiPost(Api.UpdatePersonalCostNotices,datas)
}

// 随手记列表页
export function getPersonalCostNotice(data) {
    return apiPost(Api.PersonalCostNotice,data)
}

// 获取当前审批流程的支付记录（可能多次支付）
export function getPayRecords(data) {
    return apiPost(Api.PayRecord,data)
}


// 获取城市树
export function getChinaCity(data) {
    return apiPost(Api.CityTree,data)
}

// 获取费用类型
export function getCostTypeList(data) {
    return apiPost(Api.CostType,data)
}
export function getParentNames(costCode){
    return  apiGet(Api.ParentName+costCode);
}

// 获取费用计算规则
export function getAmountComputeRules(costCode, cityId, INITIATOR) {
    if(INITIATOR){
        return apiGet(Api.AmountComputeRule+`costCode=${costCode}&cityId=${cityId}&INITIATOR=${INITIATOR}`)
    }else{
        return apiGet(Api.AmountComputeRule+`costCode=${costCode}&cityId=${cityId}`)
    }
}

// 我的还款统计
export function getMyRepayCount() {
    return apiGet(Api.RepayCount)
}

// 我的还款统计单条数据详情
export function getMyRepayCountDetailByProcessInstanceId(processInstanceId) {
    return apiGet(Api.RepayCountDetail+processInstanceId)
}


