import { Controller, Get, UploadedFile, UnauthorizedException, Res, Put, UseInterceptors, UseGuards, Req } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import type { Response, Request } from 'express';
import { join } from 'path';
import { JwtAuthGuard } from '../auth/auth.guard';
import { existsSync } from 'fs';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { v4 as uuidv4 } from 'uuid';

@Controller('avatar')
export class AvatarController {
  constructor(private readonly prisma: PrismaService) {}

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async getMyAvatar(@Req() req: any, @Res() res: Response) {
    const userId = req.user.id;

    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { avatar: true },
    });

    // fallback to default avatar
    const avatarPath = user?.avatar && existsSync(user.avatar)
        ? user.avatar
        : 'uploads/default.jpg';

    // console.log('Fetching avatar:', avatarPath);
    res.setHeader('Content-Type', 'image/jpeg');
    // console.log('Full path:', join(process.cwd(), avatarPath));


    return res.sendFile(join(process.cwd(), avatarPath));
  }


@UseGuards(JwtAuthGuard)
  @Put('me')
  @UseInterceptors(FileInterceptor('file', { storage: diskStorage({
        destination: './uploads',
        filename: (_, file, cb) => {
          const ext = file.originalname.split('.').pop() || 'bin';
          cb(null, uuidv4() + '.' + ext);
        },
      }),
      fileFilter: (_, file, cb) => {
        if (!file.originalname.match(/\.(jpg|jpeg|png)$/)) {
          return cb(new Error('Only image files are allowed!'), false);;
        }
        cb(null, true);
      },
    }),
  )
  async uploadAvatar(@UploadedFile() file: Express.Multer.File, @Req() req: any, @Res() res: Response) {
    // console.log("Fetching avatar for user:", req.user?.id);
    if (!req.user) throw new UnauthorizedException();
    if (!file) return res.status(400).json({ message: 'No file uploaded' });

    const avatarPath = 'uploads/' + file.filename;
    // console.log("Avatar path:", avatarPath, "Full path:", join(process.cwd(), avatarPath));

    await this.prisma.user.update({
      where: { id: req.user.id },
      data: { avatar: avatarPath },
    });
    // console.log("File uploaded:", file.originalname, "Saved as:", file.filename);


    // console.log('Avatar uploaded:', avatarPath);
    return res.json({ avatar: avatarPath });
  }
}

