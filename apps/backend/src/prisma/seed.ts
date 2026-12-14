import { db } from './db.js';

async function main() {
    // System roles
    await db.orm.public.SystemRole.upsert({
        conflictOn: { roleName: 'user' },
        create: { roleName: 'user' },
        update: {},
    });

    await db.orm.public.SystemRole.upsert({
        conflictOn: { roleName: 'admin' },
        create: { roleName: 'admin' },
        update: {},
    });

    // Board roles
    await db.orm.public.BoardRole.upsert({
        conflictOn: { roleName: 'owner' },
        create: { roleName: 'owner' },
        update: {},
    });

    await db.orm.public.BoardRole.upsert({
        conflictOn: { roleName: 'admin' },
        create: { roleName: 'admin' },
        update: {},
    });

    await db.orm.public.BoardRole.upsert({
        conflictOn: { roleName: 'member' },
        create: { roleName: 'member' },
        update: {},
    });

    console.log('Seed completed');
}

main()
    .catch((error: unknown) => {
        console.error('Seed failed:', error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await db.close();
    });