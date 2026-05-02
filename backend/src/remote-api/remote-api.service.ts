import { Injectable, HttpException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { AxiosError } from 'axios';
import { firstValueFrom } from 'rxjs';
import { JsonPlaceholderPostDto } from './dto/json-placeholder-post.dto';

/**
 * Template for outbound HTTP calls: inject {@link HttpService}, use env-driven base URL,
 * map errors with {@link HttpException}. Swap URL paths / DTOs for your real integration.
 */
@Injectable()
export class RemoteApiService {
  constructor(
    private readonly http: HttpService,
    private readonly config: ConfigService,
  ) {}

  /** Example: GET https://jsonplaceholder.typicode.com/posts/:id */
  async fetchJsonPlaceholderPost(id: number): Promise<JsonPlaceholderPostDto> {
    try {
      const { data } = await firstValueFrom(
        this.http.get<JsonPlaceholderPostDto>(`/posts/${id}`),
      );
      return data;
    } catch (err) {
      const axiosErr = err as AxiosError;
      const status = axiosErr.response?.status ?? 502;
      const msg =
        axiosErr.response?.statusText ||
        axiosErr.message ||
        'Upstream request failed';
      throw new HttpException(msg, status);
    }
  }

  /** Expose configured base URL (handy for debugging / docs). */
  getConfiguredBaseUrl(): string {
    return (
      this.config.get<string>('REMOTE_API_BASE_URL') ??
      'https://jsonplaceholder.typicode.com'
    );
  }
}
