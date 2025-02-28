import React, {forwardRef, useState, useEffect, useImperativeHandle} from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import FormUseItem from './FormSelectItem';
import {RuleOperator} from './formDefStore';
import Toast, { useToast } from 'react-native-toast-hybrid';
import {getDictValueList} from '../../../../request/api/dict';
import {apiGet} from '../../../../request/http';
import { useRoute } from '@react-navigation/native';
import { format } from 'date-fns';

const optionsConfigs= []
let resetData = []

// 动态组件
export default FormUse = forwardRef((props, ref) => {

  const toast = useToast();
  /**
   * 表单校验,校验不通过不更新数据
   */
  const validateForm = () => { 
    let pass = true;
    // 找到需要必填的属性
    let requiredAttrubutes = [];
    formConfig.fields.forEach(item => {
      if (item.fieldDef.fieldType.type == 'ColumnLayout') {
        item.fieldDef.children.forEach(itemC => {
          if (JSON.parse(itemC.attributes).required == true  &&itemC.show == true) {
            requiredAttrubutes.push({
              value: itemC.name,
              title: itemC.title,
            });
          }
        });
      } else {
        if (JSON.parse(item.fieldDef.attributes).required == true  &&item.fieldDef &&item.fieldDef.show == true) {
          requiredAttrubutes.push({
            value: item.fieldDef.name,
            title: item.fieldDef.title,
          });
        }
      }
    });
    for (let index = 0; index < requiredAttrubutes.length; index++) {
      const item = requiredAttrubutes[index];
      if (!formData[item.value]) {
        toast.hide()
        Toast.error('请填写或选择' + item.title);
        pass = false;
        return pass;
      }
    }
    // requiredAttrubutes.forEach(item => {
    //   if (!formData[item.value]) {
    //     toast.hide()
    //     Toast.error('请填写或选择' + item.title);
    //     pass = false;
    //     return;
    //   }
    // });
    return pass;
  };

  /**
   * 该方法是必须暴露出来，外部组件可以调取该方法获取表单数据
   * @param validate 是否校验表单，默认是true
   */
  const returnData = (validate = true) => {
    // 如果不校验，直接返回form数据
    if (!validate) {
      return formData;
    }
    const pass = validateForm();

    if (!pass) {
      return false;
    }
    return formData;
  };

  /**
   * 返回改变后的数据，提交时使用
   */
  const returnForm = () => {
    formConfig.fields.forEach(item => {
      if (item.fieldDef.fieldType.type != 'ColumnLayout') {
        item.value = formData[item.fieldDef.name];
        item.fieldDef.customAttributes =  typeof item.fieldDef.customAttributes == 'string' ?item.fieldDef.customAttributes: JSON.stringify(item.fieldDef.customAttributes)
      } else {
        item.children.forEach(itemC => {
          itemC.value = formData[itemC.fieldDef.name];
          itemC.fieldDef.customAttributes = typeof itemC.fieldDef.customAttributes == 'string' ? itemC.fieldDef.customAttributes:JSON.stringify(itemC.fieldDef.customAttributes)

        });
      }
    });
    return formConfig;
  };

  useImperativeHandle(ref, () => ({
    returnData,
    returnForm,
  }));

  //   表单的数据 
  const [formData, setTheFormData] = useState({});

  //   初始化表单数据
  const initFormData = fields => {
    let formDatas = {};
    fields.forEach(field => {
      if ( field.fieldDef &&field.fieldDef.fieldType.type === 'ColumnLayout') {
        //判断有没有children
        if (field.children && field.children.length > 0) {
          initFormData(field.children);
        }
      } else {
        formDatas[field.fieldDef.name] = field.value;
      }
    });

    setTheFormData((pre)=> {
      // 如果是从处理异常页面来的，则自动填充补卡的日期和时间
    if (
      route.params.type == 'handleExceptions' 
    ) {
      if(route.params.exceptionData.selected && route.params.exceptionData.workTime){
        formDatas.replaceDate = route.params.exceptionData.selected
        formDatas.workTime = route.params.exceptionData.workTime
        formDatas.clockInRecordId = route.params.exceptionData.clockInRecordId
        
        console.log(formDatas)
        console.log(fields)



        fields[0].value = route.params.exceptionData.selected
        // fields[2].value = route.params.exceptionData.clockInRecordId
        fields[3].value = route.params.exceptionData.workTime
        // 从异常处理来的，第一次赋值防止删掉数据
        fields[3].isFirst = true;

    

        // handleFormFieldChange(formDatas.clockInRecordId,fields[2])
        // handleFormFieldChange(formDatas.workTime,fields[3])
        
      }

      if(route.params.exceptionData.selected){
        formDatas.replaceDate =format(route.params.exceptionData.selected,'yyyy-MM-dd') 
        fields[0].value = format(route.params.exceptionData.selected,'yyyy-MM-dd') 
      }


    }
      return {...pre, ...formDatas}
    })
  };

  //   渲染数据
  const [formConfig, setFormConfig] = useState({});
  useEffect(()=>{
  },[formConfig])

  const route = useRoute();
  // useEffect(() => {

  //   // 如果是从关联审批单页面来的
  //   if (
  //     route.params.type == 'associatedApproval' 
  //   ) {
  //     console.log('回来了');
  //     console.log(JSON.stringify(route.params));
  //     const filedName = route.params.fieldName
  //     setTheFormData(pre=>{
  //       {
  //         return {
  //           ...pre,
  //         }

  //       }
  //     })
  //   }
  // }, [route.params]);

 
  const handleFormFieldChange = (value, field) => {
    field.value = value;
    handleRules(field.fieldDef, value);
    toast.hide();
  };

  // 初始化select的options,最后一定返回fieldDef，却别是是否有过修改
  const initSelectOptions = async fieldDef => {
    if (!fieldDef.customAttributes || fieldDef.customAttributes === '') {
      return fieldDef;
    }

    let _customAttributes =
      typeof fieldDef.customAttributes == 'string'
        ? JSON.parse(fieldDef.customAttributes)
        : fieldDef.customAttributes;
    let _attributes = JSON.parse(fieldDef.attributes);
    

    // 说明是select组件且是字典或远程数据
    if (_customAttributes.optionsType && _customAttributes.optionsType !== '') {
      // 说明是select组件且是字典或远程数据
      if (
        _customAttributes.optionsType === 'Dict' &&
        _customAttributes.optionsParam
      ) {
        const res = await getDictValueList([_customAttributes.optionsParam]);
        if (res) {
          fieldDef.options = res[_customAttributes.optionsParam];
        } else {
          fieldDef.options = [];
          Toast.error('数据获取失败，请刷新重试或联系管理员');
        }
      } else if (
        _customAttributes.optionsParam &&
        _customAttributes.optionsType === 'Dynamic'
      ) {
    if (!_customAttributes.dynamicConfig.hasParam) {

          let url = _customAttributes.optionsParam;
 
        const res = await apiGet(url.substring(1));
        if (res.data.success) {
          if(res.data.data &&res.data.data.length ){

            if (fieldDef.fieldType.type === "ToolTip") {
              if (!!_customAttributes.dynamicConfig.value) {
                _attributes.toolTipcontent =
                  res.data.data[_customAttributes.dynamicConfig.value];
              } else {
                _attributes.toolTipcontent = res.data.data;
              }
              // setTheFormData({...formData,[fieldDef.name]:_attributes.toolTipcontent})
              setTheFormData((pre)=> {
                return {...pre, [fieldDef.name]:_attributes.toolTipcontent}
              })

              fieldDef.attributes = JSON.stringify(_attributes);
            } else if (fieldDef.fieldType.type === "Select") {
              fieldDef.options = replaceOptionField(_customAttributes,res.data.data);
              // res.data.data = replaceOptionField(_customAttributes,res.data.data)

            }


          //  res.data.data = replaceOptionField(_customAttributes,res.data.data)
 
          }
        // fieldDef.options = res.data.data;

        }else{
        fieldDef.options = [];

        }

      }else{

        // 如果需要参数，进行处理;//这一步会把数据放到中间变量optionsConfigs里，后续处理规则时使用
        parseUrlToFormat(_customAttributes, fieldDef);

      }
      

      } else if (_customAttributes && _customAttributes.options && _customAttributes.optionsType === 'Static') {
        
        _customAttributes.options = _customAttributes.options.map(item => {
          return {
            name: item.label,
            value: item._value,
          };
        });
        fieldDef.options = _customAttributes.options;

      }

      return fieldDef;
      // return _customAttributes;
    }
    return fieldDef;

  };

  // 替换请求回来的Option字段
  const replaceOptionField = (_customAttributes,resDataData)=>{
    // 如果有替换字段
    if(_customAttributes.dynamicConfig.value&&_customAttributes.dynamicConfig.label&&_customAttributes.dynamicConfig.children){

      // 递归函数，遍历并替换节点字段
        const replaceFields = (node) => {
          return {
            ...node,
            name: node[_customAttributes.dynamicConfig.label], // 替换为 name 字段
            id: node[_customAttributes.dynamicConfig.value], // 替换为 id 字段
            children:node[_customAttributes.dynamicConfig.children]? node[_customAttributes.dynamicConfig.children].map(replaceFields):null, // 递归替换子节点的字段
          };
        }
        // 如果是树结构的数据，我这边需要name id children  分别对应label value children
        if(_customAttributes.dynamicConfig.hasTree == true){
          resDataData =resDataData.map(replaceFields)

        }else{
          resDataData.forEach(item=>{
            item.name = item[_customAttributes.dynamicConfig.label]
            item.value = item[_customAttributes.dynamicConfig.value]
            item.children = item[_customAttributes.dynamicConfig.children]
          })
        }
    }

    return resDataData
  }

  function parseUrlToFormat(customAttributes, fieldDef) {
    if(!customAttributes.dynamicConfig){
      return
    }
    // 提取 URL 中的路径和查询参数部分
    const urlParts =  customAttributes.optionsParam;
    const baseUrl =  customAttributes.optionsParam;
    // 初始化目标格式对象
    const parsedFormat = {
      code: fieldDef.code,
      url:urlParts,
      baseUrl: baseUrl,
    };
    // 解析查询参数
    if(customAttributes.dynamicConfig.urlParams && customAttributes.dynamicConfig.urlParams.length>0){
      customAttributes.dynamicConfig.urlParams.forEach((param) => {
        const {required, dataIndex, paramType,label} = param
        parsedFormat[label] = {
          ...param,
          required,
          dataIndex,
          paramType,
          value: undefined,
        };
      });
    }
    const findData = optionsConfigs.find(
      (item) => item.code === fieldDef.code
    );
    if (!findData) {
      optionsConfigs.push(parsedFormat);
    }
  }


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
    const customAttributes = typeof field.fieldDef.customAttributes =='string'? JSON.parse(field.fieldDef.customAttributes):field.fieldDef.customAttributes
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
      field.fieldDef.options || [],
      label,
      value,
      children,
      key,
    );

    // 直接给表单赋值
    let keyName = field.fieldDef.name;//拿到该字段的键名
    let keyValue = formData[keyName]
    // setTheFormData({...formData,[key]:result[keyValue]})
    setTheFormData((pre)=> {
      return {...pre, [key]:result[keyValue]}
    })
    return result[keyValue];
  };
  // 根据每一项的唯一值，获取到这一项，包括分栏里的。
  const getFieldByCode = (fields,code)=>{
    for (let node of fields) {
      if (node.fieldDef.code === code) {
        return node;
      }
      if (node.children && node.children.length > 0) {
        let result= getFieldByCode(node.children, code);
        if (result) {
          return result;
        }
      }
    }
    return null;
  }
  const setFieldItemValueByType = async (parentCode,code, actionItm, fields, value) => {
    // 先通过code找到这个定义字段
    const defItem = getFieldByCode(fields, code);
    if (!defItem) {
      // 找不到直接return
      return;
    }

    
   
    // 如果找到了是分栏布局
    if (defItem.fieldDef.fieldType.type === 'ColumnLayout') {
      defItem.fieldDef.children.forEach(item => {
        setFieldItemValueByType(parentCode,item.code, actionItm, defItem.children, value);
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
        if(defItem.isInitiateAgain == true){
          // console.log('wei清空数据',defItem.isInitiateAgain,JSON.stringify(defItem));
          // 当再次发起时，第一次执行规则先不清空值
          defItem.isInitiateAgain = false
          
        }else{
          // console.log('清空数据',JSON.stringify(defItem));
          if (actionItm.setType) {
            const targetField = getFieldByCode(fields, actionItm.dynamicTarget);
            if (actionItm.setType === 'Dynamic') {
              // 通过dynamicTarget查到依赖字段
              if (targetField.fieldDef.fieldType.type !== 'Select') {
                return;
              }
              const value = getValueBykey(targetField, actionItm.value);
              handleFormFieldChange(value, defItem);
              // 为了防止多次for循环仅执行最后一次的赋值
              formData[defItem.fieldDef.name] = value
              // setTheFormData({...formData, [defItem.fieldDef.name]:value});
              setTheFormData((pre)=> {
                return {...pre, [defItem.fieldDef.name]:value}
              })
  
            } else {
              // 移动端单独处理从统计的处理异常过来时，补卡时间字段的逻辑start
              if(defItem.isFirst == true){
                defItem.value = route.params.exceptionData.workTime
                defItem.isFirst == false
              }
              // 移动端单独处理从统计的处理异常过来时，补卡时间字段的逻辑end

            if (defItem.value && !actionItm.value) {
  
              // 为了防止多次for循环仅执行最后一次的赋值
              formData[defItem.fieldDef.name] = value
              setTheFormData((pre)=> {
                return {...pre, [defItem.fieldDef.name]:actionItm.value}
              })
            }
              handleFormFieldChange(actionItm.value ?? '', defItem);
            }
          }
        }
        defItem.isInitiateAgain = false

        

        break;
      case 'SetOptions':
        // 如果不是select类型，不处理
        if (defItem.fieldDef.fieldType.type !== 'Select') {
          return;
        }
        // 是select类型,先判断CustomAttributes
        if (defItem.fieldDef.customAttributes != '') {
          const customAttributes = typeof defItem.fieldDef.customAttributes == 'string'?JSON.parse(defItem.fieldDef.customAttributes):defItem.fieldDef.customAttributes
          if(!customAttributes){
            return
          }
          if (customAttributes.optionsType !== 'Dynamic') {
            // 如果不是动态的，return
            return;
          }

            // 如果是动态的，将value放到optionsParam上
            // customAttributes.dynamicConfig.paramValue = value;
            // defItem.fieldDef.customAttributes = JSON.stringify(customAttributes);
            if(!customAttributes.dynamicConfig.hasParam){
              defItem.fieldDef = await initSelectOptions(
                defItem.fieldDef,
              );
            }else{
                // 通过parentCode来查是哪个字段进行了变更
                const parentField = getFieldByCode(fields, parentCode);
                // 通过code在optionsConfigs找到这个配置
                const optionsConfig = optionsConfigs.find(
                  (item) => item.code === code
                );
                if (!parentField || !optionsConfig) {
                  // 找不到直接return
                  return;
                }
                // 如果找到进行value的修改
                if(!!optionsConfig[parentField.fieldDef.name]){
                  // 如果找到进行value的修改
                  optionsConfig[parentField.fieldDef.name].value = value;
                }
                // 获取有参数的下拉框的options
                defItem.fieldDef = await getHasParamFieldOptions(optionsConfig, defItem);

            }
        }

        break;
        case 'SetToolTip':

        
          // 如果不是select类型，不处理
          if(!defItem.fieldDef){return}
          if (defItem.fieldDef.fieldType.type !== 'ToolTip') {
            return;
          }
          // 是select类型,先判断CustomAttributes
          if (defItem.fieldDef.customAttributes != '') {
            const customAttributes = typeof defItem.fieldDef.customAttributes == 'string'?JSON.parse(defItem.fieldDef.customAttributes):defItem.fieldDef.customAttributes
            if(!customAttributes){
              return
            }
            if (customAttributes.optionsType !== 'Dynamic') {
              // 如果不是动态的，return
              return;
            }
  
              // 如果是动态的，将value放到optionsParam上
              // customAttributes.dynamicConfig.paramValue = value;
              // defItem.fieldDef.customAttributes = JSON.stringify(customAttributes);
              if(!customAttributes.dynamicConfig.hasParam){
                
                defItem.fieldDef = await initSelectOptions(
                  defItem.fieldDef,
                );
              }else{

                  // 通过parentCode来查是哪个字段进行了变更
                  const parentField = getFieldByCode(fields, parentCode);
                  // 通过code在optionsConfigs找到这个配置
                  const optionsConfig = optionsConfigs.find(
                    (item) => item.code === code
                  );
                  if (!parentField || !optionsConfig) {
                    // 找不到直接return
                    return;
                  }
                  if(!!optionsConfig[parentField.fieldDef.name]){
                    // 如果找到进行value的修改
                    optionsConfig[parentField.fieldDef.name].value = value;
                  }
                  // 获取有参数的下拉框的options
                  defItem.fieldDef = await getHasParamFieldOptions(optionsConfig, defItem);
              }
          }
        break;
      default:
        break;
    }
    
    // 把最新的数据渲染上
    let formConfigFields = []
    let formConfigs = JSON.parse(JSON.stringify(formConfig))
    if(formConfigs.fields && formConfigs.fields.length){
      formConfigs.fields.forEach(item=>{
        if(item.fieldDef &&defItem.fieldDef){ 
          if(item.fieldDef.id == defItem.fieldDef.id){
            formConfigFields.push(JSON.parse(JSON.stringify(defItem)))
          }else{
            formConfigFields.push(item)
          }
        }
      })
    }

    formConfigs.fields = formConfigFields
    if(formConfigs.fields.length){
      // 先同步把最新的数据覆盖上（不会响应式）
      formConfig.fields = formConfigs.fields

      // 再响应式更新数据
      setFormConfig(prevConfig => ({
        ...formConfigs
      }));
    }
  };



  const getHasParamFieldOptions = async(optionsConfig, field) => {

    const cacheOptionsConfig = JSON.parse(JSON.stringify(optionsConfig));
    delete cacheOptionsConfig.baseUrl;
    delete cacheOptionsConfig.code;
    delete cacheOptionsConfig.url;
    let flag = false;
    let reqData = {};
    let _customAttributes = JSON.parse(field.fieldDef.customAttributes);
    let _attributes = JSON.parse(field.fieldDef.attributes);
    const keys = Object.keys(cacheOptionsConfig);
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      if (cacheOptionsConfig[key].required && !cacheOptionsConfig[key].value) {
        flag = true;
      }else if (!cacheOptionsConfig[key].required && cacheOptionsConfig[key].dataIndex === 'OUT'){
        cacheOptionsConfig[key].value = props.processVars[key] ?? undefined
      }else if (cacheOptionsConfig[key].paramType === 'Path'&& !!cacheOptionsConfig[key].value){
        optionsConfig.url = optionsConfig.url + '/' + cacheOptionsConfig[key].value
      }
      if (flag) {
        return field.fieldDef; // 终止循环
      }
      reqData[key] = cacheOptionsConfig[key].value;
    }

    let params = '?'

    keys.forEach(key=>{
      if(reqData[key]){
        params = params + key+'='+reqData[key]+'&&'
      }
    })
    params = params.slice(0, -2);
    // let url = optionsConfig.baseUrl.substring(1) + params
    let url = optionsConfig.baseUrl.substring(1)
    const res = await apiGet(url,{...JSON.parse(JSON.stringify(reqData))});
        if (res.data.success) {
          let _customAttributes = typeof field.fieldDef.customAttributes == 'string'
            ? JSON.parse(field.fieldDef.customAttributes)
            : field.fieldDef.customAttributes;


            if (field.fieldDef.fieldType.type === "Select") {
              if (Array.isArray(res.data.data)) {
                field.fieldDef.options = replaceOptionField(_customAttributes,res.data.data)

              } else {
                field.fieldDef.options = [{ name: res.data.data, value: res.data.data }];
              }
            }else if (field.fieldDef.fieldType.type === "ToolTip") {
              if (!!_customAttributes.dynamicConfig.value) {
                _attributes.toolTipcontent =
                  res.data.data[_customAttributes.dynamicConfig.value];
              } else {
                _attributes.toolTipcontent = res.data.data;
              }
              // 这里和PC端的处理逻辑不一样，直接赋值，只需要新增页面展示
              setTheFormData((pre)=>{
                return {...pre,[field.fieldDef.name]:_attributes.toolTipcontent}
              })
              // setTheFormData({...formData,[field.fieldDef.name]:_attributes.toolTipcontent})
              field.fieldDef.attributes = JSON.stringify(_attributes);

            }

          // field.fieldDef.options = replaceOptionField(_customAttributes,res.data.data)


        } else {
          field.fieldDef.options = [];
        }
    return field.fieldDef
  };

  //   根据配置规则进行初始化
  const handleRules = (componentConfig, value) => {

    // 判断customAttributes
    if (componentConfig.customAttributes === '') {
      // 如果customAttributes不是一个对象，直接return
      return;
    }
    // 如果customAttributes是一个对象，将customAttributes转为对象
    const customAttributes = typeof componentConfig.customAttributes =='string'?JSON.parse(componentConfig.customAttributes):componentConfig.customAttributes
    // const customAttributes = JSON.parse(
    //   JSON.stringify(JSON.parse(componentConfig.customAttributes)),
    // );
    // 拿到childrenRules
    if(!customAttributes){
      return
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
                  componentConfig.code,
                  code,
                  withItem,
                  formConfig.fields,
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
                  componentConfig.code,
                  code,
                  otherItem,
                  formConfig.fields,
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


  // 获取渲染的表单项类型
  const getItemType = (fieldDef)=>{
    let type = fieldDef.fieldType.type

    if(type == 'Select'){
      let customAttributes = typeof fieldDef.customAttributes == 'string'?JSON.parse(fieldDef.customAttributes):fieldDef.customAttributes
      let attributes = typeof fieldDef.attributes == 'string'?JSON.parse(fieldDef.attributes):fieldDef.attributes
      
      if(customAttributes&&customAttributes.dynamicConfig&&customAttributes.dynamicConfig.hasTree == true){
        // 树选择
        type = 'SelectTree'
      }else if(attributes&&attributes.hasMultiple == true){
        // 多选
        type = 'Select'
      }else {
        // 单选
        type = 'SelectSingleChoice'
      }
    }
    if(type == 'RangePicker' && JSON.parse(fieldDef.attributes).timeScale == 'hours'){
      type = 'RangePickerHours'
    }

    return type
  }

  // 获取是否禁用表单
  const getIsDisabled = (fieldDef)=>{
    let disabled = false

    // 优先级 第一个if高
    if(JSON.parse(fieldDef.attributes).disabled == true){
      disabled = true
    }else if(fieldDef.canEdit == false){
      disabled = true
    }
    return disabled
  }

  // 获取选择组件的可选值
  const getSelectOptions = (item)=>{
    let options = []
   
    if(item.fieldDef.options){
      options =item.fieldDef.options
    }
    return options
  }

  //将field.fieldDef.canEdit 和 show 初始化;
const initFieldDefValue = (tree,formOperators)=>{
  function traverse(node) {
    if(!!formOperators && formOperators.length > 0){
      const data = formOperators.find(operator => operator.fieldCode === node.fieldDef.code )
      if(!!data){
        node.fieldDef.canEdit = data.canEdit;
        node.fieldDef.show = !data.hidden;
      }else{
        node.fieldDef.canEdit = true;
        node.fieldDef.show = true;
      }
    }else{
      node.fieldDef.canEdit = true;
      node.fieldDef.show = true;
    }
    if (node['children'] && node['children'].length > 0) {
      node['children'].forEach((child) => {
        traverse(child);
      });
    }
  }
  if(tree && tree.length > 0) {
    tree.forEach((ele) => {
      traverse(ele);
    });
  }


}

// 获取数据的回显值(主要处理ToolTip静态数据,常规方法没展示出来)
const getFormValue = (value,item)=>{
  if(value){
    return value
  }

  if(getItemType(item.fieldDef) == 'ToolTip'){
    const attributes = JSON.parse(item.fieldDef.attributes)
    return attributes.toolTipcontent
  }
  return value
}

// 获取表单展示的数据，
  const init = () =>{
    // 因为react特性，导致重新发起时数据丢失，这里需要重新初始化数据
    resetData = JSON.parse(JSON.stringify(props.formConfig)).fields

    if (props.formConfig && props.formConfig.fields) {
      let formConfigs = JSON.parse(JSON.stringify(props.formConfig));

      //   初始化表单数据绑定的键名和键值

      initFormData(formConfigs.fields);

       // 先将canEdit和show全部初始化为true
        initFieldDefValue(formConfigs.fields,props.formOperators);

      // 先将canEdit和show全部初始化为true
      // formConfigs.fields.forEach(field => {
      //   field.fieldDef.show = true;
      //   field.fieldDef.canEdit = true;
      //   if (field.children && field.children.length > 0) {
      //     field.children.forEach(childfield => {
      //       childfield.fieldDef.canEdit = true;
      //       childfield.fieldDef.show = true;
      //     });
      //   }
      // });

      // 再根据配置规则进行初始化

      // 配置下拉框的可选值
      const processFields = async formConfigs => {
        // 1、配置第一层
        await Promise.all(
          formConfigs.fields.map(async (field, index) => {
            if (
              field.fieldDef.customAttributes &&
              field.fieldDef.customAttributes !== ''
            ) {
              field.fieldDef = await initSelectOptions(
                field.fieldDef,
              );
            } 
          }),
        );
        // 2、配置分栏里的
        let result = [];
        for (let field of formConfigs.fields) {
          // if (field.fieldDef.fieldType.type === 'ColumnLayout') {
            if (field.children && field.children.length > 0) {
              await Promise.all(
                field.children.map(async item => {
                  if (item.fieldDef.customAttributes) {
                
                    item.fieldDef = await initSelectOptions(
                      item.fieldDef,
                    );
                  }
                }),
              );
            }
          // }
           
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
        initFormData(formConfigs.fields);
        

      };
      processFields(formConfigs);
      // setFormConfig(formConfigs);


    }
  }

  //   拿到了渲染表单的数据,开始处理
  useEffect(() => {
    init()
    
    // toast.hide();
  }, [props.formConfig,props.formOperators]);


  const myComponentRef = React.useRef(null);

  useEffect(() => {
    // 假设我们监听的是组件的某种自定义事件
     toast.loading("数据加载中");
     setTimeout(() => {
      toast.hide();
    }, 1000);

    setTimeout(() => {
      if(resetData&&resetData.length){
        initFormData(resetData);
      }
    }, 1000);

  }, []);




  return (
    <View ref={myComponentRef}>
      {/* <TouchableOpacity
        onPress={() => {
          console.log(JSON.stringify(formConfig.fields));
          // console.log(JSON.stringify(formData));
        }}>
        <Text>打印</Text>
      </TouchableOpacity> */}

      {formConfig.fields
        ? formConfig.fields.map((item, index) => {
          if(index==formConfig.fields.legnth-1){
            toast.hide();

          }
            if (item.fieldDef &&item.fieldDef.fieldType.type == 'ColumnLayout') {
              return (
                <View key={index +'ColumnLayout'}>
                  {item.children.map((itemC, indexC) => {
                    return (
                      <View key={indexC}>
                      {(indexC.fieldDef && indexC.fieldDef.show == false)?null:(
                        <FormUseItem
                        itemData={itemC}
                        key={indexC + 'children'}
                        disabled={getIsDisabled(itemC.fieldDef)}
                        data={formData[itemC.fieldDef.name]}
                        hasMultiple={JSON.parse(itemC.fieldDef.attributes).hasMultiple}
                        items={
                          getSelectOptions(itemC)
                 
                        }
                        label={itemC.fieldDef.title}
                        placeholder={itemC.fieldDef.placeholder}
                        rightLabel={
                          JSON.parse(itemC.fieldDef.attributes).afterText
                        }
                        type={getItemType(itemC.fieldDef)}

                        require={JSON.parse(itemC.fieldDef.attributes).required}
                        spliteLine={true}
                        onChangeText={text => {
                          // 先同步更新一次
                          formData[itemC.fieldDef.name] = text
                          // 再动态更新一次
                          setTheFormData({
                            ...formData,
                            [itemC.fieldDef.name]: text,
                          });
                          handleFormFieldChange(text,itemC)
                        }}
                      />
                      )}
                      </View>


                    );
                  })}
                </View>
              );
            } else {
              if(!item.fieldDef){
                return null
              }else{

              
              return (
                <View key={index+'Other'}>
                {( item.fieldDef && item.fieldDef.show == false)?null:(
                  <FormUseItem
                  itemData={item}
                  data={getFormValue(formData[item.fieldDef.name],item)}
                  disabled={getIsDisabled(item.fieldDef)}
                  hasMultiple={JSON.parse(item.fieldDef.attributes).hasMultiple}
                  items={
          
                    getSelectOptions(item)
                  }
                  label={item.fieldDef.title}
                  placeholder={item.fieldDef.placeholder}
                  rightLabel={JSON.parse(item.fieldDef.attributes).afterText}
                  // type={item.fieldDef.fieldType.type}
                  type={getItemType(item.fieldDef)}
                  require={JSON.parse(item.fieldDef.attributes).required}
                  spliteLine={true}
                  onChangeText={text => {
                    // 先同步更新一次
                    formData[item.fieldDef.name] = text
                    // 再动态更新一次
                    setTheFormData({...formData, [item.fieldDef.name]: text});
                    handleFormFieldChange(text,item)
                  }}
                />
           
                )}
                </View>
              );
             }
            }
          })
        : null}
    </View>
  );
});
 