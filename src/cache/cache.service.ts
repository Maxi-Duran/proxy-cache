import { Injectable } from '@nestjs/common';

@Injectable()
export class CacheService {
  constructor() {}
  private cache: Map<string, any> = new Map();
  private url: string;

  set(key: string, data: any) {
    this.cache.set(key, data);
  }

  get(key: string) {
    return this.cache.get(key);
  }

  getUrl() {
    return this.url;
  }
  setUrl(url: string) {
    this.url = url;
  }

  clearOrigin() {
    this.cache.clear();
  }
}
