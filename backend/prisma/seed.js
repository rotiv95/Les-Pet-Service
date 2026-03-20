import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

// ─── Equipa Staff ────────────────────────────────────────────────
// Adiciona aqui os emails dos membros da equipa que precisam de acesso Staff.
// Palavra-passe padrão: Staff@12345 (cada um deve alterar no perfil depois)
const staffUsers = [
    { name: 'Martim Silva',     email: 'adminmarti@ualg.pt' },
    { name: 'Colega 2',         email: 'colega2@ualg.pt' },
    { name: 'Colega 3',         email: 'colega3@ualg.pt' },
    { name: 'Colega 4',         email: 'colega4@ualg.pt' },
    { name: 'Colega 5',         email: 'colega5@ualg.pt' },
];

// ─── Dados de Teste ──────────────────────────────────────────────
// Utilizadores de desenvolvimento para testar os casos de uso.
// Palavra-passe padrão: Test@12345
const testUsers = [
    { name: 'Ana Ferreira',     email: 'ana.ferreira@test.com',  role: 'Client'  },
    { name: 'Bruno Costa',      email: 'bruno.costa@test.com',   role: 'Client'  },
    { name: 'Carla Mendes',     email: 'carla.mendes@test.com',  role: 'Client'  },
    { name: 'David Lopes',      email: 'david.lopes@test.com',   role: 'Partner' },
    { name: 'Eva Santos',       email: 'eva.santos@test.com',    role: 'Partner' },
];

async function main() {
    console.log('🌱 A iniciar seed da base de dados...\n');

    // ── Staff ────────────────────────────────────────────────────
    console.log('👤 A criar contas Staff...');
    for (const member of staffUsers) {
        const hashedPassword = await bcrypt.hash('Staff@12345', 10);
        await prisma.user.upsert({
            where:  { email: member.email },
            update: { role: 'Staff', name: member.name },
            create: {
                name:     member.name,
                email:    member.email,
                password: hashedPassword,
                role:     'Staff',
            },
        });
        console.log(`   ✅ ${member.name} (${member.email})`);
    }

    // ── Dados de teste ───────────────────────────────────────────
    console.log('\n🧪 A criar utilizadores de teste...');
    for (const u of testUsers) {
        const hashedPassword = await bcrypt.hash('Test@12345', 10);
        await prisma.user.upsert({
            where:  { email: u.email },
            update: {},
            create: {
                name:     u.name,
                email:    u.email,
                password: hashedPassword,
                role:     u.role,
            },
        });
        console.log(`   ✅ ${u.name} — ${u.role} (${u.email})`);
    }

    console.log('\n✨ Seed concluído com sucesso!');
    console.log('   Palavra-passe Staff:  Staff@12345');
    console.log('   Palavra-passe Teste:  Test@12345');
    console.log('   (cada utilizador deve alterar a sua password após o primeiro login)\n');
}

main()
    .catch((e) => {
        console.error('❌ Erro no seed:', e);
        process.exit(1);
    })
    .finally(() => prisma.$disconnect());
