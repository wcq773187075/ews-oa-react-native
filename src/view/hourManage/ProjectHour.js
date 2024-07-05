
// import React from 'react';  
// import { View, Text, StyleSheet } from 'react-native';  
// import { PieChart } from 'react-native-svg-charts';  
// import * as shape from 'd3-shape';  
  
// const data = [  
//   { key: 'A', value: 40, svg: { fill: '#ff6384' }, label: '说明A' },  
//   { key: 'B', value: 30, svg: { fill: '#36a2eb' }, label: '说明B' },  
//   { key: 'C', value: 20, svg: { fill: '#ffce56' }, label: '说明C' },  
//   { key: 'D', value: 10, svg: { fill: '#4bc0c0' }, label: '说明D' },  
// ];  
  
// const ProjectHour = () => {  
//   return (  
//     <View style={{ flex:1,position: 'relative', height: 240, width: 240 }}>  
//       <PieChart  
//         style={styles.chart}  
//         data={data}  
//         innerRadius="0"  
//         outerRadius="80"  
//         startAngle={-180}  
//         endAngle={0}  
//         labelRadius={110}  
//         label={(entry) => entry.data.label}  
//         labelStyle={{ fontSize: 14, fill: 'white' }}  
//         sectorBorderColor="none"  
//         fill={(entry) => entry.data.svg.fill}  
//         svg={{}}  
//       >  
//         {data.map((entry, index) => (  
//           <shape.pie  
//             key={`pie-${index}`}  
//             innerRadius={50}  
//             outerRadius={70}  
//             startAngle={-90}  
//             endAngle={270}  
//             padAngle={0.02}  
//             value={(d) => d.value}  
//             data={data}  
//           />  
//         ))}  
//       </PieChart>  
//       {/* 饼图下方的说明列表 */}  
//       <View style={styles.labelsContainer}>  
//         {data.map((item, index) => (  
//           <Text key={item.key} style={styles.labelText}>  
//             {item.label}  
//           </Text>  
//         ))}  
//       </View>  
//     </View>  
//   );  
// };  
  
// const styles = StyleSheet.create({  
//   container: {  
//     flex: 1,  
//     alignItems: 'center',  
//     justifyContent: 'center',  
//   },  
//   chart: {  
//     height: 240,  
//     width: 240,  
//   },  
//   labelsContainer: {  
//     marginTop: 20,  
//     width: '100%',  
//     flexDirection: 'row',  
//     justifyContent: 'space-around',  
//   },  
//   labelText: {  
//     fontSize: 14,  
//     color: '#333',  
//   },  
// });  
  
// export default ProjectHour;
// // 考勤打卡-统计
// import {
//     Text,
//     View,
//     StyleSheet,
//     ScrollView,
//     TouchableOpacity,
//     Alert,
//   } from 'react-native';
//   import Toast from 'react-native-toast-hybrid';
//   import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
//   import { ExpandableCalendar, CalendarProvider } from 'react-native-calendars';
//   import { Dimensions, StatusBar } from 'react-native';
//   import { LocaleConfig } from 'react-native-calendars';
//   import React, { useState, useEffect } from 'react';
//   import { useNavigation } from '@react-navigation/native';
//   import { PieChart } from 'react-native-svg-charts';
//   import {
//     format,
//     isBefore,
//     startOfMonth,
//     endOfMonth,
//     addDays,
//     isMonday,
//     isSunday,
//     subMonths,
//     addMonths,
//   } from 'date-fns';
  
// import { ActivityIndicator } from 'react-native-paper';
// import Storage from '../../Storage';
// import { apiPost } from '../../request/http';
// import Api from '../../request/api/Api';
// const ProjectHour = ({ normal, abnormal, type }) => {
//   const [data, setData] = useState([  
//     { key: 'A', value: 40, svg: { fill: '#8884d8' } },  
//     { key: 'B', value: 30, svg: { fill: '#82ca9d' } },  
//     { key: 'C', value: 20, svg: { fill: '#ffc107' } },  
//     { key: 'D', value: 10, svg: { fill: '#f44336' } },  
//   ]);
//   useEffect(() => {
//     setData([  
//       { key: 'A', value: 40, svg: { fill: '#8884d8' } },  
//       { key: 'B', value: 30, svg: { fill: '#82ca9d' } },  
//       { key: 'C', value: 20, svg: { fill: '#ffc107' } },  
//       { key: 'D', value: 10, svg: { fill: '#f44336' } },  
//     ])
//   }, []);

//   return (
//     <View style={{ position: 'relative', height: 240, width: 240 }}>
    
// <PieChart  
//     data={data}  
//     style={{ height: 240, width: 240 }}
//     innerRadius={0}  
//     outerRadius={100}  
//     labelRadius={30}
//     chartConfig={{  
//       backgroundColor: '#fff',  
//       color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,  
//       labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,  
//       style: {  
//         borderRadius: 16,  
//         padding: 16,  
//         margin: 16,  
//         shadowColor: '#000',  
//         shadowOffset: { width: 0, height: 6 },  
//         shadowOpacity: 0.3,  
//       },  
//     }}  
//     accessor="value"  
//     backgroundColor="#fff"  
//     // padAngle={10}  
//     cornerRadius={20}  
//     // label={({ dataEntry }) => `${dataEntry.key}: ${Math.round((dataEntry.value / 100) * 100)}%`}  
//     label={(entry) => (  
//       <Label  
//         x={entry.cx + (entry.outerRadius + 15) * Math.cos(-entry.midAngle + Math.PI / 2)}  
//         y={entry.cy + (entry.outerRadius + 15) * Math.sin(-entry.midAngle + Math.PI / 2)}  
//         fill="blue"  
//         fontSize={12}  
//         textAnchor="middle"  
//         style={{ transform: `rotate(${entry.midAngle * 180 / Math.PI - 90}deg)` ,backgroundColor:'red',width:1000,height:1000}}  
//       >  
//         {`${entry.dataEntry.key}: ${Math.round((entry.dataEntry.value / 100) * 100)}%`}  
//       </Label>  
//     )}  
//   >
    
//     </PieChart>  
//     </View>
//   );
// };
// export default ProjectHour;