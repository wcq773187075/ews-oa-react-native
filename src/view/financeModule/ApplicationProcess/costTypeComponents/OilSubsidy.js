// 住宿
import Toast from 'react-native-toast-hybrid';

import {
  View,
  ScrollView,
} from 'react-native';
import { getDictValueList, getDictLabel } from '../../../../request/api/dict';
import {
  useState,
  useRef,
  useEffect,
  forwardRef,
  useImperativeHandle,
} from 'react';

import FormSelectItem from '../components/FormSelectItem';
import DetailItem from '../../../component/formDesigner/components/DetailItem';
import { useRoute } from '@react-navigation/native';
import UploadFileView from '../../../component/formDesigner/components/UploadFileView';
import { getFileUrl } from '../../Util/conmmonUtils';
import AddInvoiceComponent from '../components/AddInvoiceComponent';
import InvoiceView from '../components/InvoiceView';

export default OilSubsidy = forwardRef((props, ref) => {
  const [pageType, setPageType] = useState(''); // add edit detail 也可自定义
  const [formValue, setFormValue] = useState({
    invoiceInformation: [],
  });



  // 回显info/编辑edit
  const [infoData, setInfoData] = useState({
    fileList: [],
    date: undefined, //日期
    reason: '', //请假事由
  });





  /**
   * 表单校验
   */
  const validateForm = async () => {
    let pass = true;

    // 金额
    if (!formValue.amount) {
      Toast.error('请填写金额');

      return false;
    }

    // 日期
    if (!formValue.costDate) {
      Toast.error('请选择日期');

      return false;
    }




    return pass;
  };
  /**
   * 组织一下详情展示数据，把中文和值转换为键值对形式，如果有字典值类似的要回显中文
   */
  const handleDetailData = () => {
    let result = [
      {
        label: '金额',
        value: formValue['amount'],
        show: false, //另类展示，和别的展示不一样
      },
      {
        label: '日期',
        value: formValue['costDate'],
      },
      {
        label: '消费事由',
        value: formValue['reason'] || '',
      },
    ];

    return result;
  };

  /**
   * 获取表单处理后的数据
   */
  const handleFormData = () => {
    let params = {
      formData: {
        ...formValue,
      },
      detailData: [...handleDetailData()],
    };

    return params;
  };

  /**
   * 回显编辑数据
   */
  const initEditData = editData => {
    setFormValue(pre => {
      return { ...editData };
    });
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
    if (pageType == 'add') {
      setInfoData(formData);
    } else if (pageType == 'edit' || pageType == 'detail') {
      initEditData(formData);
    }
  };

  const [DictOptions, setDictOptions] = useState({
    leaveTypeOptions: [],
    urgencyDegreeDict: [],
  });

  /**
   * 初始化页面，根据路由参数请求处理数据
   */
  const initDict = async () => {
    const dictValueList = await getDictValueList([
      'leaveType',
      'urgencyDegree',
    ]);
    dictValueList['leaveType'].forEach(item => {
      item.label = item.name;
    });
    setDictOptions({
      ...DictOptions,
      leaveTypeOptions: dictValueList['leaveType'],
      urgencyDegreeDict: dictValueList['urgencyDegree'],
    });
  };

  /**
   * 初始化页面，根据路由参数请求处理数据
   */
  const init = async () => {
    initDict();
  };

  /**
   * 选择人员返回页面时，获取人员数据
   */
  useEffect(() => {
    // 页面初始化
    // init();
  }, []);

  const route = useRoute();
  useEffect(() => {
    // 如果从选择城市页面回来,则处理城市数据
    if (route.params && route.params.type == 'CitySelectPage') {
      setFormValue({ ...formValue, ['costCity']: route.params.data });
    }
  }, [route.params]);

  // 暴露的方法
  // 将ref绑定到组件的某个属性上
  useImperativeHandle(ref, () => ({
    returnData,
    initData,
  }));

  if (pageType == 'detail') {
    return (
      <View>
        {(formValue.invoices && formValue.invoices.length > 0) && <InvoiceView
          label={'发票:'}
          value={formValue.invoices}
        ></InvoiceView>
        }
        <View style={{ backgroundColor: 'white', paddingHorizontal: 15 }}>

          <DetailItem title="费用金额：" detail={formValue.amount + '元'}></DetailItem>
          <DetailItem title="费用日期：" detail={formValue.costDate}></DetailItem>
          <DetailItem title="出发地：" detail={formValue.from}></DetailItem>
          <DetailItem title="目的地：" detail={formValue.to}></DetailItem>
          <DetailItem title="里程数：" detail={formValue.far + "公里"}></DetailItem>
          <DetailItem title="消费事由：" detail={formValue.reason}></DetailItem>
          <UploadFileView
            type="detail"
            detailTitle={'附件：'}
            detailTitleStyle={{ color: '#666', fontSize: 14 }}
            data={getFileUrl(formValue.files)}></UploadFileView>
          <DetailItem title="敏感说明：" detail={formValue.sensitiveInstructions}></DetailItem>
        </View>

      </View>
    );
  }

  if (pageType == 'add' || pageType == 'edit') {
    return (
      <ScrollView style={(flex = 1)}>
        {/* <TouchableOpacity
          onPress={() => {
            console.log(isDisableAmount());
          }}>
          <Text>测试表单数据</Text>
        </TouchableOpacity> */}

        <View>
          <FormSelectItem
            itemData={[{ name: '已有发票', value: 'invoice' }, { name: '待开发票', value: 'willInvoice' }, { name: '无需发票', value: 'noInvoice' }]}
            data={formValue.invoiceWay}
            disabled={pageType == 'detail' ? true : false}
            hasMultiple={false}
            items={[{ name: '已有发票', value: 'invoice' }, { name: '待开发票', value: 'willInvoice' }, { name: '无需发票', value: 'noInvoice' }]}
            label={'发票类型'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'SelectSingleChoice'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setFormValue(pre => {
                return { ...pre, invoiceWay: text };
              });
            }}
          />
          {formValue.invoiceWay == 'invoice' && <FormSelectItem
            itemData={{}}
            data={formValue.invoices}
            disabled={pageType == 'detail' ? true : false}
            hasMultiple={false}
            items={[]}
            label={'发票'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'AddInvoice'}
            require={false}
            spliteLine={true}
            onChangeText={text => {
              console.log("rrrrrrrrrrrrr", text)
              let amount = text.reduce((pre, now) => {
                return Number(pre) + Number(now?.totalAmount ?? 0);
            }, 0)
             amount = Number(amount.toFixed(2));
              setFormValue(pre => {
                return { ...pre, invoices: text,amount:amount};
              });
            }}
          />
          }
          <FormSelectItem
            itemData={{}}
            data={formValue['amount']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'金额'}
            rightLabel={'元'}
            placeholder={'请输入'}
            type={'Number'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setFormValue(pre => {
                return { ...pre, amount: text };
              });
            }}
          />
          {/* 日期 */}
          <FormSelectItem
            itemData={{}}
            data={formValue['costDate']}
            disabled={pageType == 'detail' ? true : false}
            hasMultiple={false}
            items={[]}
            label={'开始日期'}
            placeholder={'请选择'}
            rightLabel={''}
            type={'DatePicker'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setFormValue(pre => {
                return { ...pre, costDate: text };
              });
            }}
          />

<FormSelectItem
            itemData={{}}
            data={formValue['from']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'出发地'}
            placeholder={'请输入'}
            type={'Text'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setFormValue(pre => {
                return { ...pre, from: text };
              });
            }}
          />
          <FormSelectItem
            itemData={{}}
            data={formValue['to']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'目的地'}

            placeholder={'请输入'}
            type={'Text'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setFormValue(pre => {
                return { ...pre, to: text };
              });
            }}
          />
