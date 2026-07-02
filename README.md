# MN Animat Store — versão corrigida

Loja responsiva em Next.js, reconstruída para eliminar o erro de instalação da Vercel.

## Correções principais

- removido o `package-lock.json` com URLs privadas;
- registro npm fixado em `https://registry.npmjs.org/`;
- Node.js 22 e npm 10 fixados;
- instalação Vercel usando `--no-package-lock`;
- removidas dependências desnecessárias (Motion, Lucide e Tailwind);
- catálogo, busca, filtros, carrinho persistente e personalizador mantidos;
- imagens locais em SVG, leves e sem dependências externas;
- SEO, responsividade e acessibilidade básica.

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Publicar na Vercel

1. Substitua o conteúdo do repositório por estes arquivos.
2. Apague o `package-lock.json` antigo.
3. Faça commit e push.
4. Na Vercel, escolha **Redeploy** e desmarque **Use existing Build Cache**.
5. Framework Preset: **Next.js**; Root Directory: `./`; Node.js: **22.x**.

O `vercel.json` já define o comando de instalação seguro.
