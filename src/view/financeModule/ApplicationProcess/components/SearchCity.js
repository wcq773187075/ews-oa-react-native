// 搜索城市页面
import React, {useRef, useState, useEffect} from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Platform,
  TextInput,
  ScrollView,
} from 'react-native';
import SearchInput from '../../../component/SearchInput';
import {SafeAreaView} from 'react-native-safe-area-context';
import {getChinaCity} from '../../../../request/api/financeModule/componentApi';
import Toast, {useToast} from 'react-native-toast-hybrid';

export default SearchCity = ({navigation,route}) => {
  // 完成城市选择后,返回到哪个页面
  const [pageNavTo, setPageNavTo] = useState(null);

  useEffect(()=>{
    if(route.params.pageNavTo){
      setPageNavTo(route.params.pageNavTo)
    }
  },[route.params])


  const toast = useToast();
  const [cityList, setCityList] = useState([]);
  // 获取城市树
  const initCity = async text => {
    if (text) {
      const params = [
        {
          fieldName: 'title',
          operator: 'LIKE',
          value: text,
        },
        {
          fieldName: 'leaf',
          operator: 'EQ',
          value: true,
        },
      ];
      toast.loading('数据加载中');
      const res = await getChinaCity(params);
      toast.hide();

      if (res.data.success) {
        setCityList(res.data.data);
      } else {
        Toast.error(res.data.msg);
      }
    } else {
      setCityList([]);
    }
  };

  //   每条数据的渲染
  const CityItem = ({city}) => {
    return (
      <TouchableOpacity style={stylesCityItem.contain} onPress={() => {
        navigation.navigate(pageNavTo,{
          type:'CitySelectPage',
          data:city
        })
      }}>
        <Text style={{color: '#112032', fontSize: 16}}>{city.title}</Text>
        {/* <Text style={{color: '#112032', fontSize: 16}}>{city.title}</Text> */}
      </TouchableOpacity>
    );
  };

  const [pageFrom, setPageFrom] = useState(null);
  return (
    <SafeAreaView edges={['bottom']} style={{flex: 1}}>
      <SearchInput
        autoFocus={true}
        onChangeText={text => {
          initCity(text);
        }}></SearchInput>
      {/* 选择城市 */}
      <ScrollView style={styles.contain}>
        {cityList.length ? (
          <View>
            {cityList.map(item => {
              return <CityItem key={item.id} city={item} />;
            })}
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  contain: {
    backgroundColor: 'white',
  },
});

const stylesHeader = StyleSheet.create({
  contain: {
    backgroundColor: 'white',
    paddingVertical: 20,
    flexDirection: 'row',
    paddingHorizontal: 16,
    flexWrap: 'wrap',
  },
  headerText: {
    fontSize: 16,
  },
  containText: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});

const stylesCityItem = StyleSheet.create({
  contain: {
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#dfdfdf',
    paddingVertical: 14,
    marginHorizontal: 16,
  },
});
