import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
} from '@nestjs/swagger';
import { RemoteApiService } from './remote-api.service';
import { JsonPlaceholderPostDto } from './dto/json-placeholder-post.dto';

@ApiTags('remote')
@Controller('remote')
export class RemoteApiController {
  constructor(private readonly remoteApiService: RemoteApiService) {}

  @Get('posts/:id')
  @ApiOperation({
    summary: 'Fetch a post from JSONPlaceholder (external HTTP demo)',
    description:
      'Demonstrates HttpModule + HttpService. Uses REMOTE_API_BASE_URL from env.',
  })
  @ApiParam({ name: 'id', example: 1 })
  @ApiResponse({ status: 200, type: JsonPlaceholderPostDto })
  @ApiResponse({ status: 404, description: 'Post not found (upstream)' })
  async getSamplePost(
    @Param('id', ParseIntPipe) id: number,
  ): Promise<JsonPlaceholderPostDto> {
    return this.remoteApiService.fetchJsonPlaceholderPost(id);
  }

  @Get('config')
  @ApiOperation({ summary: 'Show resolved remote API base URL' })
  getConfig(): { remoteApiBaseUrl: string } {
    return { remoteApiBaseUrl: this.remoteApiService.getConfiguredBaseUrl() };
  }
}
