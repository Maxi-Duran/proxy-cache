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
    const urlPath = req.url; // <--Obtenemos la URL del request
    const method = req.method; // <--Obtenemos el método del request
    const origin = this.cacheService.getUrl() + urlPath; // <--Obtenemos la URL de origen
    const cache = this.cacheService.get(`${method}:${urlPath}`); // <--Obtenemos la respuesta de la cache
    if (cache) {
      // <--Si ya hay información en la cache
      console.log('cache hit', cache);
      return of(cache);
    }
    console.log('cache miss', origin);
    // <--Si no hay información en la cache, reenvía la request al servidor origen
    return this.httpService.get(origin).pipe(
      map((res) => res.data),
      tap((data) => this.cacheService.set(`${method}:${urlPath}`, data)),
    );
  }
}