<FormSelectItem
            itemData={{}}
            data={formValue['far']}
            disabled={false}
            hasMultiple={false}
            items={[]}
            label={'里程数'}
            rightLabel={'公里'}
            placeholder={'请输入'}
            type={'Number'}
            require={true}
            spliteLine={true}
            onChangeText={text => {
              setFormValue(pre => {
                return { ...pre, far: text };
              });
            }}
          />

          {/* 间隔 */}
          <View style={{ height: 10 }}></View>
          <FormSelectItem
            itemData={{}}
            data={formValue['reason']}
            disabled={pageType == 'detail' ? true : false}
            hasMultiple={false}
            items={[]}
            label={'消费事由'}
            placeholder={'请输入'}
            rightLabel={''}
            type={'TextArea'}
            require={false}
            spliteLine={true}
            onChangeText={text => {
              setFormValue(pre => {
                return { ...pre, reason: text };
              });
            }}
          />
          <View style={{ height: 10 }}></View>
           <FormSelectItem
            itemData={{}}
            data={formValue['sensitiveInstructions']}
            disabled={pageType == 'detail' ? true : false}
            hasMultiple={false}
            items={[]}
            label={'敏感说明'}
            placeholder={'请输入'}
            rightLabel={''}
            type={'TextArea'}
            require={false}
            spliteLine={true}
            onChangeText={text => {
              setFormValue(pre => {
                return { ...pre, sensitiveInstructions: text };
              });
            }}
          />
          <View style={{ height: 10 }}></View>

          <FormSelectItem
              itemData={{}}
              data={formValue['files']}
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
                setFormValue({...formValue, ['files']: text});
              }}
            />

        </View>
      </ScrollView>
    );
  }
});
