import Storage from './Storage';

 /**
   * 防抖通用
   */
 export function debounce(func, delay) {

    return async function  (...args) {
      let date = new Date().getTime()
      let preTime=await Storage.get('preTime');
     
       if(!preTime){
        console.log("xxx")
        preTime=date;
        Storage.set('preTime',preTime);
        func.apply(this, args);
       }else{
        console.log(date,preTime,date-preTime)
        
        if(date-preTime>1000){
          func.apply(this, args);
        }
        Storage.set('preTime',date);
       }

      

      // clearTimeout(timeoutId);

      // timeoutId = setTimeout(() => {
      //   func.apply(this, args);
      // }, delay);
    };
  }


  /**
   * 计算两个'2024-02-21 上午' 格式的日期相差几天
   */
const { differenceInCalendarDays } = require('date-fns');
  export function getDifferenceDay(startTime, endTime) {
    const startDateTime = new Date(startTime.substring(0, 10));
      const endDateTime = new Date(endTime.substring(0, 10));
      const startDay =startTime.substring(startTime.length - 2);
      const endDay =endTime.substring(endTime.length - 2);
      // 计算两者之差
      let differentDay = 0
      if(startDay == endDay ){
          differentDay = 0.5
      }else if(startDay == '上午'){//endDay必然是下午
        differentDay = 1
      }
      const days = differenceInCalendarDays(endDateTime, startDateTime); // 加上1天的偏移量
      const totalDays = Number(days) + differentDay
      return totalDays
  }

  /**
   * 获取time:'2024-02-21 上午' 的时间
   * type:startTime/endTime
   * 开始就时间上午就传startTime为 yyyy-MM-dd 00:00:00 下午就是  yyyy-MM-dd 12:00:00 
   * 结束时间的上午传endTime为  yyyy-MM-dd 12:00:00 下午就是 yyyy-MM-dd 23:59:59  
   */
  export function getFormatTime(type, time) {
    let date = time
    if(type == 'startTime'){
      if(date.substring(date.length - 2) == '上午'){
        return date.substring(0, 10)+' 00:00:00'
      }else{
        return date.substring(0, 10)+' 12:00:00'
      }
    }else{
      if(date.substring(date.length - 2) == '上午'){
        return date.substring(0, 10)+' 12:00:00'
      }else{
        return date.substring(0, 10)+' 23:59:59'
      }
    }
  }


    /**
     * 获取：上午，下午时间格式化
   * time:'2024-02-21 上午' 
   * type:startTime/endTime
   */
    export function getFormatChinese(type, time) {
      // 开始时间startTime 传 yyyy-MM-dd 00:00:00 或yyyy-MM-dd 12:00:00  转为 yyy-MM-dd 上午
      // 结束时间startTime 传 yyyy-MM-dd 23:59:59 或yyyy-MM-dd 12:00:00  转为 yyy-MM-dd 下午

      let date = time
      if(date){
        if(type == 'startTime'){
          date = date.replace(/00:00:00/g, "上午")
          date = date.replace(/12:00:00/g, "下午")
        }else{
          date = date.replace(/23:59:59/g, "下午")
          date = date.replace(/12:00:00/g, "上午")
        }
        return date
      }else {
        return date
      }
      
    }