import { Provide } from "@midwayjs/core";

@Provide()
export class AIService {

  
  async generateCode (userMessage) {
    return {
      userMessage
    };
  }

  //生成html文件
  async generateHtmlCode(model){
    return model.invoke('111')
  }

  //生成多文件代码
  async generateMultiFileCode(userMessage){

  }

}