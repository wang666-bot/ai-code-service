import { Controller, Get, Inject } from "@midwayjs/core";
import { AIService } from "../service/ai.service";
import ollama from "../model/model";
import { Context } from '@midwayjs/koa';


@Controller('/ai')
export class aiController{


    @Inject()
    ctx : Context

        @Inject()
    aiService: AIService

    @Get('/')
    async test(){
        return ollama.invoke('你好')
    }

    @Get('/get')
    async genHtmlCode(){
        return this.aiService.generateHtmlCode(ollama)
    }

    
    

}