import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState ,forwardRef,useImperativeHandle} from 'react'
import { apiGet, apiPost } from '../../../../request/http';
import { useToast } from 'react-native-toast-hybrid';
import BottomLine from '../../BottomLine';
import { debounce } from '../../../../utils';
import Toast from 'react-native-toast-hybrid';
import { useNavigation } from '@react-navigation/native';

  export default MyListView = forwardRef((props, ref) => {
    const {requsetUrl,renderItem,param,setParam,style,separatorStyle,apiType='post',onListChange=()=>{},list} = props

    const [data, setData] = useState([]);
    const [loadingMore, setLoadingMore] = useState(false)
    const [hasMoreData, setHasMoreData] = useState(false)
    const [loading, setLoading] = useState(false);
    const toast = useToast()
      useEffect(() => {
        setParam({...param,page:1})
        param.page=1        
       
        fetchData(true)
       
      }, [param.example,param.query]);
 
      useEffect(()=>{

        console.log("list",data.length)
         if(list){
          if(list.length>0){
          console.log("listsize",list.length)
          setData(list);
        }
        if(data.length>0&&list.length==0){
          setData(list);
        }
         }
         
        
      },[list])
      useEffect(()=>{onListChange(data)},[data])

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
      }
   
    const fetchData =async (isFirst) => {
      setLoadingMore(false);
        if (isFirst){
          param.page=1
          toast.loading('努力加载中'); 
          setData([]);
        }
       let res;
       if(apiType=='post')res=await apiPost(requsetUrl,param);
       if(apiType=='get')res=await apiGet(requsetUrl,param);
          toast.hide();
          if (res.data.success) {
            const total =res.data.data.total;
            // 初始化赋值为未选择状态
            res.data.data.result.forEach(item=>{
              item.selected = false
            })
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



      // 暴露给父组件方法——选中效果
      const handleSelectItem = (item)=>{
        setData(pre=>{
          pre.forEach(pageItem=>{
            if(item.id == pageItem.id ){
              pageItem.selected = !pageItem.selected
            }
          })
          return [...pre]
        })
      }

const navigation = useNavigation();

      // 完成选择
      const toSubmit = (fieldName)=>{
        // 1、获取选择的审批单，至少一个
        let selectedItems = data.filter(item=>{
          return item.selected == true
        })
        if(selectedItems.length){
          navigation.navigate('ApplyAddFinance', {
            selectedItems,
            fieldName:fieldName,
            type:'relateInstance',//类型——关联审批单
          });
          
        }else{
          Toast.info('请选择审批单')
        }
      }

      useImperativeHandle(ref, () => ({
        handleSelectItem,
        toSubmit,
      }));

  return (
    <FlatList
    style={style}
    data={data}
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
  />
  )
});


const styles = StyleSheet.create({})
