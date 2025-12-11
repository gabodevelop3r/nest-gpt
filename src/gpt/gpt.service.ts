import { Injectable } from '@nestjs/common';
import { orthographyUseCase } from './use-cases';
import { OrthografyDto } from './dto';

@Injectable()
export class GptService {
  async orthographyCheck(orthografyDto: OrthografyDto): Promise<any> {
    return await orthographyUseCase({ prompt: orthografyDto.prompt });
  }
}
