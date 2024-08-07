// 消费类型页面里的动态表单
// 用于维护申请流程动态表单的引入，键名需要和PC端输入的对应
import {lazy, useRef, forwardRef, useImperativeHandle, useState} from 'react';

// 引入动态表单start
// 补助-差旅
const TravelAllowanceComponent = lazy(() =>
  import('./TravelAllowance'),
);
// 住宿
const StayComponent = lazy(() =>
  import('./Stay'),
);


// 引入动态表单end

// 动态组件
export default DynamicCostTypeComponentLoader = forwardRef((props, ref) => {
  const ComponentRef = useRef(null);
  // 获取动态组件的表单数据
  const getRuturnData = async () => {
    if(ComponentRef.current){
      const data = await ComponentRef.current.returnData();
      return data
    }else{
      return false
    }
    
  };

  const toInitData =  (formData, pageType='add') => {
    if(ComponentRef.current &&ComponentRef.current.initData){
      ComponentRef.current.initData(formData, pageType);
      return true
    }else{
      return false
    }
    
  };

  // 将ref绑定到组件的某个属性上
  useImperativeHandle(ref, () => ({
    getRuturnData,
    toInitData,
  }));


  switch (props.relateMobileFormPath) {
    case 'TravelAllowance'://补助-差旅
      return <TravelAllowanceComponent route={props.route} ref={ComponentRef} consumptionTypeInfo={props.consumptionTypeInfo}/>;
    case 'Stay'://住宿
      return <StayComponent route={props.route} ref={ComponentRef} consumptionTypeInfo={props.consumptionTypeInfo}/>;
    default:
      return null;
  }
});
