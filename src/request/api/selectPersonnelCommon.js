// 通用选择人员
import {apiUpLoad,apiGet,apiPost} from '../../request/http';
const Api =  {
    TreeCombo : 'oa/user/department/treeCombo',
    deptCombo:'/oa/mobile/deptartment/children'
}


/**
 * @description 获取用户树
 */
export function oaUserTreeCombo() {
    return apiPost(Api.TreeCombo)
}

/**
 * @description 获取部门树
 */
export function oaDeptTreeCombo(id){
    return apiGet(Api.deptCombo,{id:id})
}
export function oaDeptTreeComboByTitle(title){
    return apiGet(Api.deptCombo,{title:title})
}
