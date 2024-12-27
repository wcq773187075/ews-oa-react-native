// 回显文件的Url
  export   const getFileUrl = filesStr => {
    let files = [];
    try {
      console.log("ffffff",filesStr)
      if(Array.isArray(filesStr)
      ){
    return filesStr;
      }

      files = Array.from(JSON.parse(filesStr));
    } catch (error) {
        if(filesStr){
            try {
                files = JSON.parse(JSON.stringify(filesStr));

            } catch (error){
                console.log('error',error);
                console.log('filesStr',filesStr);
            }
        }
    }
    return files;
  };