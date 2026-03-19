#!/bin/bash
# ========================================
# test-docker.sh — Testar Ambiente Docker Completo
# SCRUM-95: Verificação dos 3 serviços
# ========================================

echo "🐾 Les Pet Services — Teste do Ambiente Docker"
echo "================================================"
echo ""

# Cores para output
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

PASS=0
FAIL=0

check() {
    if [ $1 -eq 0 ]; then
        echo -e "  ${GREEN}✅ PASS${NC} — $2"
        ((PASS++))
    else
        echo -e "  ${RED}❌ FAIL${NC} — $2"
        ((FAIL++))
    fi
}

# ── 1. Verificar que os containers estão a correr ──────────
echo "📦 1. Verificar containers..."

docker ps --format '{{.Names}}' | grep -q "lps-database"
check $? "Container PostgreSQL (lps-database) está a correr"

docker ps --format '{{.Names}}' | grep -q "lps-backend"
check $? "Container Backend (lps-backend) está a correr"

docker ps --format '{{.Names}}' | grep -q "lps-frontend"
check $? "Container Frontend (lps-frontend) está a correr"

echo ""

# ── 2. Verificar que o PostgreSQL aceita ligações ──────────
echo "🗄️  2. Verificar PostgreSQL..."

docker exec lps-database pg_isready -U postgres > /dev/null 2>&1
check $? "PostgreSQL aceita ligações"

docker exec lps-database psql -U postgres -d les_pet_services -c "SELECT 1;" > /dev/null 2>&1
check $? "Base de dados 'les_pet_services' existe"

echo ""

# ── 3. Verificar que o Backend responde ────────────────────
echo "🚀 3. Verificar Backend API..."

# Esperar um pouco para o backend estar pronto
sleep 2

HEALTH=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:5000/api/health 2>/dev/null)
[ "$HEALTH" = "200" ]
check $? "GET /api/health retorna 200 (API está viva)"

echo ""

# ── 4. Verificar que o Frontend responde ───────────────────
echo "🌐 4. Verificar Frontend..."

FRONTEND=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000 2>/dev/null)
[ "$FRONTEND" = "200" ]
check $? "Frontend React responde na porta 3000"

echo ""

# ── 5. Verificar rede entre containers ─────────────────────
echo "🔗 5. Verificar comunicação entre containers..."

docker exec lps-backend ping -c 1 db > /dev/null 2>&1
check $? "Backend consegue resolver hostname 'db' (rede Docker)"

echo ""

# ── 6. Verificar volume persistente ────────────────────────
echo "💾 6. Verificar volume persistente..."

docker volume ls --format '{{.Name}}' | grep -q "pgdata"
check $? "Volume 'pgdata' existe para persistência do PostgreSQL"

echo ""

# ── Resultado Final ────────────────────────────────────────
echo "================================================"
TOTAL=$((PASS + FAIL))
echo -e "  Resultado: ${GREEN}${PASS}/${TOTAL} passed${NC}"
if [ $FAIL -gt 0 ]; then
    echo -e "  ${RED}${FAIL} teste(s) falharam${NC}"
    echo ""
    echo "  💡 Dica: Corre 'docker-compose logs' para ver erros"
else
    echo -e "  ${GREEN}🎉 Todos os testes passaram! Ambiente Docker OK.${NC}"
fi
echo "================================================"
