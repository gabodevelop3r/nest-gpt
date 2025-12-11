import { Body, Controller, Post } from '@nestjs/common';
import { GptService } from './gpt.service';
import { OrthografyDto } from './dto';

@Controller('gpt')
export class GptController {
  constructor(private readonly gptService: GptService) {}

  @Post('orthografy-check')
  orthografyCheck(@Body() orthografyDto: OrthografyDto) {
    return this.gptService.orthographyCheck(orthografyDto);
  }
}
