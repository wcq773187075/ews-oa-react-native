import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { apiPost } from '../../request/http';
import { useToast } from 'react-native-toast-hybrid';
import BottomLine from './BottomLine';

const MyListView = ({requsetUrl,renderItem,param,setParam,style,separatorStyle}) => {
    const [data, setData] = useState([]);
    const [loadingMore, setLoadingMore] = useState(false)
    const [hasMoreData, setHasMoreData] = useState(false)
    const [loading, setLoading] = useState(false);
    const toast = useToast()
      useEffect(() => {
        setParam({...param,page:1})
        fetchData(true)
        console.log('load search')
      }, [param.example,param.query]);

    const loadMoreData = () => {
        if (hasMoreData) {
          setLoadingMore(true)
          setParam({...param,page:param.page+1})
          console.log("===more data==");
          fetchData(false);
          setLoadingMore(false)
          setHasMoreData(false)
        }
      }

      const refreshData = () => {
        setLoading(true);
        setParam({...param,page:1})
        console.log("=====load====", param);
        fetchData(true);
        setLoading(false)
        setHasMoreData(false)
      }

    const fetchData =async (isFirst) => {
        if (isFirst) { 
          toast.loading('努力加载中'); 
          setData([]);
        }
        console.log('222222222222222222222'+JSON.stringify(param))
       const res= await apiPost(requsetUrl,param);
          toast.hide();
          console.log(res.data)
          if (res.data.success) {
            const total =res.data.data.total;
            let finalData=[];
            if (!isFirst) {
              finalData = data.concat(res.data.data.result)
            //   console.log(finalData)
            } else {
            finalData=res.data.data.result;
            }
            finalData.length<total?setHasMoreData(true):setHasMoreData(false)
            setData([...finalData]);
           console.log('ddddd',res.data.data.length)
          } else {
            Alert.alert("信息获取异常")
          }
       
      }

    const renderLoadMoreView = () => {
        return <View>
          {/* 加载更多 */}
          <View style={[{ alignItems: 'center' }, { display: hasMoreData && loadingMore ? 'flex' : 'none' }]} >
            <ActivityIndicator
              style={styles.indicator}
              size={"small"}
              color={"#999"}
              animating={true}
            />
            <Text>加载更多...</Text>
          </View>
          {/* 没有更多了 */}
          <BottomLine hasMoreData={hasMoreData} dataLength={data.length} />
    
        </View>
      };

  return (
    <FlatList
    style={style}
    data={data}
    renderItem={renderItem}
    keyExtractor={(item)=>{item}}
    ItemSeparatorComponent={() => {
        return <View style={separatorStyle}></View>
      }}
    //下拉刷新
    refreshing={loading}
    onRefresh={() => {
        refreshData();
    }}
    // onPress={(item) => onItemPress(item)} // 设置 onPress 属性
    //上拉加载
    ListFooterComponent={() => renderLoadMoreView()}
    onEndReached={() => {loadMoreData()}}
  />
  )
}

export default MyListView

const styles = StyleSheet.create({})