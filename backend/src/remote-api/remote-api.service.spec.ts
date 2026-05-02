import { Test, TestingModule } from '@nestjs/testing';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { HttpException } from '@nestjs/common';
import { of, throwError } from 'rxjs';
import { AxiosError } from 'axios';
import { RemoteApiService } from './remote-api.service';

describe('RemoteApiService', () => {
  let service: RemoteApiService;
  let httpGet: jest.Mock;

  beforeEach(async () => {
    httpGet = jest.fn();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        RemoteApiService,
        {
          provide: HttpService,
          useValue: { get: httpGet },
        },
        {
          provide: ConfigService,
          useValue: {
            get: jest
              .fn()
              .mockReturnValue('https://jsonplaceholder.typicode.com'),
          },
        },
      ],
    }).compile();

    service = module.get<RemoteApiService>(RemoteApiService);
  });

  it('fetches a JSONPlaceholder post', async () => {
    const payload = {
      userId: 1,
      id: 1,
      title: 'title',
      body: 'body',
    };
    httpGet.mockReturnValue(of({ data: payload }));

    await expect(service.fetchJsonPlaceholderPost(1)).resolves.toEqual(
      payload,
    );
    expect(httpGet).toHaveBeenCalledWith('/posts/1');
  });

  it('maps axios errors to HttpException', async () => {
    const axiosLike = {
      message: 'Not Found',
      response: { status: 404, statusText: 'Not Found' },
    } as AxiosError;
    httpGet.mockReturnValue(throwError(() => axiosLike));

    await expect(service.fetchJsonPlaceholderPost(999)).rejects.toThrow(
      HttpException,
    );
  });
});
