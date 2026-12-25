// Variables d'environnement factices pour les tests (chargées avant l'import de AppModule).
process.env.JWT_SECRET = 'secret-de-test-assez-long';
process.env.DATABASE_URL = 'postgresql://test:test@localhost:5432/test';
