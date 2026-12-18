<p align="center">
  <a href="https://ghenotxt.vercel.app/"><img src="https://raw.githubusercontent.com/ghenosec/gheno.txt/refs/heads/master/public/pc-art.png" alt="Logo" height=355></a>
</p>
<h1 align="center">Gheno.txt</h1>

Portfólio de Lucas Carmona Gheno em formato de sistema operacional pessoal: o computador inicializa, você aperta START e navega por arquivos de texto com minhas experiências, projetos e destaques.

## Motivação

Precisava de um site para ser meu currículo e portfólio. Depois de ver vários portfólios, encontrei um no estilo de sistemas operacionais antigos, gostei muito da ideia e criei o meu. A parte inicial foi baseada em [Svelte](https://svelte.dev) e convertida para [TypeScript](https://www.typescriptlang.org/), com [Next.js](https://nextjs.org/) como base.

## Como funciona

- **Boot (`/`)** — sequência de inicialização de ~5s com barra de progresso. Pode ser pulada com qualquer tecla ou pelo botão "Pular". Depois da primeira visita (ou com `prefers-reduced-motion`), vai direto para a tela START.
- **Desktop (`/resume`)** — barra de menu do sistema, explorador lateral de arquivos e uma janela de aplicação. Cada seção é um arquivo (`readme.txt`, `sobre.txt`, `experiencia.log`, `projetos/`, `destaques.img`) e fica na URL (`/resume#projects`), então links diretos e o botão voltar funcionam. No celular, o explorador vira um dock inferior.
- **Janela** — o botão de fechar volta ao `readme.txt`; no `readme.txt`, ele "desliga" e volta para a tela inicial.
- **Temas** — dark (identidade original, verde fósforo) e light (papel de manual antigo). O light é o padrão para todos; o dark continua disponível no botão de tema e a escolha fica salva no navegador. O boot é sempre escuro, como uma BIOS.
- **Modais** — projetos, certificados, currículo e fotos dos destaques abrem em janelas sobre `<dialog>` nativo (Esc fecha, foco preso e devolvido).

## Estrutura

```
src/
├── data/                 # conteúdo centralizado (edite aqui)
│   ├── profile.ts        # perfil, links, apresentação, etapas, skills, certificados
│   ├── experience.ts     # experiências + formatação de período
│   ├── projects.ts       # projetos (featured / other / archive)
│   └── highlights.ts     # destaques da Folhastech
└── app/
    ├── layout.tsx        # fontes, metadados/SEO e script de tema sem flash
    ├── page.tsx          # boot + START
    ├── resume/page.tsx   # desktop: menu, explorador, janela e dock mobile
    ├── components/       # BiosLoader, Modal, Icon, ui (botões, cabeçalhos, tema, currículo)
    └── pages/            # conteúdo de cada arquivo/seção
```

Capturas de tela dos projetos ficam em `public/projects/` (1280×800).

## Decisões

- **Sem novas dependências.** Ícones são SVGs inline (`components/Icon.tsx`), modais usam `<dialog>` nativo e o tema usa variáveis CSS + Tailwind.
- **Tipografia:** Fira Code para a interface (identidade de terminal) e Geist para textos longos, que ficam mais legíveis.
- **`npm run lint`** passou a rodar `tsc --noEmit`, porque o `next lint` foi removido no Next.js 16 e o projeto não tem ESLint instalado.
- **Um único `tailwind.config.ts`** — havia um `.js` e um `.ts` duplicados (só o `.js` era lido).
- **Projetos** foram organizados em destaque (Velora, Indika1, cvPERFEITO, GestorTrip), outros e arquivo. Entradas duplicadas da landing do GestorTrip foram unidas, e as landings viraram links dentro do projeto principal.
- Projetos de repositório privado (Velora, Indika1) não têm link de código, e sua descrição se limita a informações públicas.

## Changelog

### 2.0 — redesign
- Sistema visual com tokens de cor, temas dark/light persistidos e respeito à preferência do sistema.
- Boot mais curto, com progresso, "pular" e entrada direta a partir da segunda visita.
- Novo desktop: menu do sistema com relógio, explorador lateral, janela com título e dock mobile.
- Navegação por hash, link de pular para o conteúdo, foco gerenciado e `prefers-reduced-motion`.
- Conteúdo reescrito e centralizado em `src/data`: nova apresentação, etapas de trabalho, skills por categoria e nível, linha do tempo com Indika1, vitrine de projetos com capturas, problema, participação, funcionalidades e status, e galeria de destaques com ampliação.
- Metadados de SEO/Open Graph, `lang="pt-BR"` e imagens otimizadas com `next/image`.

## Licença

Este projeto está sob licença MIT, fique à vontade para usá-lo como quiser.
