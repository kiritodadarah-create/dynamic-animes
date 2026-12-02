# DYNAMIC ANIMES 4.2 — Cloudflare

Use um repositório novo para não afetar o Netlify. Envie os arquivos extraídos na raiz. Não envie senhas.

1. Cloudflare > Storage & databases > D1 > Create database: `dynamic-animes`. Na aba Console execute o conteúdo de schema.sql.
2. Copie o Database ID e substitua SUBSTITUA_PELO_ID_D1 nos dois arquivos TOML.
3. Workers & Pages > Create > Pages > Connect to Git. Escolha o novo repositório, branch main, framework None, comando de build vazio, saída public. O arquivo wrangler.toml configura a ligação DB. Confirme a ligação nas configurações do projeto.
4. Em Settings > Variables and Secrets, configure ADMIN_TOKEN como segredo e AUTHORIZED_PLAYER_HOSTS com os domínios expressamente autorizados, separados por vírgulas. Faça novo deploy.
5. Abra o site, Configurações > Importar / atualizar catálogo. Cada clique importa uma página. O banco começa vazio; não há migração automática do Netlify. Favoritos locais não passam de um domínio para outro.
6. Para sincronização automática, use Cloudflare Workers (separado do Pages). No terminal com Node.js 22: npm install; npx wrangler login; npm run deploy:sync. Isso publica o Worker com cron a cada duas horas e a mesma ligação D1. Não precisa manter o PC ligado. O Worker não tem endpoint público configurado. Alternativamente use CI com Wrangler e credenciais privadas. O cron não funciona apenas publicando Pages.

O catálogo e episódios dependem da estrutura da fonte autorizada. O player não contorna restrições de incorporação. Anúncios são espaços reservados, sem rede comercial integrada. O histórico de tempo funciona apenas para vídeo direto; iframe guarda seleção do episódio. Limites gratuitos continuam aplicáveis. Código validado sintaticamente, sem deploy real ou teste de integração externo.
