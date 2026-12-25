import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { Response } from 'express';

/** Traduit les erreurs Prisma courantes en réponses HTTP cohérentes. */
@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();
    let status: number = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Erreur interne du serveur.';

    switch (exception.code) {
      case 'P2002': {
        status = HttpStatus.CONFLICT;
        const target = (exception.meta?.target as string[] | string | undefined) ?? 'champ unique';
        message = `Valeur déjà utilisée (${Array.isArray(target) ? target.join(', ') : target}).`;
        break;
      }
      case 'P2025':
        status = HttpStatus.NOT_FOUND;
        message = 'Ressource introuvable.';
        break;
      case 'P2003':
        status = HttpStatus.CONFLICT;
        message = 'Opération impossible : relation invalide ou ressource encore liée.';
        break;
    }

    response.status(status).json({ statusCode: status, message });
  }
}
