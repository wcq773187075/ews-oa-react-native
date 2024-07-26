import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState, forwardRef, useImperativeHandle  } from 'react'
import { apiGet, apiPost } from '../../request/http';
import { useToast } from 'react-native-toast-hybrid';
import BottomLine from '../component/BottomLine';
import { debounce } from '../../utils';

export default  MyListViewHour = forwardRef(({requsetUrl,renderItem,param,setParam,style,separatorStyle,apiType='post',onListChange=()=>{}},ref) => {  
    const [data, setData] = useState([]);
    const [loadingMore, setLoadingMore] = useState(false)
    // var loadingMore =false;
    const [hasMoreData, setHasMoreData] = useState(false)
    const [loading, setLoading] = useState(false);
    const toast = useToast()
      useEffect(() => {
        // 每次改变查询条件时，先把数据清空
        setData([])
        setParam({...param,page:1})
        param.page=1        
        fetchData(true)
       
      }, [param.example,param.query]);
 
    const loadMoreData = async() => {
        if (hasMoreData&&loadingMore) {
         setParam({...param,page:param.page+1})
         param.page=param.page+1
          await fetchData(false);
        }
      }

      const refreshData =async () => {
        setLoading(true);
        setParam({...param,page:1})
        param.page=1;
        await fetchData(true);
        setLoading(false)
        // setHasMoreData(false)
      }
   
    const fetchData =async (isFirst) => {
      // loadingMore=false;
      setLoadingMore(false);
        if (isFirst){
          param.page=1
          toast.loading('努力加载中'); 
          setData([]);
        }
        console.log('param',param);
       let res;
       if(apiType=='post')res=await apiPost(requsetUrl,param);
       if(apiType=='get')res=await apiGet(requsetUrl,param);
          toast.hide();
          if (res.data.success) {
            console.log(res.data)

            // 处理添加项目逻辑
            res.data.data.result.forEach(item=>{
              item.isSelected = false
            })

            const total =res.data.data.total;
            let finalData=[];
            if (!isFirst) {
              finalData = data.concat(res.data.data.result)
            } else {
            finalData=res.data.data.result;
            }
            if(total>0){
              res.data.data.result.length<param.size?setHasMoreData(false):setHasMoreData(true)
              setData(finalData);
            }else{
              setHasMoreData(false)
              setData([]);
            }
            setLoadingMore(true);
          } else {
            Alert.alert('提示',"信息获取异常")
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

      const computeSelected=()=>{

      }

      useEffect(()=>{
        onListChange(data)
      },[data])


      // 使用 useImperativeHandle 来暴露 showAlert 方法给父组件
      const selectProject =(id)=>{

        setData(prevItems => {
          return prevItems.map(item => {
            if (item.id === id) {
              return { ...item, isSelected: !item.isSelected }; // 更新特定项的value属性
            }
            return item; // 其他项保持不变
          });
        });
      }
  useImperativeHandle(ref, () => ({
    selectProject
  }));

  return (
    <FlatList
    style={style}
    data={data}
    // extraData={param.query}
    renderItem={renderItem}
    keyExtractor={(item,index)=>JSON.stringify(item)+'-'+index}
    ItemSeparatorComponent={() => {
        return <View style={separatorStyle}></View>
      }}
    //下拉刷新
    refreshing={loading}
    onRefresh={() => {debounce(refreshData(),5000);}}
    onPress={(item) => onItemPress(item)} // 设置 onPress 属性
    //上拉加载
    ListFooterComponent={() => renderLoadMoreView()}
    onEndReached={() => {loadMoreData()}}
    // onEndReachedThreshold={0.9}
  />
  )
})


const styles = StyleSheet.create({})
