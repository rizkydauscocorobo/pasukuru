import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { config as dotenvConfig } from 'dotenv';
import { ValidationError, useContainer } from 'class-validator';
import { HttpException, HttpStatus, ValidationPipe } from '@nestjs/common';
import { ClusterService } from './app.cluster.service';

dotenvConfig({ path: `.env.${process.env.NODE_ENV}` });

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {});

  app.useGlobalPipes(
    new ValidationPipe({
      exceptionFactory: (errors) => {
        const formatErrors = (errors: ValidationError[]) => {
          return errors.map((error) => {
            const constraints = error.constraints
              ? Object.values(error.constraints)
              : [];
            const childrenErrors =
              error.children && error.children.length > 0
                ? formatErrors(error.children)
                : [];

            return {
              property: error.property,
              messages: Array.from(
                new Set(
                  constraints.concat(
                    childrenErrors.flatMap((child) => child.messages),
                  ),
                ),
              ),
            };
          });
        };

        const result = formatErrors(errors);

        return new HttpException(
          {
            message: 'Invalid Request',
            result,
          },
          HttpStatus.BAD_REQUEST,
        );
      },
    }),
  );

  app.enableCors({
    origin: '*',
  });

  useContainer(app.select(AppModule), { fallbackOnErrors: true });

  await app.listen(process.env.APP_PORT);
}
ClusterService.clusterize(bootstrap);
