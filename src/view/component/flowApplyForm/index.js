// 用于维护申请流程动态表单的引入，键名需要和PC端输入的对应
import {lazy,useRef,forwardRef,useImperativeHandle} from 'react';

// export default DynamicComponent = {
//     LeaveApplication:lazy(() => import('../../component/flowApplyForm/LeaveApplication'))
// }

const LeaveApplicationComponent = lazy(() => import('../../component/flowApplyForm/LeaveApplication'));


  // 动态组件
  export default DynamicComponentLoader =forwardRef( (props,ref)=> {
    const ComponentRef = useRef(null);
    const getRuturnData = async()=>{
      
      console.log(9999);
      console.log('动态组件数据88',await ComponentRef.current.returnData());
    }
  
  
  
    // 将ref绑定到组件的某个属性上
    // 这里绑定到childFunction
    useImperativeHandle(ref, () => ({
      getRuturnData,
    }));
  
    const Component = DynamicComponent[props.address];
    if (Component) {
      // return <Component ref={ComponentRef} />;
      return <LeaveApplicationComponent ref={ComponentRef} />;
    }
    return null;
  })