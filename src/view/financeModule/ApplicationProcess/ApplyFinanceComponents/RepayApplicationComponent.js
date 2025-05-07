// 表单——还款申请
import FormSelectItem from '../components/FormSelectItem';
import React, {
  forwardRef,
  useState,
  useEffect,
  useImperativeHandle,
} from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import Toast from 'react-native-toast-hybrid';
import DetailItem from '../../../component/formDesigner/components/DetailItem';
import UploadFileView from '../../../component/formDesigner/components/UploadFileView';
import Storage from '../../../../Storage';
import {parseISO, isAfter} from 'date-fns';
import {getFileUrl} from '../../Util/conmmonUtils';
import { getMyRepayCount } from '../../../../request/api/financeModule/componentApi';
import { useRoute } from '@react-navigation/native';
import { apiPost } from '../../../../request/http';

export default RepayApplicationComponent = forwardRef((props, ref) => {
  const route = useRoute();

    const [companyList, setCompanyList] = useState([]);
  
    // 初始化公司名称
    const getCompanyList = async () => {
      const res = await apiPost('oa/invoice/list', {
        page: 1,
        size: 999,
      });
      if (res.data.success) {
        setCompanyList(
          res.data.data.result.map(item => {
            return {
              name: item.unitName,
              value: item.id,
            };
          }),
        );
      } else {
        Toast.error(res.data.msg);
      }
    };
  const [pageType, setPageType] = useState(''); // add edit detail 也可自定义

  const [formData, setTheFormData] = useState({
    relateInstanceId: '', //借款单号
    relateInstanceName: '', //借款单号
    returnAmount: '', //还款金额
    file: '', //附件说明
    returnTime: '', //还款日期
    remark: '', //描述
  });

  // 我的所有借款
  const [loanList, setLoanList] = useState([]);

  // 获取我的未结清借款（拿的借款统计的接口，里面有）
  const getStatic = async()=>{
    const res = await getMyRepayCount()
    if(res.data.success){
      if(res.data.data && res.data.data.unrepayList && res.data.data.unrepayList.length){
        setLoanList(res.data.data.unrepayList.map(item=>{
          return {
            name:item.loanReason,
            value:item.processInstanceId,
          }
        }))
      }
      
    }else{
      Toast.error(res.data.msg)
    }
  }

  // 获取借款人信息
  const getUser = async () => {
    const userInfoDetail = await Storage.get('userInfo');
    setTheFormData(pre => {
      return {
        ...pre,
        borrower: userInfoDetail.id,
        borrowerName: userInfoDetail.username,
      };
    });
  };

  useEffect(() => {
    getUser();
    getStatic()
    getCompanyList();
  }, []);

  useEffect(() => {
    // 如果是从发起还款页面来的
    if (route.params.pageFrom == 'MyLoan') {
      setTheFormData(pre => {
        return {...pre, relateInstanceId: route.params.data.processInstanceId,returnAmount:route.params.data.unrepay};
      });
    }
  }, [route]);

  /**
   * 表单校验
   */
  const validateForm = async () => {
    let pass = true;

    
    // 还款日期
    if (!formData.returnTime) {
      Toast.error('请选择还款日期');
      return false;
    }


    // 还款金额
    if (!formData.returnAmount) {
      Toast.error('请输入还款金额');
      return false;
    }


    return pass;
  };

  /**
   * 获取表单处理后的数据
   */
  const handleFormData = () => {
    let params = {
      ...formData,
    };

    return params;
  };

  /**
   * 该方法是必须暴露出来，外部组件可以调取该方法获取表单数据
   * @param validate 是否校验表单，默认是true
   */
  const returnData = async (validate = true) => {
    // 如果不校验，直接返回form数据
    if (!validate) {
      return handleFormData();
    }
    const pass = await validateForm();

    if (!pass) {
      return false;
    }
    return handleFormData();
  };

  /**
   * 该方法是必须暴露出来
   * @param formData 流程中的processVars中的数据
   * @param pageType 页面状态
   */
  const initData = (formData, pageType = 'add') => {
    setPageType(pageType);
    setTheFormData(pre => {
      return {...pre, ...formData};
    });
  };

  // 暴露的方法
  // 将ref绑定到组件的某个属性上
  useImperativeHandle(ref, () => ({
    returnData,
    initData,
  }));

  if (pageType == 'detail') {
    return (
      <View style={{}}>
        <View style={{backgroundColor: 'white', paddingHorizontal: 15}}>
          <DetailItem
            title="公司名称"
            detail={formData.companyName}></DetailItem>
            <DetailItem
            title="关联申请"
            detail={formData.relateInstanceName}></DetailItem>
              <DetailItem
            title="还款人"
            detail={formData.reimburseUserTitle}></DetailItem>
             <DetailItem
            title="还款日期"
            detail={formData.returnTime}></DetailItem>
          <DetailItem
            title="还款金额"
            detail={parseFloat(formData.returnAmount).toFixed(2)+'元'}></DetailItem>

          <DetailItem title="备注" detail={formData.remark}></DetailItem>
          <UploadFileView
            type="detail"
            detailTitle={'说明附件'}
            detailTitleStyle={{color: '#666', fontSize: 14}}
            data={getFileUrl(formData.file)}></UploadFileView>
        </View>
      </View>
    );
  } else if (pageType == 'add') {
    return (
      <View>
        <View>
          {/* <TouchableOpacity onPress={()=>{console.log(JSON.stringify(formData));
          }}><Text>测试</Text></TouchableOpacity> */}
          {/* 关联借款 */}
          <FormSelectItem
            itemData={{}}
            data={formData['companyId']}
            disabled={false}
            hasMultiple={false}
            items={companyList}
            label={'公司名称'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'SelectSingleChoice'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              console.log('公司数据', text);
              setTheFormData(pre => {
                return {...pre, ['companyId']: text};
              });
              // 再把公司名称的中文名存起来，详情的时候就不用查了
              let company = companyList.find(item => {
                return item.value == text;
              });
              if (company) {
                setTheFormData(pre => {
                  return {...pre, ['companyName']: company.name};
                });
              }
            }}
          />
          <FormSelectItem
            itemData={{fieldDef: {name: '关联申请'}}}
            data={{
              relateInstanceId: formData.relateInstanceId,
              relateInstanceName: formData.relateInstanceName,
            }}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'关联申请'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'ApprovalForm'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setTheFormData(pre => {
                return {
                  ...pre,
                  relateInstanceId: text.relateInstanceId,
                  relateInstanceName: text.relateInstanceName,
                };
              });
            }}
          />
          <FormSelectItem
            itemData={{}}
            data={formData['title']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'申请标题'}
            placeholder={'请输入'}
            rightLabel={''}
            type={'Text'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setTheFormData({...formData, ['title']: text});
            }}
          />


        <FormSelectItem
            itemData={{}}
            data={formData['relateInstanceId']}
            disabled={false}
            hasMultiple={false}
            items={loanList}
            label={'关联借款'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'SelectSingleChoice'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setTheFormData(pre => {
                return {...pre, relateInstanceId: text};
              });
            }}
          />
          {/* 还款日期 */}
          <FormSelectItem
            itemData={{}}
            data={formData['returnTime']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'还款日期'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'DatePicker'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setTheFormData(pre => {
                return {...pre, returnTime: text};
              });
            }}
          />
          {/* 还款金额 */}
          <FormSelectItem
            itemData={{}}
            data={formData['returnAmount']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'还款金额'}
            rightLabel={'元'}
            placeholder={'请输入'}
            type={'Number'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setTheFormData(pre => {
                return {...pre, returnAmount: text,amount:text};
              });
            }}
          />

          <View style={{height: 10}}></View>
          <FormSelectItem
            itemData={{}}
            data={formData['remark']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'描述'}
            placeholder={'请输入'}
            rightLabel={''}
            type={'TextArea'}
            require={false}
            spliteLine={true}
            onChangeText={text => {
              setTheFormData({...formData, ['remark']: text});
            }}
          />
          <View style={{marginVertical: 10}}>
            <FormSelectItem
              itemData={{}}
              data={formData['file']}
              disabled={false}
              hasMultiple={false}
              items={[]}
              label={'说明附件'}
              placeholder={'请输入'}
              rightLabel={''}
              type={'Uploader'}
              require={true}
              spliteLine={true}
              onChangeText={text => {
                setTheFormData({...formData, ['file']: text});
              }}
            />
          </View>
        </View>
      </View>
    );
  }
});
