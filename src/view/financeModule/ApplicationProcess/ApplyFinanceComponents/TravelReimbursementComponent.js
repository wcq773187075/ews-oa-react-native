// 表单——差旅报销
import FormSelectItem from '../components/FormSelectItem';
import React, {
  forwardRef,
  useState,
  useEffect,
  useImperativeHandle,
} from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { apiPost } from '../../../../request/http';
import Toast from 'react-native-toast-hybrid';
import DetailItem from '../../../component/formDesigner/components/DetailItem';
import UploadFileView from '../../../component/formDesigner/components/UploadFileView';
import { getFileUrl } from '../../Util/conmmonUtils';

export default FormUse = forwardRef((props, ref) => {
  const [pageType, setPageType] = useState(''); // add edit detail 也可自定义

  const [formData, setTheFormData] = useState({
    relateInstanceId: '', //关联出差申请
    relateInstanceName: '', //关联出差申请回显
    companyName: '', //公司名称
    companyId: '', //公司名称
    reimburseUserId: '', //报销人
    reimburseUserTitle: '', //报销人名称
    receiveAccountId: '', //收款信息
    receiveAccountTitle: '', //收款信息名称回显
    remark: '', //描述
    files: '', //附件说明
    consumptionDetailsInfo: [], //消费明细
  });
  const [companyList, setCompanyList] = useState([]);
  const route = useRoute();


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

  useEffect(() => {
    getCompanyList();
  }, []);

  /**
   * 表单校验
   */
  const validateForm = async () => {
    let pass = true;
    // 公司名称
    if (!formData.companyId) {
      Toast.error('请选择公司名称');
      return false;
    }

    // 关联申请
    // if (!formData.relateInstanceId) {
    //   Toast.error('请选择关联申请');
    //   return false;
    // }

    // 申请标题
    if (!formData.title) {
      Toast.error('请输入申请标题');
      return false;
    }

    // 收款信息
    if (!formData.reimburseUserId) {
      Toast.error('请选择报销人');
      return false;
    }
    // 收款信息
    if (!formData.receiveAccountId) {
      Toast.error('请选择收款信息');
      return false;
    }

    // 费用明细
    if (
      !formData.consumptionDetailsInfo ||
      formData.consumptionDetailsInfo.length == 0
    ) {
      Toast.error('请添加费用明细');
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
  const initData = (formDataNew, pageType = 'add') => {
    console.log('动态组件接到数据', JSON.stringify(formDataNew));
    console.log('动态组件接到数据类型', pageType);
    setPageType(pageType);
    setTheFormData(formDataNew);
    console.log(formData)


    console.log("xsdfsdfsdfsdfsdfs", pageType);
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
        <View style={{ backgroundColor: 'white', paddingHorizontal: 15 }}>
          <DetailItem
            title="公司名称"
            detail={formData.companyName}></DetailItem>
          <DetailItem
            title="关联申请"
            detail={formData.relateInstanceName}></DetailItem>
          <DetailItem title="申请标题" detail={formData.title}></DetailItem>
          <DetailItem
            title="报销人"
            detail={formData.reimburseUserTitle}></DetailItem>
          <DetailItem
            title="收款信息"
            detail={formData.receiveAccountTitle}></DetailItem>
          <DetailItem title="描述" detail={formData.remark}></DetailItem>
          <UploadFileView
            type="detail"
            detailTitle={'说明附件'}
            detailTitleStyle={{ color: '#666', fontSize: 14 }}
            data={getFileUrl(formData.files)}></UploadFileView>
        </View>
        {/* 费用明细 */}
        <View style={{ height: 10, backgroundColor: '#f1f1f1' }}></View>
        <FormSelectItem
          itemData={{ pageState: 'detail' }}
          data={formData.consumptionDetailsInfo}
          disabled={false}
          hasMultiple={false}
          items={[]}
          label={'费用明细'}
          placeholder={'请输入'}
          rightLabel={''}
          type={'CostDetails'}
          require={true}
          spliteLine={true}
        />
      </View>
    );
  } else if (pageType == 'add') {
    return (
      <View>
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
                return { ...pre, ['companyId']: text };
              });
              // 再把公司名称的中文名存起来，详情的时候就不用查了
              let company = companyList.find(item => {
                return item.value == text;
              });
              if (company) {
                setTheFormData(pre => {
                  return { ...pre, ['companyName']: company.name };
                });
              }
            }}
          />
          <FormSelectItem
            itemData={{ fieldDef: { name: '关联申请' } }}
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
            category={'ccsq'}
            type={'ApprovalForm'}
            require={false}
            spliteLine={true}
            onChangeText={text => {
              console.log("xxxxxxxxx44", text)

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
              console.log("xxxxxxxxx1", text)
              setTheFormData({ ...formData, ['title']: text });
            }}
          />
          {formData.reimburseUserId && <FormSelectItem
            itemData={{}}
            data={{
              reimburseUserIds: [formData.reimburseUserId],
              reimburseUserTitles: [formData.reimburseUserTitle],
            }}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'报销人'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'SelectPerson'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              console.log("xxxxxxxxx2", text)
              setTheFormData(pre => {
                return {
                  ...pre,
                  reimburseUserId: text.reimburseUserIds && text.reimburseUserIds.length > 0 ? text.reimburseUserIds[0] : '',
                  reimburseUserTitle: text.reimburseUserTitles && text.reimburseUserTitles.length > 0 ? text.reimburseUserTitles[0] : '',
                };
              });
            }}
          />
          }
          <FormSelectItem
            itemData={{ fieldDef: { name: '收款信息' } }}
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
              console.log("xxxxxxxxx3", text)
              if (text.receiveAccountId) {
                setTheFormData(pre => {
                  return {
                    ...pre,
                    receiveAccountId: text.receiveAccountId,
                    receiveAccountTitle: text.receiveAccountTitle,
                  };
                });
              }

            }}
          />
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
              console.log("xxxxxxxxx4", text)
              setTheFormData({ ...formData, ['remark']: text });
            }}
          />
          <View style={{ marginVertical: 10 }}>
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
                console.log("xxxxxxxxx5", text)
                setTheFormData({ ...formData, ['files']: text });
              }}
            />
          </View>

          {/* 费用明细 */}
          <FormSelectItem
            itemData={{ pageState: 'add', type: 'chailv-01' }}
            data={formData['consumptionDetailsInfo']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'费用明细'}
            placeholder={'请输入'}
            rightLabel={''}
            type={'CostDetails'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              console.log("xxxxxxxxx6", text)
              setTheFormData(pre => {
                return { ...pre, ['consumptionDetailsInfo']: text };
              });
            }}
          />
        </View>
      </View>
    );
  }
});
