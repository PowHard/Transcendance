import { Controller, Post, Body, BadRequestException } from '@nestjs/common';
import { AppService } from './app.service';

//@Controller()
@Controller('users') // εδώ δεν βάζουμε /api
export class AppController {
  constructor(private readonly appService: AppService) {}

@Post('signup')
  async signup(@Body() body: { email: string; password: string }) {
    const { email, password } = body;

    // Έλεγχος αν ήδη υπάρχει email
    const existingUser = await this.appService.findByEmail(email);
    if (existingUser) {
      throw new BadRequestException('Email already in use');
    }

    // Δημιουργία χρήστη
    const user = await this.appService.createUser(email, password);
    return { id: user.id, email: user.email };
  }

  @Post('login')
  async login(@Body() body: { email: string; password: string }) {
    const { email, password } = body;

    // Βρίσκουμε τον χρήστη με το email
    const user = await this.appService.findByEmail(email);
    if (!user) {
      throw new BadRequestException('Invalid email or password');
    }

    // Έλεγχος password
    // Για τώρα αν δεν κάνουμε hash, απλά συγκρίνουμε strings
    if (user.passwordHash !== password) {
      throw new BadRequestException('Invalid email or password');
    }

    // Επιστρέφουμε το user (μελλοντικά μπορείς να βάλεις JWT)
    return { id: user.id, email: user.email };
  }
}
