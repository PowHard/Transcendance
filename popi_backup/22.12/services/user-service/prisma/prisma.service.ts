import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    const connectionString = process.env.USER_DATABASE_URL;
    if (!connectionString) {
      throw new Error("DATABASE_URL is missing");
    }

    const pool = new Pool({ connectionString });

    super({
      adapter: new PrismaPg(pool, { schema: "user" }),
    });
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}


/*

@Injectable()
export class UserService {
  getHello() {
    return 'Hello World';
  }
}

@Controller()
export class AppController {
  constructor(private readonly userService: UserService) {}

  @Get()
  sayHello() {
    return this.userService.getHello();
  }
}

*/