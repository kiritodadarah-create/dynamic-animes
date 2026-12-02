# DYNAMIC ANIMES 3.0 — Netlify
1. Extraia o ZIP e envie o conteúdo da pasta para um repositório GitHub (não apenas a pasta public).
2. No Netlify, Add new project > Import an existing project > GitHub. Selecione o repositório. O netlify.toml define a compilação e publicação.
3. Nas configurações de variáveis de ambiente, crie ADMIN_TOKEN com uma senha aleatória longa, disponível às Functions. Faça novo deploy.
4. Abra o endereço publicado, entre em Configurações e use Importar / atualizar catálogo. Informe a chave quando solicitada.
5. O catálogo fica no Netlify Blobs, sem Supabase. A função agendada tenta importar uma página a cada 15 minutos; a manual tenta até 30. O progresso é persistido. A disponibilidade e limites dependem do plano Netlify.
6. Cadastre episódios com URLs HTTPS de players autorizados. Não há extração automática de vídeos nem contorno de bloqueios. Links originais permanecem disponíveis.
7. Favoritos e histórico são locais ao navegador. Publicidade: texto de espaço reservado, sem rede de anúncios ativa. Não há login de visitantes.

A estrutura de importação foi herdada da versão 2; os seletores e a paginação precisam ser confirmados com a fonte real. Não houve deploy ou teste de rede. Não use upload estático por arrastar e soltar: as funções e dependências precisam ser compiladas. A importação não remove títulos antigos automaticamente. Não execute importações manuais simultâneas. Utilize apenas conteúdo com direitos de reprodução e monetização.
