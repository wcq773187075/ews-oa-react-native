// 消费明细二级组件
import React, {useRef, useState, useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
  TextInput,
  Alert,
} from 'react-native';
import SpliteLine from '../../../component/SpliteLine';
import {useNavigation} from '@react-navigation/native';
import {useRoute} from '@react-navigation/native';

const CostDetailsComponents = ({
  data,
  onHandleDelete = () => {},
  pageState,
}) => {

  const navigation = useNavigation();

    // 点击进入编辑页面
    const handleTouchNav = ()=>{
      // 只有在新增页面查看的时候才去编辑页面
      if(pageState == 'add'){
        navigation.navigate('ConsumptionDetails',{
          formData:data.formData,
          editId:data.id,
          type:'edit'
        })
      }else {
        navigation.navigate('ConsumptionDetails',{
          formData:data.formData,
          editId:data.id,
          type:'detail',
        })
      }
    }
    const isHasInvoice = ()=>{
      let has = false

      if(data && data.formData && data.formData.invoices && data.formData.invoices.length){
        has = true
      }

      return has
    }

  const TypeDetails = ({}) => {
    return (
      <View style={typeStyles.contain}>
        <TouchableOpacity style={{width: 30}} onPress={() => {console.log(999);}}>
          <View
            style={{
              width: 26,
              height: 26,
              backgroundColor: data.formData.consumptionTypeInfo.iconColor? data.formData.consumptionTypeInfo.iconColor:'#e1d8e6',
              borderRadius: 13,
              justifyContent: 'center',
            }}>
            <Text
              style={{
                fontSize: 16,
                fontFamily: 'iconfont',
                textAlign: 'center',
                color: 'white',
              }}>
              {'\ue697'}
            </Text>
          </View>
        </TouchableOpacity>
        <TouchableOpacity style={{flex: 1}} onPress={()=>{handleTouchNav()}}>
          <View style={typeStyles.title}>
            <Text style={typeStyles.titleLeft}>{data.costType}</Text>
            <Text style={[typeStyles.titleRight, {fontWeight: 600}]}>
              {parseFloat(data.formData.amount).toFixed(2)}元
            </Text>
          </View>
          {data.otherShow && data.otherShow.length?(
            <View>
              {data.otherShow.map((item,index)=>{
                return (
                  <Text style={typeStyles.contentText} key={index}>{item.label}：{item.value} </Text>
                )
              })}
            </View>
          ):null}
          <View style={{flexDirection:'row',justifyContent:'space-between',paddingRight:15}}>

          {isHasInvoice()==true?(<View style={typeStyles.invoice}>
            <Text style={{textAlign: 'center', color: '#888'}}>已有发票</Text>
          </View>):null}
          {pageState=='add'?( <TouchableOpacity
          style={{width: 20, paddingTop: 3, marginTop: 8}}
          onPress={() => {

             Alert.alert("提示", "确认删除费用?", [
                                                          { text: '取消', onPress: () => console.log('取消') },
                                                          {
                                                            text: '确认', onPress: async() => {
                                                              onHandleDelete(data)
                                                            }
                                                          },
                                                        ])

           
            }}>
          <Text
            style={{
              fontSize: 23,
              color:'red',
              fontFamily: 'iconfont',
            }}>
            {'\ue66a'}
          </Text>
          
        </TouchableOpacity>):null}

          </View>

          <View style={{marginTop:5}}>
          <SpliteLine></SpliteLine>
          </View>
         
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.background}>
      {/* <TouchableOpacity onPress={()=>{
        console.log('data',JSON.stringify(data));
      }}><Text>测试</Text></TouchableOpacity> */}
      <View style={styles.contain}>
      
       
        <View style={{flex: 1, marginBottom: 10}}>
          <TypeDetails></TypeDetails>
        </View>
      </View>
      {/* 下划线 */}
      <SpliteLine lineStyle={styles.lineStyle}></SpliteLine>
    </View>
  );
};

export default CostDetailsComponents;

const styles = StyleSheet.create({
  lineStyle: {
    borderStyle: 'dashed',
  },
  background: {
    backgroundColor: 'white',
    paddingHorizontal: 16,
  },
  contain: {
    display: 'flex',
    flexDirection: 'row',
  },
});

const typeStyles = StyleSheet.create({
  contain: {
    display: 'flex',
    flexDirection: 'row',
    marginTop: 10,
  },
  title: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  titleLeft: {
    fontSize: 16,
    color: '#101010',
  },
  titleRight: {
    fontSize: 16,
    color: '#101010',
  },
  contentText: {
    color: '#888888',
    lineHeight: 24,
  },
  invoice: {
    backgroundColor: '#F0F0F0',
    width: 80,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    marginTop: 10,
  },
});
