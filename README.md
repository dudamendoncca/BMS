# BM Control Panel

Painel de controle para **Business Managers** com integração **ADSPower Local API**.

## Requisitos

- PHP 8.1+ (com extensão cURL)
- Node.js 18+
- ADSPower instalado e com Local API ativa

## Instalação

```bash
npm install
npm run build
```

## Executar

```bash
npm run serve
```

Acesse: **http://localhost:8080**

## Configurar ADSPower

1. Abra o ADSPower → Automação → API
2. Verifique status **Success**
3. Copie a URL (ex: `http://local.adspower.net:50325`)
4. No painel, vá em **Configuração** e cole a URL + API Key

## Funcionalidades

- Dashboard com estatísticas
- CRUD de Business Managers
- Listar, abrir e fechar perfis ADSPower
- Vincular perfis às BMs
