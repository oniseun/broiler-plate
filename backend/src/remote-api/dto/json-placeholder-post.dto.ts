import { ApiProperty } from '@nestjs/swagger';

/** Shape returned by https://jsonplaceholder.typicode.com/posts/:id */
export class JsonPlaceholderPostDto {
  @ApiProperty({ example: 1 })
  userId: number;

  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'sunt aut facere repellat provident occaecati...' })
  title: string;

  @ApiProperty()
  body: string;
}
