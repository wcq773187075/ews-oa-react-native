// 财务申请页面里的动态表单
// 用于维护申请流程动态表单的引入，键名需要和PC端输入的对应
import { ca } from 'date-fns/locale';
import {lazy, useRef, forwardRef, useImperativeHandle, useState} from 'react';
import Storage from "../../../../Storage";

// 引入动态表单start
// 差旅报销
const TravelReimbursementComponent = lazy(() =>
  import('./TravelReimbursementComponent'),
);
// 日常报销
const DailyReimburseComponent = lazy(() =>
  import('./DailyReimburseComponent'),
);
// 日常报销
const PayComponent = lazy(() =>
  import('./PayComponent'),
);

// 个人借款
const LoanApplicationComponent = lazy(() =>
  import('./LoanApplicationComponent'),
);

// 还款申请
const RepayApplicationComponent = lazy(() =>
  import('./RepayApplicationComponent'),
);


// 引入动态表单end

// 动态组件
export default DynamicFinanceComponentLoader = forwardRef((props, ref) => {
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

  const toInitData =  async(formData, pageType='add') => {
    if(ComponentRef.current &&ComponentRef.current.initData){

      if(pageType=='add'){
        const userInfoDetail= await Storage.get('userInfo');
        formData.reimburseUserId=userInfoDetail.id;
        formData.reimburseUserTitle=userInfoDetail.name;
      }
    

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
    case 'TravelReimbursementComponent'://差旅报销
      return <TravelReimbursementComponent route={props.route} ref={ComponentRef}/>;
    case 'PayComponent'://付款
    return <PayComponent route={props.route} ref={ComponentRef}/>;
    case 'DailyReimburseComponent'://日常报销
      return <DailyReimburseComponent route={props.route} ref={ComponentRef}/>;
    case 'LoanApplicationComponent'://个人借款
      return <LoanApplicationComponent route={props.route} ref={ComponentRef}/>;
    case 'RepayApplicationComponent'://还款申请
      return <RepayApplicationComponent route={props.route} ref={ComponentRef}/>;
    
    default:
      return null;
  }
});
