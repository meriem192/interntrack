// Vérifie au démarrage que les variables d'environnement indispensables sont présentes.
const REQUIRED = ['DATABASE_URL', 'JWT_SECRET'] as const;

export function validateEnv(config: Record<string, unknown>) {
  const missing = REQUIRED.filter((key) => !config[key]);
  if (missing.length > 0) {
    throw new Error(`Variables d'environnement manquantes : ${missing.join(', ')}`);
  }
  if (String(config.JWT_SECRET).length < 16) {
    throw new Error('JWT_SECRET doit contenir au moins 16 caractères.');
  }
  return config;
}
