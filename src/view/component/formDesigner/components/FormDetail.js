import {
  forwardRef,
  useState,
  useEffect,
  useImperativeHandle
} from 'react';
import {
  View,
  ScrollView
} from 'react-native';
import FormUseItem from './FormSelectItem';
import {RuleOperator} from './formDefStore';
import Toast from 'react-native-toast-hybrid';
import { getDictValueList } from '../../../../request/api/dict';
import { apiGet } from '../../../../request/http';
import DetailItem from './DetailItem';
import UploadFileView from './UploadFileView';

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

    const convertTreeToMap = (tree, label, value, children) =>{
      let result = {};
      function traverse(node, label, value, children) {
        result[node[value]] = node[label];
        if (node[children] && node[children].length > 0) {
          node[children].forEach((child) => {
            traverse(child, label, value, children);
          });
        }
      }
      if(tree && tree.length > 0) {
        tree.forEach((ele) => {
          traverse(ele, label, value, children);
        });
      }
      return result;
    }
    const getValueShow = (item) => {
      // 如果是select，
      if (item.fieldDef.fieldType.type === "Select") {
        if (item.fieldDef.customAttributes === "") {
          return;
        }
        const customAttributes = JSON.parse(item.fieldDef.customAttributes);
        let label = "name";
        let value = "value";
        let children = "children";
        if (customAttributes.optionsType === "Dynamic") {
          label = customAttributes.dynamicConfig.label;
          value = customAttributes.dynamicConfig.value;
          children = customAttributes.dynamicConfig.children;
        } else if (customAttributes.optionsType === "Static") {
          label = "label";
          value = "_value";
          children = "children";
        }
        let result = convertTreeToMap(
          customAttributes.options,
          label,
          value,
          children
        );
        let keys = item.value ? item.value.split(",") : [];
        let resultArray = keys.map((key) => result[key]);

        if(item.fieldDef.title == '紧急程度'){
          console.log('紧急程度',keys);
          console.log('紧急程度',resultArray);
        }
        return resultArray.join(",") || '--';
      }
      return item.value || '--';
    };

  //   表单的数据
  const [formData, setFormData] = useState({});

  //   渲染数据
  const [formConfig, setFormConfig] = useState({});

  // 拿到文件的Url
  const getFileUrl = (filesStr)=>{
    let files = []
    try {
      files = Array.from(JSON.parse(
        filesStr
      )) 
    } catch (error) {
      files = [];
    }
    return files
  }


  //   拿到了渲染表单的数据,开始处理
  useEffect(() => {
    console.log('拿到了数据',JSON.stringify(props.formConfig));
    if(props.formConfig && props.formConfig.fields){
      setFormConfig(props.formConfig)
    }
    
  }, [props.formConfig]);

  return (
    <ScrollView style={{paddingVertical: 10,paddingHorizontal: 15,backgroundColor: '#fff',}}>

      {formConfig.fields
        ? formConfig.fields.map((item, index) => {
            if (item.fieldDef.fieldType.type == 'ColumnLayout') {
              return (
                <View>
                  {item.fieldDef.children.map((itemC, indexC) => {

                    // return (
                    //   <DetailItem key={indexC+'Children'} title={itemC.fieldDef.title} detail={
                    //     getValueShow(itemC)
                    //   }></DetailItem>
                    // );

                    return <View key={index} >
                      {item.fieldDef.fieldType.type == 'Uploader'?(
                        <UploadFileView
                          type="detail"
                          detailTitle={itemC.fieldDef.title}
                          data={getFileUrl(itemC.value)}></UploadFileView>
                        ):(<DetailItem key={indexC+'Children'} title={itemC.fieldDef.title} detail={
                          getValueShow(itemC)
                        }></DetailItem>)}
                    </View>

                  })}
                </View>
              );
            } else {
              return <View key={index} >
                {item.fieldDef.fieldType.type == 'Uploader'?(
                  <UploadFileView
                    type="detail"
                    detailTitle={item.fieldDef.title}
                    data={getFileUrl(item.value)}></UploadFileView>
                  ):(<DetailItem key={index} title={item.fieldDef.title} detail={
                  getValueShow(item)
                }></DetailItem>)}
              </View>
                 
    
            }
          })
        : null}
    </ScrollView>
  );
});
