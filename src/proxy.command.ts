import { Command, Option, CommandRunner } from 'nest-commander';
import { CacheService } from './cache/cache.service';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
@Command({ name: 'proxy', description: 'Start proxy server' }) // <--Nombre del comando
export class ProxyCommand extends CommandRunner {
  async run(passedParams: string[], options: any): Promise<void> {
    const { port, origin } = options; // <--Obtenemos los parametros pasados

    const app = await NestFactory.create(AppModule);

    const cacheService = app.get(CacheService);
    cacheService.setUrl(origin); // <--Asignamos la URL de origen a la cache

    await app.listen(port); // <--Iniciamos el proxy

    console.log(
      'Iniciando proxy en el puerto ' + port + ' con el origen ' + origin, // <--Mostramos el mensaje
    );
  }

  @Option({ flags: '-p, --port <number>', description: 'Puerto del proxy' }) // <--Opciones del comando
  parsePort(val: string) {
    return parseInt(val); // <--Parseamos el valor del parámetro
  }

  @Option({ flags: '-o, --origin <url>', description: 'URL de origen' })
  parseOrigin(val: string) {
    return val;
  }
}
