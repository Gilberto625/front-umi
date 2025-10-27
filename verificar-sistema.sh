#!/bin/bash

echo "🔍 Verificando sistema de autenticación..."
echo ""

# Verificar backend
echo "1️⃣ Verificando Backend..."
if curl -s http://localhost:4000/ > /dev/null 2>&1; then
    echo "   ✅ Backend: http://localhost:4000 - FUNCIONANDO"
else
    echo "   ❌ Backend: NO está corriendo"
    echo "      Ejecuta: cd backana-umi && npm start"
fi

echo ""

# Verificar frontend
echo "2️⃣ Verificando Frontend..."
if [ -f "package.json" ]; then
    echo "   ✅ Proyecto encontrado"
    if [ -d "node_modules" ]; then
        echo "   ✅ Dependencias instaladas"
    else
        echo "   ❌ Dependencias NO instaladas"
        echo "      Ejecuta: npm install"
    fi
else
    echo "   ❌ Proyecto no encontrado"
fi

echo ""
echo "3️⃣ Endpoints disponibles:"
echo "   📱 Registro:   http://localhost:3000/registro"
echo "   🔐 Login:      http://localhost:3000/login"
echo "   🏠 Dashboard:  http://localhost:3000/dashboard (requiere login)"
echo "   👤 Perfil:     http://localhost:3000/perfil (requiere login)"

echo ""
echo "4️⃣ Para iniciar el frontend:"
echo "   npm start"
echo ""
echo "✨ Una vez que ambos servidores estén corriendo,"
echo "   ve a: http://localhost:3000"
