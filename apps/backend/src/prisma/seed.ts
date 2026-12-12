import { db } from './db.js';

async function main() {
    await db.orm.public.SystemRole.upsert({
        create: {
            roleName: 'user',
        },
        update: {
            roleName: 'user',
        },
    });

    await db.orm.public.SystemRole.upsert({
        create: {
            roleName: 'admin',
        },
        update: {
            roleName: 'admin',
        },
    });

    console.log('Seed completed');
}

main().catch((error: unknown) => {
    console.error('Seed failed:', error);
    process.exitCode = 1;
});