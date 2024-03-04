import {apiUpLoad,apiGet,apiPost} from '../../request/http';
const Api =  {
    DictValueList :'dict/findDictByCollection'
}


/**
 * @description 根据collection获取字典值
 * @param {string[]} collections
 */
export function getDictValueByCollectionList(collections) {
   return apiPost(Api.DictValueList ,collections)
  }

  /**
 * @description 根据collection集合获得字典值集合
 */
export async function getDictValueList(collections) {
    let res = await getDictValueByCollectionList(collections)
    return res.data.success? res.data.data : []
}


/**
 * @description 根据value和键名获取数组项中该value对应的key值
 * @params { string,array,string } value data keyName
 */
export function getDictLabel(value, dataCombo, keyName = 'label', valueName) {
    let actions = []
    if (dataCombo) {
        Object.keys(dataCombo).some((key) => {
            if(valueName) {
                if (dataCombo[key][valueName] === ('' + value)) {
                    actions.push(dataCombo[key][keyName])
                }
            }else {
                if (dataCombo[key].value === ('' + value)) {
                    actions.push(dataCombo[key][keyName])
                }
            }
        })
    }
    if (actions.length === 0) {
        actions.push(value)
    }
    return actions.join('')
}
/**
 * 字典值转成字典名称
 * @author renxh
 * @date 2024-01-30 14:28
 * @param {*} list  字典数组
 * @param {*} value 字典值
 * @returns
 */
export function getDictName(list,value){
    if(!list)return value;
    //  console.log(3333+""+value)
    //  console.log(list)
    var name= list.filter(item => item.value=== value);
    // console.log(name)
    return name.length>0?name[0].name:value;
}


//   获取字典列表，转换数组[{label:'',value:''}]

export function dictWithLabel(dictList){
    // if(!dictList) {
    //     return []
    // };
    // return dictList.map((item)=>{
    //     item.label=item.name;
    //     return item;
    // });
    return dictList
}
