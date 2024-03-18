import {forwardRef, useState, useEffect, useImperativeHandle} from 'react';
import {View, TouchableOpacity, Text} from 'react-native';
import FormUseItem from './FormSelectItem';
import {RuleOperator} from './formDefStore';
import Toast from 'react-native-toast-hybrid';
import {getDictValueList} from '../../../../request/api/dict';
import {apiGet} from '../../../../request/http';

// 动态组件
export default FormUse = forwardRef((props, ref) => {
  /**
   * 表单校验
   */
  const validateForm = () => {
    let pass = true;
    // 找到需要必填的属性
    let requiredAttrubutes = [];
    formConfig.fields.forEach(item => {
      if (item.fieldDef.fieldType.type == 'ColumnLayout') {
        item.fieldDef.children.forEach(itemC => {
          if (JSON.parse(itemC.attributes).required == true) {
            requiredAttrubutes.push({
              value: itemC.name,
              title: itemC.title,
            });
          }
        });
      } else {
        if (JSON.parse(item.fieldDef.attributes).required == true) {
          requiredAttrubutes.push({
            value: item.fieldDef.name,
            title: item.fieldDef.title,
          });
        }
      }
    });
    requiredAttrubutes.forEach(item => {
      if (!formData[item.value]) {
        Toast.error('请完成' + item.title);
        pass = false;
        return;
      }
    });

    console.log(requiredAttrubutes);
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
      } else {
        item.fieldDef.children.forEach(itemC => {
          itemC.value = formData[itemC.fieldDef.name];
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
      if (field.fieldDef.fieldType.type === 'ColumnLayout') {
        //判断有没有children
        if (field.children && field.children.length > 0) {
          initFormData(field.children);
        }
      } else {
        formDatas[field.fieldDef.name] = field.value;
      }
    });
    setTheFormData({...formData, ...formDatas});
  };

  //   渲染数据
  const [formConfig, setFormConfig] = useState({});

  const setFormData = data => {
    formData.value = JSON.parse(JSON.stringify(data));
    initFormFields(props.formConfig.fields, formData.value);
    // 再根据配置规则进行初始化
    props.formConfig.fields.forEach(field => {
      handleRules(field.fieldDef, field.value);
    });
  };
  const handleFormFieldChange = (value, field) => {
    field.value = value;
    handleRules(field.fieldDef, value);
  };

 
  // 初始化select的options
  const initSelectOptions = async fieldDef => {

    if (!fieldDef.customAttributes || fieldDef.customAttributes === '') {
      return;
    }
    // console.log('执行了09', fieldDef.customAttributes);

    let _customAttributes = JSON.parse(
      fieldDef.customAttributes
    );
    // console.log('执行了10', _customAttributes);
    // console.log('执行了11',  _customAttributes.optionsType);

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
            _customAttributes.dynamicConfig.paramValue === null)
        ) {
          return;
        }
        url = _customAttributes.dynamicConfig.hasParam
          ? _customAttributes.optionsParam +
            _customAttributes.dynamicConfig.paramValue
          : _customAttributes.optionsParam;

        const res = await apiGet(url);
        if (res.data.success) {
          _customAttributes.options = res.data.data;
         
        }
      } else if (_customAttributes.optionsType === 'Static') {
        _customAttributes.options = _customAttributes.options.map(item => {
          return {
            name: item.label,
            value: item._value,
          };
        });

      }
     
      console.log('处理数据',_customAttributes.optionsType,_customAttributes);
      return _customAttributes
    }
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
    const customAttributes = JSON.parse(field.fieldDef.customAttributes);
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
    console.log(result, 'convertToMap');
    return result[field.value];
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
            formData.value[defItem.fieldDef.name] = value;
          } else {
            handleFormFieldChange(actionItm.value ?? '', defItem);
            formData.value[defItem.fieldDef.name] = actionItm.value;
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
          const customAttributes = JSON.parse(
            defItem.fieldDef.customAttributes,
          );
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
  };

  //   根据配置规则进行初始化
  const handleRules = (componentConfig, value) => {
    // 判断customAttributes
    if (componentConfig.customAttributes === '') {
      // 如果customAttributes不是一个对象，直接return
      return;
    }
    // 如果customAttributes是一个对象，将customAttributes转为对象
    const customAttributes = JSON.parse(
      JSON.stringify(JSON.parse(componentConfig.customAttributes)),
    );
    // 拿到childrenRules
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
                  withItem.type,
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
                  otherItem.type,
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

  //   获取选择框的可选值
  const getSelectOptions = async customAttributes => {
    let options = [];
    let customAttributesNew = JSON.parse(customAttributes);
    if (
      customAttributesNew.optionsType == 'Dict' &&
      customAttributesNew.optionsParam
    ) {
      // options = customAttributesNew.options;
      console.log(88888888, [customAttributesNew.optionsParam]);
      const res = await getDictValueList([customAttributesNew.optionsParam]);
      if (res) {
        options = res[customAttributesNew.optionsParam];
        console.log(9999999, options);
        console.log(1010101, customAttributesNew.options);
      } else {
        Toast.error('数据获取失败，请刷新重试或联系管理员');
      }
    } else if (customAttributesNew.optionsType == 'Static') {
      options = customAttributesNew.options.map(item => {
        return {
          name: item.label,
          value: item._value,
        };
      });
    } else if (customAttributesNew.optionsType == 'Dynamic') {
    }

    return options;
  };

  //   拿到了渲染表单的数据,开始处理
  useEffect(() => {
    if (props.formConfig && props.formConfig.fields) {
      let formConfigs = JSON.parse(JSON.stringify(props.formConfig));
      //   初始化表单数据绑定的键名和键值
      // initFormData(formConfigs.fields);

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

      // formConfigs.fields.forEach(async (field,index) => {
      //   if (
      //     field.fieldDef.customAttributes &&
      //     field.fieldDef.customAttributes !== ""
      //   ) {
      //     // let _customAttributes = JSON.parse(field.fieldDef.customAttributes);
      //     field.fieldDef.customAttributes = await initSelectOptions(field.fieldDef)
      //   }else if(field.fieldDef.fieldType.type === 'ColumnLayout'){
      //     //判断有没有children
      //     if (field.children && field.children.length > 0) {
      //       field.children.forEach(async item=>{
      //         item.fieldDef.customAttributes = await initSelectOptions(item.fieldDef)

      //       })
      //     }
      //   }

      //   // handleRules(field.fieldDef, field.value);
      // });

      // 配置下拉框的可选值
      const processFields = async (formConfigs) => {
        // await Promise.all(
        //   formConfigs.fields.map(async (field, index) => {
        //     if (
        //       field.fieldDef.customAttributes &&
        //       field.fieldDef.customAttributes !== ''
        //     ) {
        //       field.fieldDef.customAttributes = await initSelectOptions(
        //         field.fieldDef,
        //       );
        //     } 
        //     // else if (field.fieldDef.fieldType.type === 'ColumnLayout') {
        //     //   if (field.children && field.children.length > 0) {
        //     //     await Promise.all(
        //     //       field.children.map(async item => {
        //     //         item.fieldDef.customAttributes = await initSelectOptions(
        //     //           item.fieldDef,
        //     //         );
        //     //         console.log(99999,item.fieldDef.customAttributes);
        //     //       }),
        //     //     );
        //     //   }
        //     // }
        //   }),
        // );

     
            // let result = []
          //   for (let field of formConfigs.fields) {

          //    if (field.fieldDef.fieldType.type === 'ColumnLayout') {
          //     if (field.children && field.children.length > 0) {

          //       field.children = await new Promise((resolve)=>{
          //         field.children.map(async item => {
          //           if(item.fieldDef.customAttributes){
          //             item.fieldDef.customAttributes = await initSelectOptions(
          //               item.fieldDef,
          //             );
          //             resolve(item)
          //           }
          //         })
          //       })

          //     }
          //   }
          //   console.log('处理后的数据',JSON.stringify(field));


          // }


          let result = []
          for (let field of formConfigs.fields) {
            if (field.fieldDef.fieldType.type === 'ColumnLayout') {
              if (field.children && field.children.length > 0) {
                await Promise.all(field.children.map(async item => {
                  if (item.fieldDef.customAttributes) {
                    item.fieldDef.customAttributes = await initSelectOptions(item.fieldDef);
                  }
                }));


              }
            }
            result.push(JSON.parse(JSON.stringify(field))) 
          }
          formConfigs.fields = result


          // const result = await handleInitSelectOptions2(formConfigs)

          console.log('result9999',JSON.stringify(result));
    
          // formConfigs.fields = result
        // console.log(222222,JSON.stringify(formConfigs));
        setFormConfig(formConfigs);



      };
      processFields(formConfigs);
      // setFormConfig(formConfigs);
      // console.log('处理后的数据',JSON.stringify(formConfigs));
    }
  }, [props.formConfig]);

  return (
    <View>
      <TouchableOpacity
        onPress={() => {
          console.log(JSON.stringify(formConfig));
        }}>
        <Text>打印</Text>
      </TouchableOpacity>

      {formConfig.fields
        ? formConfig.fields.map((item, index) => {
            if (item.fieldDef.fieldType.type == 'ColumnLayout') {
              return (
                <View>
                  {item.children.map((itemC, indexC) => {
                    return (
                      <FormUseItem
                        itemData={itemC}
                        key={indexC + 'children'}
                        data={formData[itemC.fieldDef.name]}
                        items={
                          itemC.fieldDef.customAttributes
                            ? (JSON.parse(JSON.stringify(itemC.fieldDef.customAttributes))
                                .options
                              ? JSON.parse(
                                  JSON.stringify(itemC.fieldDef.customAttributes),
                                ).options
                              : JSON.parse(itemC.fieldDef.customAttributes).options)
                            : {}
                        }
                        label={itemC.fieldDef.title}
                        rightLabel={
                          JSON.parse(itemC.fieldDef.attributes).afterText
                        }
                        type={itemC.fieldDef.fieldType.type}
                        require={JSON.parse(itemC.fieldDef.attributes).required}
                        spliteLine={true}
                        onChangeText={text => {
                          setTheFormData({...formData, [itemC.fieldDef.name]: text});
                        }}
                      />
                    );
                  })}
                </View>
              );
            } else {
              return (
                <FormUseItem
                  itemData={item}
                  key={index}
                  data={formData[item.fieldDef.name]}
                  items={
                    item.fieldDef.customAttributes
                      ? JSON.parse(
                          JSON.stringify(item.fieldDef.customAttributes),
                        ).options
                        ? JSON.parse(
                            JSON.stringify(item.fieldDef.customAttributes),
                          ).options
                        : JSON.parse(item.fieldDef.customAttributes).options
                      : {}
                  }
                  label={item.fieldDef.title}
                  rightLabel={JSON.parse(item.fieldDef.attributes).afterText}
                  type={item.fieldDef.fieldType.type}
                  require={JSON.parse(item.fieldDef.attributes).required}
                  spliteLine={true}
                  onChangeText={text => {
                    setTheFormData({...formData, [item.fieldDef.name]: text});
                  }}
                />
              );
            }
          })
        : null}
    </View>
  );
});
