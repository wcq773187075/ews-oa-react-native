// 工时-参与项目和新增
import {apiUpLoad,apiGet,apiPost} from '../../request/http';
const Api =  {
    AllContract : 'oa/workhour/project/contracts',
    AddProject:'oa/workhour/project/batch/add'
}



/**
 * @description 获取所有合同
 */
export function getAllContract(params){
    return apiPost(Api.AllContract,params)
}

/**
 * @description 添加项目
 */
export function handleAddProject(params){
    return apiPost(Api.AddProject,params)
}




// /**
//  * @description 获取用户树
//  */
// export function oaUserTreeCombo() {
//     return apiPost(Api.TreeCombo)
// }
