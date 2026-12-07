# Media Hub — Launcher para Media Station X

Launcher web estático para reunir vários portais em um único menu.

## Players iniciais
- DDTS Player — https://ddts.tech
- FunPro Player — https://funpro.my

## Publicar no GitHub Pages
1. Crie um repositório público no GitHub, por exemplo `media-hub-launcher`.
2. Envie o arquivo `index.html` para a raiz do repositório.
3. Abra **Settings → Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Escolha a branch `main` e a pasta `/ (root)`, depois clique em **Save**.
6. Aguarde a publicação. O GitHub mostrará o endereço do site nas configurações do Pages.

## Usar no Media Station X
1. Abra o Media Station X.
2. Entre em **Settings → Start Parameter → Setup**.
3. Informe a URL HTTPS publicada pelo GitHub Pages (ex.: `https://SEU-USUARIO.github.io/media-hub-launcher/`).
4. Confirme para abrir a launcher.

## Recursos
- Adicionar, editar e excluir portais.
- Armazenamento local por navegador/dispositivo (`localStorage`).
- Exportar e importar backup JSON.
- Abre os portais na mesma janela, para melhor compatibilidade com Smart TVs.

## Observação sobre os dados
Os players adicionados ficam salvos no armazenamento local do navegador da TV. Se limpar os dados do navegador/app ou usar outro dispositivo, a lista pode não acompanhar. Use **Exportar backup** para guardar uma cópia e **Importar backup** para restaurá-la.

A launcher apenas abre os endereços informados; não hospeda nem fornece o conteúdo dos players. A compatibilidade de cada portal depende do navegador integrado do Media Station X e do próprio site.
