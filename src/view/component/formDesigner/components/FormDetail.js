import {forwardRef, useState, useEffect, useImperativeHandle} from 'react';
import {View, ScrollView, TouchableOpacity,Text} from 'react-native';
import {RuleOperator} from './formDefStore';
import Toast, { useToast } from 'react-native-toast-hybrid';
import {getDictValueList} from '../../../../request/api/dict';
import {apiGet} from '../../../../request/http';
import DetailItem from './DetailItem';
import UploadFileView from './UploadFileView';
const optionsConfigs= []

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
    : item.fieldDef.attributes;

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
        // 这里不用处理了，进入页面时处理过
        // label = 'label';
        // value = '_value';
        // children = 'children';
      } 
      let result = convertTreeToMap(
        item.fieldDef.options,
        label,
        value,
        children,
      );
      if(!item.value){
        return
      }
      if (customAttributes.optionsType === 'Static') {

      }
      let keys = attributes.hasMultiple ? JSON.parse(item.value): [item.value];
      let resultArray = keys.map(key => result[key]);
      return resultArray.join(',')  || keys.join(",");
    }
    return item.value || '';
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
              // console.log('触发了2');
              if (!!_customAttributes.dynamicConfig.value) {
                _attributes.toolTipcontent =
                  res.data.data[_customAttributes.dynamicConfig.value];
              } else {
                _attributes.toolTipcontent = res.data.data;
              }
              // 这里和PC端的处理逻辑不一样，直接赋值，只需要新增页面展示，详情页不做逻辑
              setTheFormData({...formData,[field.fieldDef.name]:_attributes.toolTipcontent})
              field.fieldDef.attributes = JSON.stringify(_attributes);
          // console.log('field.fieldDef.optiattributesons',JSON.stringify(field.fieldDef.attributes));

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
    const customAttributes =
      typeof componentConfig.customAttributes == 'string'
        ? JSON.parse(componentConfig.customAttributes)
        : componentConfig.customAttributes;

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
        //todo 暂时不知道如何处理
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

          if(!customAttributes.dynamicConfig.hasParam){
            // 如果是动态的，将value放到optionsParam上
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
            // optionsConfig[parentField.fieldDef.name].value = value;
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

        if(item.fieldDef.id == defItem.fieldDef.id){
          formConfigFields.push(JSON.parse(JSON.stringify(defItem)))
        }else{
          formConfigFields.push(item)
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
// 初始化select的options
const initSelectOptions = async fieldDef => {
  if (!fieldDef.customAttributes || fieldDef.customAttributes === '') {
    return fieldDef;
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
         res.data.data = replaceOptionField(_customAttributes,res.data.data)

        }
      fieldDef.options = res.data.data;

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
  }

  return fieldDef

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
              field.fieldDef = await initSelectOptions(
                field.fieldDef,
              );
            }
          }),
        );
        // 2、配置分栏里的
        let result = [];
        for (let field of formConfigs.fields) {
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

        let typeDate = {
          '1': '上午',
          '2': '下午',
        };

        if(startTime){
          formStartTime = startTime.substring(0, 10) + ' ' + (typeDate[startHalf] || '')
        }
        if(endTime){
          formEndTime = endTime.substring(0, 10) + ' ' + (typeDate[endHalf] || '')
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

        <DetailItem title={'开始时间'} detail={form.startTime}  detailSize={15} style={{marginVertical:8}} otherTitleStyle={{marginRight:18,fontSize:15,color:'#888'}}></DetailItem>
        <DetailItem title={'结束时间'} detail={form.endTime}  detailSize={15} style={{marginVertical:8}} otherTitleStyle={{marginRight:18,fontSize:15,color:'#888'}}></DetailItem>
        <DetailItem title={'范围时长'} detail={form.duration +'天'}  detailSize={15} style={{marginVertical:8}} otherTitleStyle={{marginRight:18,fontSize:15,color:'#888'}}></DetailItem>
      </View>
    )
  }

  const RangePickerDetailHours = ({value})=>{
    useEffect(()=>{
      if(value && JSON.parse(value)){
        let formData = JSON.parse(value)
        const {startTime, endTime, startHalf, endHalf, duration} = formData;
        let formStartTime = ''
        let formEndTime = ''

        let typeDate = {
          '1': '上午',
          '2': '下午',
        };

        if(startTime){
          formStartTime = startTime.substring(0, 10) + ' ' + (startHalf || '')
        }
        if(endTime){
          formEndTime = endTime.substring(0, 10) + ' ' + (endHalf|| '')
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

        <DetailItem title={'开始时间'} detail={form.startTime}  detailSize={15} style={{marginVertical:8}} otherTitleStyle={{marginRight:18,fontSize:15,color:'#888'}}></DetailItem>
        <DetailItem title={'结束时间'} detail={form.endTime}  detailSize={15} style={{marginVertical:8}} otherTitleStyle={{marginRight:18,fontSize:15,color:'#888'}}></DetailItem>
        <DetailItem title={'范围时长'} detail={form.duration +'小时'}  detailSize={15} style={{marginVertical:8}} otherTitleStyle={{marginRight:18,fontSize:15,color:'#888'}}></DetailItem>
      </View>
    )
  }

  const TableDetail = ({field})=>{
    const [rowItem,setRowItem] = useState({})// {propertyName:'资产名称'} 回显用 => {propertyName:{label:'资产名称',type:'Uploader'}}
    const [tableData,setTableData] = useState([])
    // [{
    //   "uid": "WN3D0Wpi",
    //   "propertyName": "[\"https://oaapidev.ewsoftware.cn/upload/oaapidev/2024-04-16/Screenshot_20240415_201023_com.dragon.read%281%29.jpg\"]"
    // }, {
    //   "uid": "WFeblADY",
    //   "propertyName": "[\"https://oaapidev.ewsoftware.cn/upload/oaapidev/2024-04-16/Screenshot_20240414_135401_com.dragon.read.jpg\"]"
    // }]
    const [keys,setKeys] = useState([])// ['propertyName'] 回显用
    useEffect(()=>{
      // {propertyName:'资产名称'} => {propertyName:{label:'资产名称',type:'Uploader'}}
      let fieldNameTitle = {}
      // ['propertyName']
      let keys = []
      if(field.children && field.children.length){
        field.children.forEach(item=>{
          // 这里可以隐藏'ToolTip'组件
          if(item.fieldDef.fieldType.type != 'ToolTip'){
            fieldNameTitle[item.fieldDef.name] = {
              label:item.fieldDef.title,
              type:item.fieldDef.fieldType.type,
            }
            keys.push(item.fieldDef.name)
          }
          
        })
      }
      // console.log('keys',JSON.stringify(keys));
      // console.log('field',JSON.stringify(field));
      // console.log('fieldNameTitle',JSON.stringify(fieldNameTitle));
      
      setKeys(keys)
      setRowItem(fieldNameTitle)
      //  "[{\"uid\":\"dJIJvNkk\",\"propertyName\":\"10\",\"propertyModel\":\"11\",\"count\":\"12\",\"unit\":\"13\"}]"
      if(field.value && JSON.parse(field.value).length){
        const data = JSON.parse(field.value)
        // 在这里处理选择框回显 start
        // 1、先拿到选择框和字段和options
        // [{name:'Select8853088138667',options:[{name:'事假',value:'1'}]}]
        const selectNameOptions = []
        if(field.children && field.children.length){
          field.children.forEach(item=>{
            if(item.fieldDef.fieldType.type == 'Select'){
              selectNameOptions.push({
                name:item.fieldDef.name,
                options:item.fieldDef.options,
                customAttributes:item.fieldDef.customAttributes,
                attributes:item.fieldDef.attributes,
              })
            }
            
          })
        }
        //2、 拿data里的数据循环，给字选择组件的字段回显数据
        data.forEach(rowItem=>{
          selectNameOptions.forEach(selectNameOptionsItem=>{
            // 找到每一行里的选择字段，并给这个字段的值回显
            rowItem[selectNameOptionsItem.name] = getSelectLabel(selectNameOptionsItem.customAttributes,selectNameOptionsItem.attributes,selectNameOptionsItem.options,rowItem[selectNameOptionsItem.name])

          })

        })
        // 在这里处理选择框回显 end

        console.log('data',JSON.stringify(data));
        
        setTableData(data)
      }



    },[field])

    const getSelectLabel = (customAttributess,attributess,options,values)=>{
      // 如果是select，

        const customAttributes =
          typeof customAttributess == 'string'
            ? JSON.parse(customAttributess)
            : customAttributess;

      const attributes = typeof attributess == 'string'
      ? JSON.parse(attributess)
      : attributess;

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
          options,
          label,
          value,
          children,
        );

        if(!values){
          return
        }
        let keys = attributes.hasMultiple ? JSON.parse(values): [values];
        let resultArray = keys.map(key => result[key]);
        return resultArray.join(',') || '';
    }

    return (
      <View style={{}}>


        {
          tableData.map((item,index)=>{
            return <View key={index}>
            <View style={{backgroundColor:'#f6f9ff',padding:6}}><Text style={{color:'#007cf6'}}>{field.fieldDef.title + (index + 1)}</Text></View>
            {
              keys.map((itemC,indexC)=>{
                if(rowItem[itemC].type == 'Uploader'){
                  return <UploadFileView
                  type="detail"
                  detailTitle={rowItem[itemC].label}
                  data={getFileUrl(item[itemC])}></UploadFileView>
                }
                else{
                  return <DetailItem title={rowItem[itemC].label} key={indexC} detail={item[itemC]?String(item[itemC]):''} detailSize={15} style={{marginVertical:8}} otherTitleStyle={{marginRight:18,fontSize:15,color:'#888'}}></DetailItem>

                }
              })
            }
            </View>
          })
        }


      </View>
    )
  }


    // 获取右边的单位和值(表格单位没做)
    const getAfterTextAndValue = (item)=>{
      let AfterTextAndValue = ''
      AfterTextAndValue =(getValueShow(item) || item.value)
      if(JSON.parse(item.fieldDef.attributes).afterText ){
        AfterTextAndValue = AfterTextAndValue +JSON.parse(item.fieldDef.attributes).afterText
      }else{
        AfterTextAndValue =(getValueShow(item))
      }
      return AfterTextAndValue
    }


  return (
    <ScrollView
      style={{
        paddingHorizontal: 15,
        backgroundColor: '#fff',
      }}>
        {/* <TouchableOpacity onPress={()=>{
          console.log('formConfig.fields',JSON.stringify(formConfig.fields));
        }}><Text>测试</Text></TouchableOpacity> */}
      {formConfig.fields
        ? formConfig.fields.map((item, index) => {
          console.log(index);
           
          if(index==formConfig.fields.length-1){
            // toast.hide();
          }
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
                                  // (getValueShow(itemC) || itemC.value) + (JSON.parse(itemC.fieldDef.attributes).afterText || '')
                                  getAfterTextAndValue(itemC)
                                }
                                detailSize={15} style={{marginVertical:8}} otherTitleStyle={{marginRight:18,fontSize:15,color:'#888'}}
                                ></DetailItem>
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
                        (item.fieldDef.fieldType.type == 'RangePicker' && JSON.parse(item.fieldDef.attributes).timeScale != 'hours') && <RangePickerDetail key={index + 'other'} value={item.value}/>
                      }
                      {/* 时间范围组件_小时 */}
                      {
                        (item.fieldDef.fieldType.type == 'RangePicker' && JSON.parse(item.fieldDef.attributes).timeScale == 'hours') && <RangePickerDetailHours key={index + 'other'} value={item.value}/>
                      }
                      {/* 表格组件 */}
                      {
                        item.fieldDef.fieldType.type == 'Table' && <TableDetail key={index + 'other'} field={item}/>
                      }
                       {/* 文字提示组件不展示 */}
                       {
                        item.fieldDef.fieldType.type == 'ToolTip' && null
                      }
                      {/* 其它组件回显 */}
                      {
                        ['Uploader','RangePicker','Table','ToolTip'].includes(item.fieldDef.fieldType.type) == false &&<DetailItem
                        key={index + 'other'}
                        title={item.fieldDef.title}
                        detail={
                          getAfterTextAndValue(item)
                        }
                       detailSize={15} style={{marginVertical:8}} otherTitleStyle={{marginRight:18,fontSize:15,color:'#888'}}
                        ></DetailItem>
                      }

                    </View>
                  )}
                </View>
              );
            }
          })
        : 
          <View></View>}
    </ScrollView>
  );
});
