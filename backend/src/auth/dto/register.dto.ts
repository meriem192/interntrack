import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsEmail, IsIn, IsNotEmpty, IsString, MaxLength, MinLength, ValidateIf } from 'class-validator';

// Supprime les espaces au début et à la fin ("  Meriem " devient "Meriem").
const trim = ({ value }: { value: unknown }) => (typeof value === 'string' ? value.trim() : value);
// E-mail normalisé : sans espaces et en minuscules, pour que A@x.com et a@x.com soient le même compte.
const normalizeEmail = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim().toLowerCase() : value;

export class RegisterDto {
  @ApiProperty({ example: 'meriem@example.com' })
  @Transform(normalizeEmail)
  @IsEmail()
  @MaxLength(254)
  email!: string;

  @ApiProperty({ minLength: 8, maxLength: 72, example: 'MotDePasse123' })
  @IsString()
  @MinLength(8)
  @MaxLength(72) // limite de bcrypt
  password!: string;

  @ApiProperty({ enum: ['STUDENT', 'COMPANY'], description: 'Le compte ADMIN est créé par le seed.' })
  @IsIn(['STUDENT', 'COMPANY'])
  role!: 'STUDENT' | 'COMPANY';

  @ApiPropertyOptional({ description: 'Obligatoire si role = STUDENT', example: 'Meriem' })
  @Transform(trim)
  @ValidateIf((o: RegisterDto) => o.role === 'STUDENT')
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  firstName?: string;

  @ApiPropertyOptional({ description: 'Obligatoire si role = STUDENT', example: 'Fakhet' })
  @Transform(trim)
  @ValidateIf((o: RegisterDto) => o.role === 'STUDENT')
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  lastName?: string;

  @ApiPropertyOptional({ description: 'Obligatoire si role = COMPANY', example: 'EXCELLIA Solutions' })
  @Transform(trim)
  @ValidateIf((o: RegisterDto) => o.role === 'COMPANY')
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  companyName?: string;
}
