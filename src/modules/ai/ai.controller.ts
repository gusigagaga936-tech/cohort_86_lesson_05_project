//3 

import { Body, Controller, Post } from "@nestjs/common";

import { Public } from "../auth/auth.decorators.js";
import AIService from "./ai.service.js";
import { AIChatRequestDto } from "./dto/index.js";

@Controller('ai')
class AIController {
    constructor (private readonly aiService: AIService) {}

    @Public() // Public временное решение
    @Post('chat') // 
    async askAI (@Body() AIChatRequestDto: AIChatRequestDto):Promise<string> {
        return await this.aiService.getResultFromAI(AIChatRequestDto.message);
    }
}

export default AIController;