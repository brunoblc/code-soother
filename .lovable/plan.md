

## Plano de Ajustes na Landing Page EVOLUA.VC

### Resumo das Alterações

Este plano abrange atualizações de textos, adição de estatísticas e criação de uma nova seção de preços na landing page.

---

### 1. Alterações no Hero (src/components/Hero.tsx)

#### 1.1 Atualizar Título Principal
- **De:** "Seu LinkedIn está te fazendo ser encontrado ou ignorado?"
- **Para:** "Transforme seu perfil profissional em uma marca que atrai entrevistas"

#### 1.2 Adicionar Novo Subtítulo
- Adicionar abaixo do título: "Ajudamos você a se destacar no mercado com perfis de LinkedIn estratégicos e currículos que conquistam recrutadores."

#### 1.3 Atualizar Card "Sessão Individual" (Passo 2)
- **Título:** "Sessão Individual" → "Sessões Individuais"
- **Descrição:** "Sessão de 1h30 para ajustes..." → "2 sessões de 1h para ajustes e treinamento focado nos 4 pilares."

#### 1.4 Reformular Seção de Estatísticas
Alterar de 2 para 3 métricas:

| Estatística | Descrição |
|-------------|-----------|
| **150+** | Perfis otimizados |
| **95%** | Satisfação |
| **15x** | Mais visibilidade* |

*Adicionar observação em texto menor: "Pode variar para + ou para - de acordo com cada perfil"

---

### 2. Atualizar Seção CTA (src/components/CTA.tsx)

#### 2.1 Adicionar Chamada para Conversa Gratuita
- Incluir texto: "Agende uma conversa de 15 minutos gratuita"
- Posicionar antes do botão de WhatsApp para reforçar o incentivo

---

### 3. Criar Nova Seção de Preços (src/components/Pricing.tsx)

#### 3.1 Estrutura do Componente
Novo componente dedicado com:
- Card central destacado com gradiente
- Exibição do preço parcelado: **12x de R$ 37,96**
- Exibição do preço à vista: **ou R$ 367,00 à vista**
- Efeitos visuais consistentes com o restante da página (blur, gradientes)
- Botão de ação conectado ao WhatsApp

---

### 4. Atualizar Estrutura da Página (src/pages/Index.tsx)

Adicionar o novo componente Pricing na ordem:

```text
Header
  │
  ├── Hero
  ├── Services
  ├── Testimonials
  ├── About
  ├── Pricing ← NOVO
  └── CTA
  │
Footer
```

---

### Detalhes Técnicos

**Arquivos a serem modificados:**
1. `src/components/Hero.tsx` - Atualização de textos e estatísticas
2. `src/components/CTA.tsx` - Adicionar texto sobre conversa gratuita
3. `src/components/Pricing.tsx` - Criar novo componente
4. `src/pages/Index.tsx` - Importar e adicionar Pricing

**Padrões visuais a manter:**
- Gradientes: `gradient-primary`, `gradient-accent`
- Cores: Azul escuro (#1a2a44), Turquesa (#00f5ff)
- Efeitos de blur para decorações de fundo
- Tipografia responsiva com classes `text-lg md:text-xl`
- Botões com conexão ao WhatsApp via `WHATSAPP_LINK`

