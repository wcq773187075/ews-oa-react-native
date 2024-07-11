import {apiGet,apiPost} from '../../../request/http';
const Api =  {
    CityTree :'oa/china/city/getFilterTree',
}


// 获取城市树
export function getChinaCity(data) {
    return apiPost(Api.CityTree,data)
}

