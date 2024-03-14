import {
  lazy,
  useRef,
  forwardRef,
  useImperativeHandle,
  useState,
  useEffect,
} from 'react';
import {
  Text,
  View,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Dimensions,
  KeyboardAvoidingView,
  Keyboard,
} from 'react-native';
import FormUseItem from './FormSelectItem';
import {RuleOperator} from './formDefStore';

// 动态组件
export default FormUse = forwardRef((props, ref) => {
  //   const getRuturnData = async () => {};
  //   const toInitData = (formData, pageType = 'add') => {};
  //   useImperativeHandle(ref, () => ({
  //     getRuturnData,
  //     toInitData,
  //   }));

  //   表单的数据
  const [formData, setFormData] = useState({});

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
    setFormData({...formData, ...formDatas});
  };

  //   渲染数据
  const [formConfig, setFormConfig] = useState({});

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
          if (childRule.compareVal?.includes(value)) {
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
  const getSelectOptions = customAttributes => {
    let options = [];
    let customAttributesNew = JSON.parse(customAttributes);
    if (customAttributesNew.optionsType == 'Dict') {
      options = customAttributesNew.options;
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
    let formConfigs = props.formConfig;
    initFormData(formConfigs.fields);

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
    // 再根据配置规则进行初始化
    formConfigs.fields.forEach(field => {
      handleRules(field.fieldDef, field.value);
    });

    setFormConfig(formConfigs);
  }, [props.formConfig]);

  return (
    <View>
      {formConfig.fields
        ? formConfig.fields.map((item, index) => {
            if (item.fieldDef.fieldType.type == 'ColumnLayout') {
              return (
                <View>
                  {item.fieldDef.children.map((itemC, indexC) => {
                    return (
                      <FormUseItem
                        itemData={itemC}
                        key={indexC}
                        data={formData[itemC.name]}
                        items={
                          itemC.customAttributes
                            ? getSelectOptions(itemC.customAttributes)
                            : {}
                        }
                        label={itemC.title}
                        rightLabel=" "
                        type={itemC.fieldType.type}
                        require={JSON.parse(itemC.attributes).required}
                        spliteLine={true}
                        onChangeText={text => {
                          setFormData({...formData, [itemC.name]: text});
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
                      ? getSelectOptions(item.fieldDef.customAttributes)
                      : {}
                  }
                  label={item.fieldDef.title}
                  rightLabel=" "
                  type={item.fieldDef.fieldType.type}
                  require={JSON.parse(item.fieldDef.attributes).required}
                  spliteLine={true}
                  onChangeText={text => {
                    console.log(text);
                    setFormData({...formData, [item.fieldDef.name]: text});
                  }}
                />
              );
            }
          })
        : null}
    </View>
  );
});
