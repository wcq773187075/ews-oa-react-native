// 延时服务
import { StyleSheet, ScrollView, Text, View, TextInput, FlatList, Dimensions, ActivityIndicator, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import BottomLine from '../../../component/BottomLine';
import SearchInput from '../../../component/SearchInput';
import { useFocusEffect } from '@react-navigation/native';
import Api from '../../../../request/api/Api';
import { apiPost } from '../../../../request/http';
import { da, it } from 'date-fns/locale';
import SpliteLine from '../../../component/SpliteLine';
import { format } from 'date-fns';

export default function DelayService({ route, navigation }) {
    const [data, setData] = useState([])
    const [page, setPage]=useState(1)
    const [param,setParam]=useState({
        page:page,
        size:10,
        query:[
    
        ]
      })
    
      const fetchData=(isFirst)=>{
       
        if(isFirst&&param.page!=1){
          return;
        }
        apiPost(Api.edu.delayList, param).then((res)=>{
           
          if(res.data.success){
            if(!isFirst) {
              const finalData = data.concat(res.data.data.result)
              setData([...finalData]);
            } else{
                setData([...res.data.data.result]);
            }
            console.log(data)
            // setParam((old)=>{
            //   old.query=[];
            //   return old;
            // })
          } else{
            Alert.alert("信息获取异常")
          }
        })  
      }
    
    
      useFocusEffect(
        React.useCallback(() => {
          // setPage(1);
          console.log('-----')
          fetchData(true);
          // 返回一个清理函数，这里不需要所以返回空函数
          return () => {};
        }, []), // 依赖项数组为空，表示只在聚焦时执行一次
      );


    const Item = ({ title }) => {
        console.log("iteem ",title)
        let degreeColor = 'rgba(255,126,0,1)'
        console.log(JSON.stringify(title))
        return (
            <View style={styles.item} >
                <View style={styles.titleBox}>
                    <Text style={styles.title} numberOfLines={1} ellipsizeMode='tail'>{title.courseName}</Text>
                    <Text style={[{ color: degreeColor }, styles.degree]} > {title.workingHours}分钟</Text>
                </View>
                <View style={styles.view}>
                    <Text numberOfLines={1} ellipsizeMode='tail'>{title.address}</Text>
                    <View style={styles.content}>
                        <Text>开始时间：{format(title.startTime,'yyyy-MM-dd HH:mm')}</Text>
                    </View>
                    <View style={styles.content}>
                        <Text style={{ fontSize: 14 }}>结束时间：{format(title.endTime,'yyyy-MM-dd HH:mm')}</Text>
                    </View>
                </View>

            </View>
        );
    }

    const [loading, setLoading] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false)
    const [hasMoreData, setHasMoreData] = useState(true)

    const [pagenation, setPagenation] = useState({
        current: 1,
        pageSize: 5,
        total: 100,
    });

    const getData = () => {

    };

    const renderItem = ({ item }) => (
        <TouchableOpacity onPress={() => { navigation.navigate('CourseServiceDetails', { id: item.id }) }} >
            <Item title={item} />
        </TouchableOpacity>
    );

    const loadData=()=> {
        setLoading(true);
        setPage((old)=>{
          return 1;
        });
        setParam((old)=>{
          old.page=1;
          return old;
        })
        console.log("=====load====");
        fetchData(true);
        setLoading(false)
        setHasMoreData(true)
      }
      const toSearch = (title)=>{
        if(title!=''){
          setParam((old)=>{
            old.query = []
            old.query.push({
              fieldName:'courseName',
              value:title,
              operator:'LIKE'
            })
            old.page=1;
            return old;
          })
        } else{
          setParam((old)=>{
            old.query = []
            old.page=1;
            return old;
          })
        }
        fetchData(true);
      };
      renderLoadMoreView = () => {
        return  <View>
        {/* 加载更多 */}
        <View style={[{ alignItems: 'center' }, { display: hasMoreData&&loadingMore ? 'flex' : 'none' }]} >
          <ActivityIndicator
            style={styles.indicator}
            size={"small"}
            color={"#999"}
            animating={true}
          />
          <Text>加载更多...</Text>
        </View>
        {/* 没有更多了 */}
       <BottomLine hasMoreData={hasMoreData} />
    
      </View>
      }
    
      const loadMoreData = () => {
        if(hasMoreData){
          setLoadingMore(true)
          param.page=page+1;
          console.log("=====");
          fetchData(false);
          setLoadingMore(false)
          setHasMoreData(false)
        }
      }
    return (
        <SafeAreaView style={{ flex: 1 }} edges={['bottom']}>
           
            <SearchInput 
                    onChangeText={(inputStr) => { toSearch(inputStr) }}></SearchInput>
                   
        <FlatList
         style={styles.flatListBox}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        ItemSeparatorComponent={() => {
          return <View style={{ backgroundColor: 'white' }}><SpliteLine style={styles.separator}></SpliteLine></View>
        }}
        data={data}
        //下拉刷新
        refreshing={loading}
        onRefresh={() => {
          loadData();
        }}
        onPress={(item) => onItemPress(item)} // 设置 onPress 属性  
        //上拉加载
        ListFooterComponent={() => renderLoadMoreView()}
        onEndReached={() => loadMoreData()}
      />
        </SafeAreaView>


    )
}

const styles = StyleSheet.create({
    // 修改
    searchBox: {
        height: 56,
        backgroundColor: '#ffffff',
        paddingHorizontal: 20,
        paddingVertical: 10,
        marginVertical: 10
    },
    input: {
        height: 36,
        borderColor: '#F0F0F0',
        borderWidth: 1,
        borderRadius: 4,
        paddingHorizontal: 10
    },
    // 下拉表
    flatListBox: {
        height: Dimensions.get('window').height - 270
    },
    item: {
        backgroundColor: 'white',
        padding: 20,
        minHeight: 120
    },
    titleBox: {
        display: 'flex',
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    title: {
        flex: 1,
        fontSize: 16,
        color: '#101010'
    },
    degree: {
        height: 19,
        fontSize: 16,
        borderRadius: 12,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center'
    },
    view: {
        marginTop: 15,
    },
    content: {
        marginTop: 8,
        fontSize: 15,
        width: '100%',
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    state: {
        textAlign: 'right',
        color: 'red'
    },
    urgency: {

    },
    priority: {

    },


    separator: {
        borderBottomWidth: 1,
        borderBottomColor: '#EAEAEA'
    },
    pick: {
        width: Dimensions.get('window').width / 4,
        fontSize: 1
    },
    pickers: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'white',
        marginBottom: 5
    },
    word: {
        fontSize: 14,
        color: '#7B7B7B'
    }
});
