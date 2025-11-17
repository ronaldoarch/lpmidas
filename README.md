# Landing Page Midas Marketing

Landing page profissional para captação de leads para casas de apostas, cassinos online e rifas digitais.

## 🚀 Tecnologias

- **Next.js 14** - Framework React com App Router
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização utilitária
- **React 18** - Biblioteca JavaScript

## 📦 Instalação

1. Instale as dependências:

```bash
npm install
```

## 🏃 Como Executar

### Modo de Desenvolvimento

```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

### Modo de Produção

```bash
npm run build
npm start
```

## 🎨 Recursos

- ✅ Design moderno com gradientes e efeitos de blur
- ✅ Totalmente responsivo (mobile-first)
- ✅ Integração com WhatsApp
- ✅ FAQ interativo com accordion
- ✅ Pronto para Meta Pixel e Google Analytics
- ✅ Animações suaves e transições
- ✅ SEO otimizado
- ✅ Performance otimizada

## ⚙️ Configurações

### Número do WhatsApp

O número já está configurado no arquivo `LandingMidasBet.tsx`:

```typescript
const phone = "5575988863498"; // WhatsApp Midas Marketing
```

**Link:** [https://wa.me/5575988863498](https://wa.me/5575988863498)

### Meta Pixel / Google Analytics

Descomente as linhas no arquivo `LandingMidasBet.tsx` na função `handleWhatsAppClick`:

```typescript
window.fbq?.("trackCustom", "WhatsAppClick", { source });
gtag?.("event", "whatsapp_click", { event_source: source });
```

E adicione os scripts no arquivo `app/layout.tsx`.

## 📁 Estrutura do Projeto

```
teste/
├── app/
│   ├── globals.css          # Estilos globais + Tailwind
│   ├── layout.tsx           # Layout principal
│   └── page.tsx             # Página inicial
├── LandingMidasBet.tsx      # Componente principal
├── package.json             # Dependências
├── tsconfig.json            # Config TypeScript
├── tailwind.config.js       # Config Tailwind
├── postcss.config.js        # Config PostCSS
├── next.config.js           # Config Next.js
└── README.md                # Este arquivo
```

## 🎯 Seções da Landing Page

1. **Header** - Logo e CTA principal
2. **Hero** - Título impactante com proposta de valor
3. **Dashboards** - Prova social com resultados reais
4. **Método Comprovado** - Credibilidade
5. **6 Etapas** - Processo de trabalho
6. **CTA Final** - Conversão
7. **FAQ** - Responde objeções
8. **Footer** - Informações adicionais

## 📱 Deploy

### Vercel (Recomendado)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Outras Plataformas

- Netlify
- Railway
- Render
- AWS Amplify

## 📄 Licença

Projeto proprietário - Midas Marketing © 2025

