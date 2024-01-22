// 用于维护申请流程动态表单的引入，键名需要和PC端输入的对应
import {lazy} from 'react';

export default DynamicComponent = {
    LeaveApplication:lazy(() => import('../../component/flowApplyForm/LeaveApplication'))
}