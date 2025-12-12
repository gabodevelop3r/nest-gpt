import { Injectable } from '@nestjs/common';
import { orthographyUseCase } from './use-cases';
import { OrthografyDto } from './dto';
import OpenAI from 'openai';

@Injectable()
export class GptService {
  private openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
  });
  async orthographyCheck(orthografyDto: OrthografyDto): Promise<any> {
    return await orthographyUseCase(this.openai, { prompt: orthografyDto.prompt });
  }
}
