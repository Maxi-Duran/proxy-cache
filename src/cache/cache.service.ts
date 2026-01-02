import { Injectable } from '@nestjs/common';

@Injectable()
export class CacheService {
  constructor() {}
  private cache: Map<string, any> = new Map();
  private url: string;

  set(key: string, data: any) {
    // <--Método para setear la cache
    this.cache.set(key, data);
  }

  get(key: string) {
    // <--Método para obtener la cache
    return this.cache.get(key);
  }

  getUrl() {
    // <--Método para obtener la URL de origen
    return this.url;
  }
  setUrl(url: string) {
    // <--Método para setear la URL de origen
    this.url = url;
  }

  clearOrigin() {
    this.cache.clear();
  }
}
