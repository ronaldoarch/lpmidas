# 📊 Meta Pixel - Rastreamento Configurado

## ✅ O que foi implementado

### 1. Meta Pixel (Facebook)
- **Pixel ID:** `1628527401063108`
- **Evento PageView:** Dispara automaticamente quando a página carrega
- **Evento Lead:** Dispara quando clicam nos botões de WhatsApp
- **Evento Custom (WhatsAppClick):** Rastreamento adicional com origem do clique

## 🎯 Eventos Rastreados

### Botões de WhatsApp que disparam eventos:
1. **Hero Principal** - `source: "hero_main"`
2. **CTA Final** - `source: "final_cta"`

### Estrutura do evento Lead:
```javascript
{
  content_name: 'WhatsApp Click',
  content_category: 'hero_main' | 'final_cta',
  value: 1.00,
  currency: 'BRL'
}
```

## 🔍 Como Testar

### 1. Via Console do Navegador (F12)
```javascript
// Verifique se o pixel está carregado
window.fbq

// Deve retornar uma função se estiver carregado
```

### 2. Via Meta Pixel Helper
1. Instale a extensão [Meta Pixel Helper](https://chrome.google.com/webstore/detail/meta-pixel-helper/fdgfkebogiimcoedlicjlajpkdmockpc)
2. Abra a landing page
3. Clique no ícone da extensão
4. Você deve ver:
   - ✅ PageView (ao carregar)
   - ✅ Lead (ao clicar nos botões)
   - ✅ WhatsAppClick (evento custom)

### 3. Via Facebook Events Manager
1. Acesse [Facebook Events Manager](https://business.facebook.com/events_manager/)
2. Selecione o Pixel ID: `1628527401063108`
3. Vá em "Testar Eventos"
4. Digite a URL da landing page
5. Clique nos botões e veja os eventos em tempo real

## 📈 Eventos Disponíveis no Facebook

- **PageView** - Visualização de página
- **Lead** - Conversão de lead (clique no WhatsApp)
- **WhatsAppClick** (Custom) - Rastreamento detalhado

## 🔧 Personalização

### Número do WhatsApp Configurado:
```typescript
// Em LandingMidasBet.tsx, linha 42
const phone = "5575988863498"; // WhatsApp Midas Marketing
```

**Link direto:** [https://wa.me/5575988863498](https://wa.me/5575988863498)

### Adicionar mais eventos:
```typescript
if (typeof window !== 'undefined' && (window as any).fbq) {
  (window as any).fbq('track', 'NomeDoEvento', {
    // parâmetros opcionais
  });
}
```

## 🎓 Uso de Campanhas

Com este pixel configurado, você pode:
1. Criar públicos personalizados de quem visitou a página
2. Criar públicos de quem clicou nos botões (Lead)
3. Fazer remarketing para visitantes
4. Otimizar campanhas para conversões de Lead
5. Criar Lookalike Audiences baseadas em leads

## ⚠️ Importante

- O pixel só funciona em produção ou com HTTPS
- Teste sempre com Meta Pixel Helper
- Os eventos levam alguns minutos para aparecer no Events Manager
- Certifique-se de ter permissões no Business Manager

## 📱 Google Analytics (Opcional)

O código também está preparado para GA4. Para ativar:

1. Adicione o script do GA4 no `layout.tsx`
2. Descomente as linhas 36-39 em `LandingMidasBet.tsx`

```typescript
if (typeof window !== 'undefined' && (window as any).gtag) {
  (window as any).gtag('event', 'whatsapp_click', { event_source: source });
}
```

