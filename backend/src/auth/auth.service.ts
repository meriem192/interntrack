import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

const BCRYPT_ROUNDS = 10;
// Hash factice : on compare toujours un mot de passe, même si l'e-mail n'existe pas,
// pour que le temps de réponse ne révèle pas quels e-mails sont inscrits.
const DUMMY_HASH = bcrypt.hashSync('mot-de-passe-factice', BCRYPT_ROUNDS);

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const email = dto.email.trim().toLowerCase();

    // RG01 : un e-mail = un seul compte. On vérifie explicitement (sans dépendre de l'index unique de MongoDB).
    // L'index unique reste le filet de sécurité si deux inscriptions arrivent exactement en même temps :
    // Prisma lève alors P2002 et le filtre global renvoie 409.
    const existing = await this.prisma.user.findUnique({ where: { email }, select: { id: true } });
    if (existing) throw new ConflictException('Cet e-mail est déjà utilisé.');

    const passwordHash = await bcrypt.hash(dto.password, BCRYPT_ROUNDS);

    // Création atomique : l'utilisateur et son profil sont enregistrés ensemble.
    const user = await this.prisma.user.create({
      data:
        dto.role === 'STUDENT'
          ? {
              email,
              passwordHash,
              role: Role.STUDENT,
              student: { create: { firstName: dto.firstName!, lastName: dto.lastName! } },
            }
          : {
              email,
              passwordHash,
              role: Role.COMPANY,
              company: { create: { name: dto.companyName! } },
            },
      select: { id: true, email: true, role: true, createdAt: true },
    });

    return { user, accessToken: await this.signToken(user.id, user.role) };
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email.trim().toLowerCase() } });
    const passwordOk = await bcrypt.compare(dto.password, user?.passwordHash ?? DUMMY_HASH);

    // Même message dans tous les cas pour ne pas révéler si l'e-mail existe.
    if (!user || !passwordOk || !user.isActive) {
      throw new UnauthorizedException('Identifiants invalides.');
    }

    return {
      user: { id: user.id, email: user.email, role: user.role },
      accessToken: await this.signToken(user.id, user.role),
    };
  }

  private signToken(userId: string, role: Role) {
    return this.jwt.signAsync({ sub: userId, role });
  }
}
