import { All, Controller } from '@nestjs/common';
import { CacheService } from '../cache/cache.service';
import { Req } from '@nestjs/common';
import { map, Observable, tap } from 'rxjs';

import { HttpService } from '@nestjs/axios';
import { of } from 'rxjs';
@Controller('products')
export class ProductsController {
  constructor(
    private cacheService: CacheService,
    private httpService: HttpService,
  ) {}

  @All('*')
  getAll(@Req() req): Observable<any> {
    const urlPath = req.url;
    const method = req.method;
    const origin = this.cacheService.getUrl() + urlPath;
    const cache = this.cacheService.get(`${method}:${urlPath}`);
    if (cache) {
      console.log('cache hit', cache);
      return of(cache);
    }
    console.log('cache miss', origin);

    return this.httpService.get(origin).pipe(
      map((res) => res.data),
      tap((data) => this.cacheService.set(`${method}:${urlPath}`, data)),
    );
  }
}
