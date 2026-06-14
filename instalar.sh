#!/bin/bash

echo "🤖 Instalando Discord Bot 24/7..."

# Verifica se Node.js está instalado
if ! command -v node &> /dev/null; then
  echo "📦 Instalando Node.js..."
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
  apt-get install -y nodejs
fi

echo "✅ Node.js: $(node -v)"

# Cria pasta do bot
mkdir -p /root/discord-bot
cp bot.js /root/discord-bot/
cp package.json /root/discord-bot/

# Instala dependências
cd /root/discord-bot
npm install

echo ""
echo "🔑 Digite seu token do bot Discord:"
read -r TOKEN

# Substitui o token no service
sed "s/SEU_TOKEN_AQUI/$TOKEN/" discord-bot.service > /etc/systemd/system/discord-bot.service

# Ativa e inicia o serviço
systemctl daemon-reload
systemctl enable discord-bot
systemctl start discord-bot

echo ""
echo "✅ Bot instalado e rodando!"
echo "📋 Comandos úteis:"
echo "   Ver status:  systemctl status discord-bot"
echo "   Ver logs:    journalctl -u discord-bot -f"
echo "   Parar:       systemctl stop discord-bot"
echo "   Reiniciar:   systemctl restart discord-bot"
