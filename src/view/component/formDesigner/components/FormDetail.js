import {forwardRef, useState, useEffect, useImperativeHandle} from 'react';
import {View, ScrollView, TouchableOpacity,Text} from 'react-native';
import FormUseItem from './FormSelectItem';
import {RuleOperator} from './formDefStore';
import Toast from 'react-native-toast-hybrid';
import {getDictValueList} from '../../../../request/api/dict';
import {apiGet} from '../../../../request/http';
import DetailItem from './DetailItem';
import UploadFileView from './UploadFileView';
import { getFormatChinese } from '../../../../utils';

// 动态组件
export default FormDetail = forwardRef((props, ref) => {
  /**
   * 返回改变后的数据，提交时使用
   */
  const returnForm = () => {
    return formConfig;
  };

  useImperativeHandle(ref, () => ({
    returnForm,
  }));

  const convertTreeToMap = (tree, label, value, children) => {
    let result = {};
    function traverse(node, label, value, children) {
      result[node[value]] = node[label];
      if (node[children] && node[children].length > 0) {
        node[children].forEach(child => {
          traverse(child, label, value, children);
        });
      }
    }
    if (tree && tree.length > 0) {
      tree.forEach(ele => {
        traverse(ele, label, value, children);
      });
    }
    return result;
  };
  const getValueShow = item => {
    // 如果是select，
    if (item.fieldDef.fieldType.type === 'Select') {
      if (item.fieldDef.customAttributes === '') {
        return;
      }
      const customAttributes =
        typeof item.fieldDef.customAttributes == 'string'
          ? JSON.parse(item.fieldDef.customAttributes)
          : item.fieldDef.customAttributes;
    const attributes = typeof item.fieldDef.attributes == 'string'
    ? JSON.parse(item.fieldDef.attributes)
    : item.fieldDef.attributes;;
      
      if (!customAttributes) {
        return;
      }
      let label = 'name';
      let value = 'value';
      let children = 'children';
      if (customAttributes.optionsType === 'Dynamic') {
        label = customAttributes.dynamicConfig.label;
        value = customAttributes.dynamicConfig.value;
        children = customAttributes.dynamicConfig.children;
      } else if (customAttributes.optionsType === 'Static') {
        label = 'label';
        value = '_value';
        children = 'children';
      }
      let result = convertTreeToMap(
        customAttributes.options,
        label,
        value,
        children,
      );
      if(!item.value){
        return
      }
      let keys = attributes.hasMultiple ? JSON.parse(item.value): [item.value];
      let resultArray = keys.map(key => result[key]);
      return resultArray.join(',') || '';
    }
    return item.value || '';
  };

  //   根据配置规则进行初始化
  const handleRules = (componentConfig, value) => {
    // 判断customAttributes
    if (componentConfig.customAttributes === '') {
      // 如果customAttributes不是一个对象，直接return
      return;
    }
    // 如果customAttributes是一个对象，将customAttributes转为对象
    const customAttributes =
      typeof componentConfig.customAttributes == 'string'
        ? JSON.parse(componentConfig.customAttributes)
        : componentConfig.customAttributes;
    // const customAttributes = JSON.parse(
    //   JSON.stringify(JSON.parse(componentConfig.customAttributes)),
    // );
    // 拿到childrenRules
    if (!customAttributes) {
      return;
    }
    const childrenRules = customAttributes.childrenRules;
    if (!childrenRules) {
      // 没有规则 直接return
      return;
    }
    const handleChildRule = (childRule, actionType) => {
      if (actionType === 'with') {
        childRule.with.forEach(withItem => {
          // 判断规则是否填写完整
          if (withItem.target && withItem.target.length > 0) {
            //判断是否选择type
            if (withItem.type) {
              withItem.target.forEach(code => {
                setFieldItemValueByType(
                  code,
                  withItem,
                  props.formConfig.fields,
                  value,
                );
              });
            }
          }
        });
      } else {
        childRule.other.forEach(otherItem => {
          // 判断规则是否填写完整
          if (otherItem.target && otherItem.target.length > 0) {
            //判断是否选择type
            if (otherItem.type) {
              otherItem.target.forEach(code => {
                setFieldItemValueByType(
                  code,
                  otherItem,
                  props.formConfig.fields,
                  value,
                );
              });
            }
          }
        });
      }
    };
    // 有规则进行下一步处理
    childrenRules.forEach(childRule => {
      if (!childRule.compare || !childRule.fieldCode) {
        //如果操作符没选择 或者 fieldCode没选择 return
        return;
      }
      switch (childRule.compare) {
        case RuleOperator.EQ:
          // 如果是等于
          if (childRule.compareVal === value) {
            // 条件成立执行with
            handleChildRule(childRule, 'with');
          } else {
            // 条件不成立执行other
            handleChildRule(childRule, 'other');
          }
          break;
        case RuleOperator.NE:
          // 如果是不等于
          if (childRule.compareVal !== value) {
            handleChildRule(childRule, 'with');
            // 条件成立执行with
          } else {
            // 条件不成立执行other
            handleChildRule(childRule, 'other');
          }
          break;
        case RuleOperator.LIKE:
          // 如果是含有
          if (childRule.compareVal.includes(value)) {
            // 条件成立执行with
            handleChildRule(childRule, 'with');
          } else {
            // 条件不成立执行other
            handleChildRule(childRule, 'other');
          }
          break;
        case RuleOperator.NUL:
          // 如果是为空
          if (!value || value === null || value === undefined) {
            // 条件成立执行with
            handleChildRule(childRule, 'with');
          } else {
            // 条件不成立执行other
            handleChildRule(childRule, 'other');
          }
          break;
        case RuleOperator.NNUL:
          // 如果是不为空
          if (!value || value === null || value === undefined) {
            // 条件不成立执行other
            handleChildRule(childRule, 'other');
          } else {
            // 条件成立执行with
            handleChildRule(childRule, 'with');
          }
          break;
        default:
          // 其他情况
          break;
      }
    });
  };

  const convertToMap = (tree, label, value, children, key) => {
    let result = {};
    function traverse(node, label, value, children, key) {
      result[node[value]] = node[key];
      if (node[children] && node[children].length > 0) {
        node[children].forEach(child => {
          traverse(child, label, value, children, key);
        });
      }
    }
    tree.forEach(ele => {
      traverse(ele, label, value, children, key);
    });
    return result;
  };
  const getValueBykey = (field, key) => {
    if (field.fieldDef.customAttributes === '' || !key || key === '') {
      return;
    }
    const customAttributes =
      typeof field.fieldDef.customAttributes == 'string'
        ? JSON.parse(field.fieldDef.customAttributes)
        : field.fieldDef.customAttributes;
    let label = 'name';
    let value = 'value';
    let children = 'children';
    if (customAttributes.optionsType === 'Dynamic') {
      label = customAttributes.dynamicConfig.label;
      value = customAttributes.dynamicConfig.value;
      children = customAttributes.dynamicConfig.children;
    } else if (customAttributes.optionsType === 'Static') {
      label = 'label';
      value = '_value';
      children = 'children';
    }
    let result = convertToMap(
      customAttributes.options,
      label,
      value,
      children,
      key,
    );

    // 直接给表单赋值
    let keyName = field.fieldDef.name; //拿到该字段的键名
    let keyValue = formData[keyName];
    return result[keyValue];
  };
  // 根据每一项的唯一值，获取到这一项，包括分栏里的。
  const getFieldByCode = (fields, code) => {
    for (let node of fields) {
      if (node.fieldDef.code === code) {
        return node;
      }
      if (node.children && node.children.length > 0) {
        let result = getFieldByCode(node.children, code);
        if (result) {
          return result;
        }
      }
    }
    return null;
  };
  const handleFormFieldChange = (value, field) => {
    field.value = value;
    handleRules(field.fieldDef, value);
  };
  const setFieldItemValueByType = async (code, actionItm, fields, value) => {
    // 先通过code找到这个定义字段
    const defItem = getFieldByCode(fields, code);
    if (!defItem) {
      // 找不到直接return
      return;
    }
    // 如果找到了是分栏布局
    if (defItem.fieldDef.fieldType.type === 'ColumnLayout') {
      defItem.fieldDef.children.forEach(item => {
        setFieldItemValueByType(item.code, actionItm, defItem.children, value);
      });
    }
    switch (actionItm.type) {
      case 'Show':
        defItem.fieldDef.show = true;
        break;
      case 'Hide':
        defItem.fieldDef.show = false;
        break;
      case 'Edit':
        defItem.fieldDef.canEdit = true;
        break;
      case 'Disabled':
        defItem.fieldDef.canEdit = false;
        break;
      case 'Set':
        // 1.先通过setType判断
        if (actionItm.setType) {
          const targetField = getFieldByCode(fields, actionItm.dynamicTarget);
          if (actionItm.setType === 'Dynamic') {
            // 通过dynamicTarget查到依赖字段
            if (targetField.fieldDef.fieldType.type !== 'Select') {
              return;
            }
            const value = getValueBykey(targetField, actionItm.value);
            handleFormFieldChange(value, defItem);
          } else {
            handleFormFieldChange(actionItm.value ?? '', defItem);
          }
        }
        break;
      case 'SetOptions':
        // 如果不是select类型，不处理
        if (defItem.fieldDef.fieldType.type !== 'Select') {
          return;
        }
        // 是select类型,先判断CustomAttributes
        if (defItem.fieldDef.customAttributes != '') {
          const customAttributes =
            typeof defItem.fieldDef.customAttributes == 'string'
              ? JSON.parse(defItem.fieldDef.customAttributes)
              : defItem.fieldDef.customAttributes;
          if (!customAttributes) {
            return;
          }
          if (customAttributes.optionsType !== 'Dynamic') {
            // 如果不是动态的，return
            return;
          }
          // 如果是动态的，将value放到optionsParam上
          customAttributes.dynamicConfig.paramValue = value;
          defItem.fieldDef.customAttributes = JSON.stringify(customAttributes);
          defItem.fieldDef.customAttributes = await initSelectOptions(
            defItem.fieldDef,
          );
        }

        break;
      default:
        break;
    }
    // 把最新的数据渲染上
    let formConfigFields = [];
    let formConfigs = JSON.parse(JSON.stringify(formConfig));
    if (formConfigs.fields && formConfigs.fields.length) {
      formConfigs.fields.forEach(item => {
        if (item.fieldDef.id == defItem.fieldDef.id) {
          formConfigFields.push(JSON.parse(JSON.stringify(defItem)));
        } else {
          formConfigFields.push(item);
        }
      });
    }
    formConfigs.fields = formConfigFields;
    if (formConfigs.fields.length) {
      // 先同步把最新的数据覆盖上（不会响应式）
      formConfig.fields = formConfigs.fields;
      // 再响应式更新数据
      setFormConfig(prevConfig => ({
        ...formConfigs,
      }));
    }
  };

  // 初始化select的options
  const initSelectOptions = async fieldDef => {
    if (!fieldDef.customAttributes || fieldDef.customAttributes === '') {
      return;
    }

    let _customAttributes =
      typeof fieldDef.customAttributes == 'string'
        ? JSON.parse(fieldDef.customAttributes)
        : fieldDef.customAttributes;

    // 说明是select组件且是字典或远程数据
    if (_customAttributes.optionsType && _customAttributes.optionsType !== '') {
      // 说明是select组件且是字典或远程数据
      if (
        _customAttributes.optionsType === 'Dict' &&
        _customAttributes.optionsParam
      ) {

        const res = await getDictValueList([_customAttributes.optionsParam]);
        if (res) {
          _customAttributes.options = res[_customAttributes.optionsParam];
        } else {
          Toast.error('数据获取失败，请刷新重试或联系管理员');
        }
      } else if (
        _customAttributes.optionsParam &&
        _customAttributes.optionsType === 'Dynamic'
      ) {
        let url = '';
        if (
          _customAttributes.dynamicConfig.hasParam &&
          (_customAttributes.dynamicConfig.paramValue === '' ||
            _customAttributes.dynamicConfig.paramValue === undefined ||
            _customAttributes.dynamicConfig.paramValue === null)
        ) {
          return;
        }
        url = _customAttributes.dynamicConfig.hasParam
          ? _customAttributes.optionsParam +
            _customAttributes.dynamicConfig.paramValue
          : _customAttributes.optionsParam;
        const res = await apiGet(url.substring(1));
        if (res.data.success) {
          if (res.data.data && res.data.data.length) {
            if (
              _customAttributes.dynamicConfig.value &&
              _customAttributes.dynamicConfig.label &&
              _customAttributes.dynamicConfig.children
            ) {
              res.data.data.forEach(item => {
                item.name = item[_customAttributes.dynamicConfig.label];
                item.value = item[_customAttributes.dynamicConfig.value];
                item.children = item[_customAttributes.dynamicConfig.children];
              });
            }
          }
          _customAttributes.options = res.data.data;
        }
      } else if (_customAttributes.optionsType === 'Static') {
        // 下一步处理过了，这里就不处理了
        // _customAttributes.options = _customAttributes.options.map(item => {
        //   return {
        //     name: item.label,
        //     value: item._value,
        //   };
        // });
      }
      return _customAttributes;
    }
  };

  //   表单的数据
  const [formData, setFormData] = useState({});

  //   渲染数据
  const [formConfig, setFormConfig] = useState({});

  // 拿到文件的Url
  const getFileUrl = filesStr => {
    let files = [];
    try {
      files = Array.from(JSON.parse(filesStr));
    } catch (error) {
      files = [];
    }
    return files;
  };

  //   拿到了渲染表单的数据,开始处理
  useEffect(() => {
    if (props.formConfig && props.formConfig.fields) {
      // setFormConfig(props.formConfig)
      let formConfigs = JSON.parse(JSON.stringify(props.formConfig));
      // 先将canEdit和show全部初始化为true
      formConfigs.fields.forEach(field => {
        field.fieldDef.show = true;
        field.fieldDef.canEdit = true;
        if (field.children && field.children.length > 0) {
          field.children.forEach(childfield => {
            childfield.fieldDef.canEdit = true;
            childfield.fieldDef.show = true;
          });
        }
      });

      // 配置下拉框的可选值
      const processFields = async formConfigs => {
        // 1、配置第一层
        await Promise.all(
          formConfigs.fields.map(async (field, index) => {
            if (
              field.fieldDef.customAttributes &&
              field.fieldDef.customAttributes !== ''
            ) {
              field.fieldDef.customAttributes = await initSelectOptions(
                field.fieldDef,
              );
            }
          }),
        );
        // 2、配置分栏里的
        let result = [];
        for (let field of formConfigs.fields) {
          if (field.fieldDef.fieldType.type === 'ColumnLayout') {
            if (field.children && field.children.length > 0) {
              await Promise.all(
                field.children.map(async item => {
                  if (item.fieldDef.customAttributes) {
                    item.fieldDef.customAttributes = await initSelectOptions(
                      item.fieldDef,
                    );
                  }
                }),
              );
            }
          }
          result.push(JSON.parse(JSON.stringify(field)));
        }
        formConfigs.fields = result;
        formConfig.fields = result;
        formConfig.formDefId = formConfigs.formDefId;
        // 把处理好的数据塞进去渲染
        setFormConfig(formConfigs);

        // 再配置联动规则，因为此时需要formConfig里有数据

        for (let field of formConfigs.fields) {
          // 顺便处理一下联动规则
          handleRules(field.fieldDef, field.value);
        }
      };
      processFields(formConfigs);
    }
  }, [props.formConfig]);

  useEffect(() => {
  }, [formConfig]);

  const RangePickerDetail = ({value})=>{
    useEffect(()=>{
      if(value && JSON.parse(value)){
        let formData = JSON.parse(value)
        const {startTime, endTime, startHalf, endHalf, duration} = formData;
        let formStartTime = ''
        let formEndTime = ''

        if(startTime){
          formStartTime = getFormatChinese('startTime',startTime)
        }
        if(endTime){
          formEndTime = getFormatChinese('endTime',endTime)
        }

        setForm({
          startTime:formStartTime,
          endTime:formEndTime,
          duration:String(duration),
        })
      }
    },[value])
    const [form,setForm] = useState({
      startTime: '', //2024-03-25 下午
      endTime: '',
      duration: '', //10
    })

    return (
      <View>

        {/* <TouchableOpacity onPress={()=>{console.log(form);}}><Text>打印</Text></TouchableOpacity> */}
        <DetailItem title={'开始时间'} detail={form.startTime}></DetailItem>
        <DetailItem title={'开始时间'} detail={form.endTime}></DetailItem>
        <DetailItem title={'范围时长'} detail={form.duration}></DetailItem>
      </View>
    )
  }

  const TableDetail = ({field})=>{
    const [rowItem,setRowItem] = useState({})
    const [tableData,setTableData] = useState([])
    const [keys,setKeys] = useState([])
    useEffect(()=>{
      // {propertyName:'资产名称'}
      let fieldNameTitle = {}
      // ['propertyName']
      let keys = []
      if(field.children && field.children.length){
        field.children.forEach(item=>{
          fieldNameTitle[item.fieldDef.name] = item.fieldDef.title
          keys.push(item.fieldDef.name)
        })
      }
      setKeys(keys)
      setRowItem(fieldNameTitle)
      //  "[{\"uid\":\"dJIJvNkk\",\"propertyName\":\"10\",\"propertyModel\":\"11\",\"count\":\"12\",\"unit\":\"13\"}]"
      if(field.value && JSON.parse(field.value).length){
        const data = JSON.parse(field.value)
        setTableData(data)
      }



    },[field])
    return (
      <View style={{marginBottom:10}}>
        {
          tableData.map((item,index)=>{
            return <View key={index}>
            <View style={{backgroundColor:'#f6f9ff',padding:6}}><Text style={{color:'#007cf6'}}>{field.fieldDef.title + (index + 1)}</Text></View>
            {
              keys.map((itemC,indexC)=>{
                return <DetailItem title={rowItem[itemC]} key={indexC} detail={item[itemC]?String(item[itemC]):''}></DetailItem>
              })
            }
            </View>
          })
        }
        
        
      </View>
    )
  }

  return (
    <ScrollView
      style={{
        paddingVertical: 10,
        paddingHorizontal: 15,
        backgroundColor: '#fff',
      }}>
      {formConfig.fields
        ? formConfig.fields.map((item, index) => {
            if (item.fieldDef.fieldType.type == 'ColumnLayout') {
              return (
                <View key={index + 'ColumnLayout'}>
                  {item.children.map((itemC, indexC) => {
                    return (
                      <View key={index + itemC.fieldDef.title}>
                        {indexC.fieldDef &&
                        indexC.fieldDef.show == false ? null : (
                          <View>
                            {itemC.fieldDef.fieldType.type == 'Uploader' ? (
                              <UploadFileView
                                type="detail"
                                detailTitle={itemC.fieldDef.title}
                                data={getFileUrl(itemC.value)}></UploadFileView>
                            ) : (
                              <DetailItem
                                key={indexC + 'Children'}
                                title={itemC.fieldDef.title}
                                detail={
                                  getValueShow(itemC) || itemC.value
                                }></DetailItem>
                            )}
                          </View>
                        )}
                      </View>
                    );
                  })}
                </View>
              );
            } else {
              return (
                <View key={index + 'other'}>
                  {item.fieldDef && item.fieldDef.show == false ? null : (
                    <View>
                      {/* 上传组件 */}
                      {
                        item.fieldDef.fieldType.type == 'Uploader' && <UploadFileView
                        type="detail"
                        detailTitle={item.fieldDef.title}
                        data={getFileUrl(item.value)}></UploadFileView>
                      }
                      {/* 时间范围组件 */}
                      {
                        item.fieldDef.fieldType.type == 'RangePicker' && <RangePickerDetail key={index + 'other'} value={item.value}/>
                      }
                      {/* 表格组件 */}
                      {
                        item.fieldDef.fieldType.type == 'Table' && <TableDetail key={index + 'other'} field={item}/>
                      }
                      {/* 其它组件回显 */}
                      {
                        ['Uploader','RangePicker','Table'].includes(item.fieldDef.fieldType.type) == false &&<DetailItem
                        key={index + 'other'}
                        title={item.fieldDef.title}
                        detail={
                          getValueShow(item) || item.value
                        }></DetailItem>
                      }
                   
                    </View>
                  )}
                </View>
              );
            }
          })
        : null}
    </ScrollView>
  );
});
