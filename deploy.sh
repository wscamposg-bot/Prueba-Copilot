#!/bin/bash
# Script de deploy para GitHub Pages
# Autor: Stiven Campos
# Uso: Ejecutar este script desde la carpeta del proyecto

echo "=================================="
echo "🚀 DEPLOY A GITHUB PAGES"
echo "=================================="
echo ""

# Verificar si git está instalado
if ! command -v git &> /dev/null; then
    echo "❌ Git no está instalado. Por favor instala Git primero."
    exit 1
fi

# Configurar información del usuario
echo "📝 Configurando información de Git..."
git config user.email "stiven.campos@email.com"
git config user.name "Stiven Campos"

# Agregar todos los archivos
echo "📦 Agregando archivos..."
git add -A

# Crear commit
echo "💾 Creando commit..."
git commit -m "Feat: Blog Técnico sobre Arquitectura de Software - 3 posts completos"

# Hacer push
echo "🌐 Enviando a GitHub..."
git push origin main

echo ""
echo "=================================="
echo "✅ ¡Deploy completado!"
echo "=================================="
echo ""
echo "Tu blog estará disponible en:"
echo "📌 https://wscamposg-bot.github.io/Prueba-Copilot/"
echo ""
echo "Nota: Puede tomar 2-5 minutos para que el sitio esté activo."
