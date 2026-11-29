/**
 * Tests du gestionnaire d'erreurs global (src/app.js) :
 * aucune pile d'appels ni chemin de fichier ne doit être renvoyé au client.
 */
process.env.DB_PATH = ':memory:';
process.env.JWT_SECRET = 'test-secret-de-test-uniquement';

const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../src/app');
const db = require('../src/config/database');
const { seedSchema } = require('./testDb');

let token;

beforeAll(() => {
  seedSchema(db);
  const info = db.prepare(
    "INSERT INTO Utilisateur (pseudo, email, motDePasse) VALUES ('err', 'err@test.com', 'hash')"
  ).run();
  token = jwt.sign({ idUser: Number(info.lastInsertRowid), pseudo: 'err', role: 'user' }, process.env.JWT_SECRET);
});

afterAll(() => {
  db.close();
});

function sansFuite(res) {
  expect(res.text).not.toMatch(/node_modules|at JSON\.parse|SyntaxError|\/src\//);
}

describe('Gestionnaire d\'erreurs global', () => {
  test.each(['null', '{"enabled": tru', '[1,'])('JSON mal formé (%s) : 400 JSON générique', async (corps) => {
    const res = await request(app)
      .put('/api/notifications/settings')
      .set('Authorization', `Bearer ${token}`)
      .set('Content-Type', 'application/json')
      .send(corps);

    expect(res.status).toBe(400);
    expect(res.headers['content-type']).toMatch(/json/);
    expect(res.body).toEqual({ error: 'Corps de requête invalide (JSON mal formé)' });
    sansFuite(res);
  });

  test('JSON mal formé sur une route publique (sans token) : même traitement', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .set('Content-Type', 'application/json')
      .send('{"email":');

    expect(res.status).toBe(400);
    expect(res.body.error).toBe('Corps de requête invalide (JSON mal formé)');
    sansFuite(res);
  });

  test('corps trop volumineux : 413 générique', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .set('Content-Type', 'application/json')
      .send(JSON.stringify({ email: 'x'.repeat(2 * 1024 * 1024) }));

    expect(res.status).toBe(413);
    expect(res.body.error).toBe('Requête trop volumineuse');
    sansFuite(res);
  });

  test('route API inconnue : 404 en JSON', async () => {
    const res = await request(app).post('/api/friendships/');

    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: 'Route introuvable' });
  });

  test('exception imprévue : 500 générique, détail seulement dans les logs', async () => {
    const express = require('express');
    // Mini-app de test qui réutilise le même gestionnaire (dernier middleware de app)
    const pile = app._router ? app._router.stack : app.router.stack;
    const gestionnaire = pile[pile.length - 1].handle;
    const mini = express();
    mini.get('/api/boom', () => { throw new Error('SQLITE_ERROR: secret /home/x/src/db.js'); });
    mini.get('/page', () => { throw new Error('SQLITE_ERROR: secret'); });
    mini.use(gestionnaire);

    const spy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const resApi = await request(mini).get('/api/boom');
    const resPage = await request(mini).get('/page');

    expect(resApi.status).toBe(500);
    expect(resApi.body).toEqual({ error: 'Une erreur interne est survenue.' });
    expect(resPage.status).toBe(500);
    expect(resPage.text).toBe('Une erreur interne est survenue.');
    expect(spy).toHaveBeenCalled();
    spy.mockRestore();
  });
});
