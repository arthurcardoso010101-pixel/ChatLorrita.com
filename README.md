# Chat Lorrita — PWA + Gemini

Este projeto transforma o Chat Lorrita em um PWA instalável e conecta o chat à API Gemini por um servidor Node.js. A chave da API fica no servidor, não no HTML.

## O que já está pronto
- Interface adaptada do HTML enviado.
- Manifesto, ícone e service worker para instalação como PWA.
- Tema claro/escuro, nova conversa, histórico durante a sessão e botão de pesquisa na web.
- Backend que chama a API Gemini sem expor a chave ao navegador.

## Requisitos
- Node.js 20 ou superior.
- Uma chave Gemini válida e acesso autorizado à API.
- Hospedagem HTTPS que aceite Node.js para disponibilizar o app pela internet.

## Rodar para teste
1. Instale Node.js.
2. Nesta pasta, execute `npm install`.
3. Copie `.env.example` para `.env` e coloque a chave em `GEMINI_API_KEY`.
4. Execute `npm start`.
5. Abra `http://localhost:3000`.

**Nunca coloque sua chave no `public/index.html` nem compartilhe o arquivo `.env`.** Para publicar na internet, configure `GEMINI_API_KEY` nas variáveis secretas do serviço de hospedagem. Não habilite cobrança sem entender os limites e com ajuda de um responsável.

## Instalar no Android
Depois que o site estiver publicado em HTTPS, abra o link no Chrome do Android, toque no menu ⋮ e escolha **Instalar app** ou **Adicionar à tela inicial** (o texto pode variar).

## Sobre gratuidade
O código é gratuito. A API Gemini e a hospedagem podem ter cotas gratuitas que mudam, limites e condições próprias; não existe garantia de uso ilimitado gratuito. Consulte a página oficial de preços e limites antes de publicar para outras pessoas.

Documentação oficial:
- Início rápido Gemini: https://ai.google.dev/gemini-api/docs/get-started
- Chaves de API: https://aistudio.google.com/api-keys
