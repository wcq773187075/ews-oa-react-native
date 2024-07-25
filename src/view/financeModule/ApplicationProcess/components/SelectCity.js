// 选择城市页面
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

export default SelectCity = ({navigation,route}) => {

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
  const initCity = async () => {
    const params = [
      {
        fieldName: 'parentId',
        operator: 'NUL',
      },
    ];
    toast.loading('数据加载中');
    const res = await getChinaCity(params);
    toast.hide();

    if (res.data.success) {
      console.log('城市数据',JSON.stringify(res.data.data));
      setCityList(res.data.data);
    } else {
      Toast.error(res.data.msg);
    }
  };

  //   获取该城市的下一级
  const getLowerLevel = async city => {
    if (!city.leaf) {
      // 先处理导航栏逻辑
      setHeaderList([...headerList, {...city}]);
      // 如果不是叶子节点，请求下一次数据
      const params = [
        {
          fieldName: 'parentId',
          operator: 'EQ',
          value: city.id,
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
    }else{
      // 否则,完成选择,携带参数跳转回去
      navigation.navigate(pageNavTo,{
        type:'CitySelectPage',
        data:city
      })
    }
  };

  //   每条数据的渲染
  const CityItem = ({city}) => {
    return (
      <TouchableOpacity
        style={stylesCityItem.contain}
        onPress={() => {
          getLowerLevel(city);
        }}>
        <Text style={{color: '#5a5961', fontSize: 16}}>{city.title}</Text>
        {!city.leaf ? (
          <Text
            style={{fontFamily: 'iconfont', color: '#565b61', fontSize: 20}}>
            {'\ue6ea'}
          </Text>
        ) : null}
      </TouchableOpacity>
    );
  };

  //   导航
  const [headerList, setHeaderList] = useState([]);
  // 根据导航跳转
  const handleNavHeader = async city => {
    // 找到当前的index,截取包括当前index之前的数据，保留下来
    const index = headerList.findIndex(item => item.id === city.id);
    const newArray = headerList.slice(0, index + 1);
    setHeaderList(newArray);
    const params = [
      {
        fieldName: 'parentId',
        operator: 'EQ',
        value: city.id,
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
  };
  const NavigateHeader = () => {
    return (
      <View style={stylesHeader.contain}>
        {headerList.length ? (
          <View style={{flexDirection: 'row', flexWrap: 'wrap'}}>
            <TouchableOpacity
              style={stylesHeader.containText}
              onPress={() => {
                initCity();
                setHeaderList([]);
              }}>
              <Text
                style={[
                  stylesHeader.headerText,
                  {color: headerList.length ? '#3456cb' : null},
                ]}>
                全部
              </Text>
            </TouchableOpacity>
            {headerList.map((item, index) => {
              return (
                <TouchableOpacity
                  style={stylesHeader.containText}
                  key={item.id}
                  onPress={() => {
                    handleNavHeader(item);
                  }}>
                  <Text
                    style={[stylesHeader.headerText, {marginHorizontal: 4}]}>
                    /
                  </Text>
                  <Text
                    style={[
                      stylesHeader.headerText,
                      {
                        color:
                          index == headerList.length - 1 ? null : '#3456cb',
                      },
                    ]}>
                    {item.title}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        ) : null}
      </View>
    );
  };

  useEffect(() => {
    initCity();
  }, []);

  return (
    <SafeAreaView edges={['bottom']} style={{flex: 1}}>
      <SearchInput
        onFocus={() => {
          navigation.navigate('SearchCity', {
            pageNavTo: pageNavTo, //返回到那里
          });
        }}></SearchInput>
      {/* 城市分级导航 */}
      <NavigateHeader />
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
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
