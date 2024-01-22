// 通用选择人员
import {apiUpLoad,apiGet,apiPost} from '../../request/http';
const Api =  {
    TreeCombo : 'oa/user/department/treeCombo'
}


/**
 * @description 获取用户树
 */
export function oaUserTreeCombo() {
    return apiPost(Api.TreeCombo)
}

