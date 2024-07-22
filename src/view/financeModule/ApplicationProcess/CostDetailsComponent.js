import React, {useRef, useState, useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
  TextInput,
} from 'react-native';
import SpliteLine from '../../component/SpliteLine';
import {useNavigation} from '@react-navigation/native';
import {useRoute} from '@react-navigation/native';
import CostDetailsComponents from './components/CostDetailsComponents';

const CostDetailsComponent = ({
  value,
  placeholder,
  onConfirm,
  format,
  disabled,
  filedName,
  label,
  config,
}) => {
  const navigation = useNavigation();
  const route = useRoute();

  const [data, setData] = useState([]);
  // 页面状态，新增/详情，如果是新增，则需要点击后进入编辑页面
  const [pageState, setPageState] = useState(config.pageState);


  useEffect(() => {
    // 计算合计总额
    let totalAmounts = 0;
    data.forEach(item => {
      totalAmounts += Number(item.costAmount);
    });
    setTotalAmount(totalAmounts);
  }, [data]);

  // 计算合计总额
  const [totalAmount, setTotalAmount] = useState(0);

  // 根据数据设置回显数据
  const handleShowData = costInfoArr => {
    if (costInfoArr && costInfoArr.length) {
      let result = [];
      costInfoArr.forEach(costInfo => {
        let itemResult = {
          costAmount: '',
          costType: '',
          otherShow: [],
          id:costInfo.id || Math.random(),
          formData:costInfo.formData
        };
        // 把相同样式展示的数据过滤出来
        let showData = costInfo.detailData.filter(item => {
          return item.show != false;
        });
        itemResult.otherShow = showData;
        // 找到消费类型
        let costType = costInfo.detailData.find(item => {
          return item.label == '费用类型';
        });
        if (costType) {
          itemResult.costType = costType.value;
        }
        // 找到消费金额
        let costAmount = costInfo.detailData.find(item => {
          return item.label == '金额';
        });
        if (costAmount) {
          itemResult.costAmount = costAmount.value;
        }

        result.push(itemResult);
      });

      setData(result);
    }
  };

  const [consumptionDetailsInfo, setConsumptionDetailsInfo] = useState([]);
  // 处理数据
  useEffect(() => {
    if (JSON.stringify(value) != JSON.stringify(consumptionDetailsInfo)) {
      handleShowData(consumptionDetailsInfo);
      onConfirm(consumptionDetailsInfo);
    }
  }, [consumptionDetailsInfo]);

  //   双向绑定
  useEffect(() => {
    if (JSON.stringify(value) != JSON.stringify(consumptionDetailsInfo)) {
      setConsumptionDetailsInfo(value);
    }
  }, [value]);

  useEffect(() => {
    // 从费用明细页面回来
    if (route.params && route.params.type == 'ConsumptionDetails') {
      let orginData = JSON.parse(JSON.stringify(consumptionDetailsInfo))
      console.log('orginData',orginData);
      // 找找是不是编辑
      let editIndex; 
      orginData.forEach((item,index)=>{
        if(item.id == route.params.data.id ){
          editIndex =index
        }
      })
      if(editIndex || editIndex==0){
        orginData[editIndex] = route.params.data
      }else{
        orginData.push(route.params.data)
      }

      setConsumptionDetailsInfo(pre => {
        return [...orginData];
      });
    }
  }, [route.params]);

  const handleToSelect = () => {
    // ConsumptionDetails
    navigation.navigate('CostType', {});
  };

  // 删除选中
  const handleDelete = item => {
    // TODO，有数据了做上删除操作
    // setData(pre => {
    //   return [
    //     ...pre.filter(itemC => {
    //       return item.id != itemC.id;
    //     }),
    //   ];
    // });


    setConsumptionDetailsInfo(pre => {
      return [
        ...pre.filter(itemC => {
          return item.id != itemC.id;
        }),
      ];
    })

    // 编辑表单数据
    console.log(JSON.stringify(item));
    console.log(JSON.stringify(consumptionDetailsInfo));
  };



  return (
    <View>
      {/* <TouchableOpacity onPress={()=>{
        console.log(JSON.stringify(value));
        console.log(JSON.stringify(data));
        }}>
        <Text>测试</Text>
      </TouchableOpacity> */}
      <View style={[styles.background]}>
        <View style={[styles.label]}>
          <View style={{marginRight: 30, flexDirection: 'row'}}>
            <Text style={styles.lableFont}>{label}</Text>
            <Text style={{color: 'red', width: 8}}>{'*'}</Text>
          </View>
          <TouchableOpacity
            style={styles.picker}
            onPress={() => {
              handleToSelect();
            }}>
            <Text
              style={{
                padding: Platform.OS == 'ios' ? 15 : 10,
                paddingLeft: 24,
                flex: 1,
                fontSize: 16,
                color: '#ccc',
              }}></Text>
            <Text
              style={{
                paddingHorizontal: 15,
                paddingVertical: 6,
                borderColor: '#007BF6',
                color: '#007BF6',
                borderWidth: 1,
                borderRadius: 4,
                marginRight: 10,
                textAlignVertical: 'center',
              }}>
              添加消费
            </Text>
          </TouchableOpacity>
        </View>
        <SpliteLine
          style={styles.line}
          lineStyle={styles.lineStyle}></SpliteLine>
        {/* 合计总额 */}
        <View style={[styles.label]}>
          <View style={{marginRight: 30, flexDirection: 'row'}}>
            <Text
              style={[styles.lableFont, {color: '#101010', fontWeight: 700}]}>
              合计总额
            </Text>
          </View>
          <View style={styles.picker}>
            <Text
              style={{
                padding: Platform.OS == 'ios' ? 15 : 10,
                paddingLeft: 24,
                flex: 1,
                fontSize: 16,
                color: '#ccc',
              }}></Text>
            <Text
              style={{
                paddingHorizontal: 15,
                paddingVertical: 6,
                textAlignVertical: 'center',
                color: '#F77B01',
                fontWeight: 700,
                fontSize: 16,
              }}>
              {totalAmount}
            </Text>
          </View>
        </View>
        <SpliteLine
          style={styles.line}
          lineStyle={styles.lineStyle}></SpliteLine>

        {/* 选中的数据 */}
        {data.length ? (
          <View>
            {data.map((item, index) => {
              return (
                  <CostDetailsComponents
                    data={item}
                    key={index}
                    pageState={pageState}
                    onHandleDelete={value => {
                      handleDelete(value);
                    }}
                  />
              );
            })}
          </View>
        ) : null}
        {/* 是否展示下划线 */}
        <SpliteLine style={styles.line}></SpliteLine>
      </View>
    </View>
  );
};

export default CostDetailsComponent;

const styles = StyleSheet.create({
  line: {
    paddingLeft: 16,
    paddingRight: 16,
  },
  lineStyle: {
    borderStyle: 'dashed',
  },
  label: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 15,
    flex: 1,
    height: 60,
  },
  picker: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    minHeight: 30,
  },

  background: {
    backgroundColor: 'white',
  },
  container: {
    flex: 1,
  },
  lableFont: {
    color: '#000000',
    fontSize: 16,
  },
  inputIOS: {
    fontSize: 15,
    padding: 15,
  },
  inputAndroid: {
    fontSize: 15,
    padding: 10,
  },
});

const stylesApprol = StyleSheet.create({
  contain: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f8f8f8',
    marginTop: 10,
    height: 40,
    alignItems: 'center',
    paddingLeft: 10,
  },
  title: {
    width: 180,
  },
});
