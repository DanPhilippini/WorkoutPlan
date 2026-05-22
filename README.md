# Treino — João Daniel
## PWA (Progressive Web App)

### Como instalar no celular após o deploy:

1. Acesse a URL do site pelo **Chrome** no Android
2. Toque nos **3 pontinhos** no canto superior direito
3. Selecione **"Adicionar à tela inicial"**
4. Pronto — o app aparece no home screen como qualquer APK!

---

## Deploy no Vercel (gratuito, 2 minutos)

### Opção A — Via GitHub (recomendado)

1. Crie uma conta em [vercel.com](https://vercel.com) (pode entrar com Google)
2. Crie um repositório no GitHub e suba esta pasta
3. No Vercel, clique em **"Add New Project"** e conecte o repositório
4. Clique em **Deploy** — pronto!

### Opção B — Via terminal

```bash
# Instale o Vercel CLI
npm install -g vercel

# Dentro desta pasta, rode:
npm install
npm run build
vercel --prod
```

---

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173` no navegador.

---

## Estrutura do projeto

```
treino-pwa/
├── public/
│   ├── favicon.svg
│   ├── icon-192.png
│   ├── icon-512.png
│   └── apple-touch-icon.png
├── src/
│   ├── main.jsx
│   └── App.jsx
├── index.html
├── vite.config.js
└── package.json
```
