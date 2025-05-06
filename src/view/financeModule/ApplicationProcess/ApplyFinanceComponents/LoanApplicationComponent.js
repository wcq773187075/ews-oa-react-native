// 表单——个人借款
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
import { parseISO, isAfter} from 'date-fns';
import { getFileUrl } from '../../Util/conmmonUtils';
import { apiPost } from '../../../../request/http';

export default LoanApplicationComponent = forwardRef((props, ref) => {
  const [pageType, setPageType] = useState(''); // add edit detail 也可自定义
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
  const [formData, setTheFormData] = useState({
    borrower: '', //借款人id
    borrowerName: '', //借款人名字
    borrowTime: '', //借款日期
    returnTime: '', //还款日期
    amount: '', //还款金额
    receiveAccountId: '', //收款信息
    receiveAccountTitle: '', //收款信息名称回显
    loanReason: '', //借款事由
    remark: '', //描述
    files: '', //附件说明
  });

  // 获取借款人信息
  const getUser = async () => {
    const userInfoDetail = await Storage.get('userInfo');
    setTheFormData(pre => {
      console.log(userInfoDetail.username);
      return {
        ...pre,
        borrower: userInfoDetail.id,
        borrowerName: userInfoDetail.username,
      };
    });
  };

  useEffect(() => {
    getUser();
    getCompanyList();
  }, []);

  /**
   * 表单校验
   */
  const validateForm = async () => {
    let pass = true;

    // 借款日期
    if (!formData.borrowTime) {
      Toast.error('请选择借款日期');
      return false;
    }
    // 还款日期
    if (!formData.returnTime) {
      Toast.error('请选择还款日期');
      return false;
    }

    // 借款日期不能大于还款日期
    const start = parseISO(formData.borrowTime);
    const end = parseISO(formData.returnTime);
    if (isAfter(start, end)) {
      Toast.error('借款日期不能大于还款日期');
      return false;
    }

    // 借款金额
    if (!formData.amount) {
      Toast.error('请输入借款金额');
      return false;
    }
    // 收款信息
    if (!formData.receiveAccountId) {
      Toast.error('请选择收款信息');
      return false;
    }

    // 借款事由
    if (!formData.loanReason) {
      Toast.error('请输入借款事由');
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
    console.log(6666,JSON.stringify(formData));
    
    params.borrower = JSON.stringify([params.borrower])
    console.log(6666,JSON.stringify(params));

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
      let data = {...pre, ...formData}
      // if(data.borrower){
      //   data.borrower = JSON.parse(data.borrower)[0]
      // }
      return data;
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
            title="公司名"
            detail={formData.companyName}></DetailItem>
        <DetailItem
            title="标题(用途)"
            detail={formData.title}></DetailItem>
          <DetailItem
            title="借款人"
            detail={formData.borrowerName}></DetailItem>
          <DetailItem
            title="借款日期"
            detail={formData.borrowTime}></DetailItem>
          <DetailItem
            title="还款日期"
            detail={formData.returnTime}></DetailItem>
          <DetailItem title="借款金额" detail={parseFloat(formData.amount).toFixed(2)+'元'}></DetailItem>
          <DetailItem
            title="收款信息"
            detail={formData.receiveAccountTitle}></DetailItem>
       
          <DetailItem title="描述" detail={formData.remark}></DetailItem>
          <UploadFileView
            type="detail"
            detailTitle={'说明附件'}
            detailTitleStyle={{color: '#666', fontSize: 14}}
            data={getFileUrl(formData.files)}></UploadFileView>
        </View>
      </View>
    );
  } else if (pageType == 'add') {
    return (
      <View>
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
          {/* <FormSelectItem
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
          /> */}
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
        <View>
          {/* 借款人 */}
          <FormSelectItem
            itemData={{}}
            data={formData['borrowerName']}
            disabled={true}
            hasMultiple={false}
            items={[]}
            label={'借款人'}
            placeholder={'请输入'}
            rightLabel={''}
            type={'Text'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              // setTheFormData({...formData, ['borrowerName']: text});
            }}
          />
          {/* 借款日期 */}
          <FormSelectItem
            itemData={{}}
            data={formData['borrowTime']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'借款日期'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'DatePicker'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setTheFormData(pre => {
                return {...pre, borrowTime: text};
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
          {/* 借款金额 */}
          <FormSelectItem
            itemData={{}}
            data={formData['amount']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'借款金额'}
            rightLabel={'元'}
            placeholder={'请输入'}
            type={'Number'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setTheFormData(pre => {
                return {...pre, amount: text};
              });
            }}
          />

          <FormSelectItem
            itemData={{fieldDef: {name: '收款信息'}}}
            data={{
              receiveAccountId: formData.receiveAccountId,
              receiveAccountTitle: formData.receiveAccountTitle,
            }}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'收款信息'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'PaymentInformation'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setTheFormData(pre => {
                return {
                  ...pre,
                  receiveAccountId: text.receiveAccountId,
                  receiveAccountTitle: text.receiveAccountTitle,
                };
              });
            }}
          />
          <FormSelectItem
            itemData={{}}
            data={formData['loanReason']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'借款事由'}
            placeholder={'请输入'}
            rightLabel={''}
            type={'TextArea'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setTheFormData({...formData, ['loanReason']: text});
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
              data={formData['files']}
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
                setTheFormData({...formData, ['files']: text});
              }}
            />
          </View>
        </View>
      </View>
    );
  }
});
