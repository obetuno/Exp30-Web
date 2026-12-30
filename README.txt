# Exp30 Web

Versão web instalável (PWA) da calculadora Exp30.

## Testar localmente
Os recursos de PWA e service worker exigem HTTPS ou localhost. Para testar:
- Abra a pasta no VS Code e use uma extensão de servidor local; ou
- Publique em GitHub Pages.

## Publicar no GitHub Pages
1. Crie um repositório no GitHub.
2. Envie todos os arquivos e pastas desta pasta para a raiz do repositório.
3. Em Settings > Pages, escolha Deploy from a branch.
4. Selecione a branch `main` e a pasta `/ (root)`.
5. Aguarde a publicação e abra o endereço HTTPS no iPhone.

## Instalar no iPhone
1. Abra o endereço no Safari.
2. Toque em Compartilhar.
3. Escolha Adicionar à Tela de Início.
4. Confirme o nome Exp30.

Depois do primeiro carregamento completo, os arquivos principais ficam disponíveis offline pelo cache do service worker.

Observação: a hospedagem no GitHub Pages é pública. Não coloque dados pessoais, listas de candidatos ou informações internas neste repositório.
