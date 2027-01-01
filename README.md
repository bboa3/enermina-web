# enermina-web

Site institucional da Enermina (Next.js, exportado como site estático).

## Desenvolvimento

```bash
yarn install
yarn dev        # http://localhost:3000
yarn typecheck
```

## Publicar

```bash
yarn build      # gera a pasta out/
yarn preview    # testa a pasta out/ localmente
```

Pare o `yarn dev` antes do build: ambos usam a pasta `.next` e os ficheiros misturam-se.

No servidor, o pm2 serve a pasta `out/` na porta 3010 (`ecosystem.config.js`) e o nginx encaminha o domínio (`deploy/localcontent.org.conf`). Para atualizar o site:

```bash
./deploy/deploy.sh
```

Em alternativa, num alojamento com Apache ou cPanel, copie o conteúdo de `out/` para a raiz do domínio, incluindo o `.htaccess`.

## Configuração

Em `src/config/site.ts`: domínio, telefones, WhatsApp e links da aplicação nas lojas. Enquanto os links das lojas estiverem vazios, a página indica "Brevemente".

### Formulário de contacto

Por defeito, abre o WhatsApp com a mensagem escrita. Para o enviar a um servidor, defina o endereço antes do build:

```bash
NEXT_PUBLIC_CONTACT_ENDPOINT=https://... yarn build
```

O endereço recebe um POST em JSON (`name`, `email`, `phone`, `reason`, `subject`, `message`), deve responder 2xx e permitir CORS a partir do domínio do site. O valor fica visível no site: não inclua chaves secretas.
