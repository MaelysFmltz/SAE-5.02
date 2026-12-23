process.env.DB_PATH = ':memory:';
process.env.JWT_SECRET = 'test-secret-de-test-uniquement';

const request = require('supertest');
const fs = require('fs');
const path = require('path');
const app = require('../src/app');
const db = require('../src/config/database');
const { seedSchema } = require('./testDb');

/*
 * Régression : DELETE /api/publications/:idPubli était réservé aux admins,
 * l'auteur d'une publication ne pouvait donc pas la supprimer (403).
 */

beforeAll(() => {
    seedSchema(db);
});

afterEach(() => {
    db.exec('DELETE FROM Media');
    db.exec('DELETE FROM Publication');
    db.exec('DELETE FROM Profil');
    db.exec('DELETE FROM Utilisateur');
});

afterAll(() => {
    db.close();
});

async function creerCompteEtConnecter(pseudo, email) {
    const registerRes = await request(app)
        .post('/api/auth/register')
        .send({ pseudo, email, motDePasse: 'Motdepasse1!', dateNaissance: '2000-01-01' });
    expect(registerRes.status).toBe(201);

    const loginRes = await request(app)
        .post('/api/auth/login')
        .send({ email, motDePasse: 'Motdepasse1!' });
    expect(loginRes.status).toBe(200);

    return { token: loginRes.body.token, idUser: loginRes.body.user.idUser };
}

function creerPublication(idUser) {
    return db.prepare(
        'INSERT INTO Publication (idUser, contenuPub) VALUES (?, ?)'
    ).run(idUser, 'publication de test').lastInsertRowid;
}

function publicationExiste(idPubli) {
    return Boolean(db.prepare('SELECT 1 FROM Publication WHERE idPubli = ?').get(idPubli));
}

describe('DELETE /api/publications/:idPubli', () => {
    test("l'auteur peut supprimer sa propre publication", async () => {
        const auteur = await creerCompteEtConnecter('auteur', 'auteur@test.fr');
        const idPubli = creerPublication(auteur.idUser);

        const res = await request(app)
            .delete(`/api/publications/${idPubli}`)
            .set('Authorization', `Bearer ${auteur.token}`);

        expect(res.status).toBe(200);
        expect(publicationExiste(idPubli)).toBe(false);
    });

    test("un autre utilisateur ne peut pas supprimer la publication", async () => {
        const auteur = await creerCompteEtConnecter('auteur', 'auteur@test.fr');
        const intrus = await creerCompteEtConnecter('intrus', 'intrus@test.fr');
        const idPubli = creerPublication(auteur.idUser);

        const res = await request(app)
            .delete(`/api/publications/${idPubli}`)
            .set('Authorization', `Bearer ${intrus.token}`);

        expect(res.status).toBeGreaterThanOrEqual(400);
        expect(publicationExiste(idPubli)).toBe(true);
    });

    test("un administrateur peut supprimer la publication d'un autre (modération)", async () => {
        const auteur = await creerCompteEtConnecter('auteur', 'auteur@test.fr');
        const admin = await creerCompteEtConnecter('modo', 'modo@test.fr');
        db.prepare("UPDATE Utilisateur SET role = 'admin' WHERE idUser = ?").run(admin.idUser);
        const idPubli = creerPublication(auteur.idUser);

        const res = await request(app)
            .delete(`/api/publications/${idPubli}`)
            .set('Authorization', `Bearer ${admin.token}`);

        expect(res.status).toBe(200);
        expect(publicationExiste(idPubli)).toBe(false);
    });

    test("la suppression par un admin efface aussi le fichier média du disque", async () => {
        const auteur = await creerCompteEtConnecter('auteur', 'auteur@test.fr');
        const admin = await creerCompteEtConnecter('modo', 'modo@test.fr');
        db.prepare("UPDATE Utilisateur SET role = 'admin' WHERE idUser = ?").run(admin.idUser);
        const idPubli = creerPublication(auteur.idUser);

        const nomMedia = `test-admin-delete-${Date.now()}.jpg`;
        const cheminMedia = path.join(__dirname, '../uploads', nomMedia);
        fs.mkdirSync(path.dirname(cheminMedia), { recursive: true });
        fs.writeFileSync(cheminMedia, 'fake');
        db.prepare(
            "INSERT INTO Media (idPubli, nomMedia, typeMedia) VALUES (?, ?, 'image')"
        ).run(idPubli, nomMedia);

        try {
            const res = await request(app)
                .delete(`/api/publications/${idPubli}`)
                .set('Authorization', `Bearer ${admin.token}`);

            expect(res.status).toBe(200);
            expect(fs.existsSync(cheminMedia)).toBe(false);
        } finally {
            fs.rmSync(cheminMedia, { force: true });
        }
    });

    test('sans authentification : 401', async () => {
        const res = await request(app).delete('/api/publications/1');
        expect(res.status).toBe(401);
    });
});
