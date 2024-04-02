import {Text,View,StyleSheet,FlatList,Dimensions,ActivityIndicator} from 'react-native';
import Surname from '../../../../component/Surname';

const Item = ({ title }) => {
    let color = '';
    if(title.signResult=='1'){
        color = '#20B805'
    } else{
        color='#DE7171'
    }
    return (
      <View style={{ backgroundColor: 'white',flex:1 }}>
      <View style={styles.item}>
        <View style={styles.name}><Surname name={title.personName} type={'last'} avatarUrl={title.avatar}></Surname></View>
        <View style={{flexDirection:'row', justifyContent:'space-between', flex:1}}>
          <Text style={[styles.label]}>{title.personName}</Text>
          <Text style={{ paddingRight:10, fontSize: 16, color: color }}>{title.signResult==='2'?'未签到':'已签到'}</Text>
        </View>
      </View>
    </View>
      )
  }

  const TechActivityPeople =(props)=>{
    const DATA = props.route.params.users
    let signs = DATA.filter(user => '1'===user.signResult) 
    let nos = DATA.filter(user => '2'===user.signResult) 
    const resultData = signs.concat(nos)
    const signInfo = signs.length+"/"+DATA.length+"人"
    console.log(DATA)
    const renderItem = ({ item }) => (
      <Item title={item} />
    );
      
    return(
        <View>
            <Text style={{fontSize:14, marginLeft:10,marginTop:10,marginBottom:10}}>签到/邀请：{signInfo}</Text>
            <FlatList style={{ marginBottom: 50 }}
                data={resultData}
                renderItem={renderItem}
                keyExtractor={item => item.id}
                ItemSeparatorComponent={() => {
                    return <View style={{ backgroundColor: 'white' }}><View style={styles.separator}></View></View>
                }}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    line: {
        paddingLeft: 10,
        paddingRight: 10
        ,color:'#101010'
      },
      label: {
        paddingLeft: 20,
        fontSize: 16,
        color:'#101010',
        paddingRight: 10
      },
      content: {
        fontSize: 15,
        color: '#666666',
      },
      name: {
        backgroundColor: '#007EFF',
        marginLeft: 20,
        borderRadius: 6
      },
      separator:{
        borderBottomWidth:1,
        borderBottomColor:'#EAEAEA',
        marginLeft:20,
        marginRight:20
      },
      item:{
        flexDirection: "row", 
        alignItems: 'center',
        height: 40,
        marginTop:15,
        marginBottom:15
      }
})
export default TechActivityPeople;