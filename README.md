# Funnel Performance — v2.0.9

Preserves all v2.0.6 options and data calculations. Own root reference, guarded resize callbacks, isolated host overflow, single clipped connector overlay. Manual height retains internal vertical scrolling. Rollback: v2.0.6.

# Atualização v2.0.6 — Smart Label Engine

Base: v2.0.5. O ID, as opções anteriores, a ordenação, as bases de cálculo e o limitador de etapas foram preservados.

**Identificadores:** estratégia Inteligente (padrão), Todos (layout original por linha), Manual (teto de rótulos); prioridade por volume, consulta ou posição; distância mínima, reposicionamento, conectores e seu estilo, quebra de linha/truncamento e prioridade opcional à primeira e última etapa. O motor inteligente atua sobre identificadores laterais no modo de altura automático com sobreposição desativada. A estratégia Manual é um teto, não garantia de que todos os rótulos caibam. Em modo manual de altura ou com sobreposição permitida, mantém-se a disposição por linha.

**Volume + percentual:** quando ambos estão habilitados, o segmento interno tenta a disposição original e a disposição inline, ajustando as fontes. Se o par não couber, ambos podem ser deslocados para o identificador lateral no modo inteligente; se não houver espaço, permanecem no tooltip. Não se exibe o volume interno sozinho quando o percentual está habilitado (salvo quando o percentual é exibido no identificador). Percentual indefinido é representado por —. As opções explícitas de ocultação continuam respeitadas.

**Demo:** abrir `demo.html?stages=27&height=550&distribution=adaptive` (ou usar 5 etapas para a amostra do mockup). Os 27 valores são reproduzidos do print para demonstração; não são dados consultados em produção.

**Testes:** `npm run build` e `npm test`. 23 testes com DOM simulado; Chromium testado com 27 etapas adaptativas em 1000 × 550 px (14 identificadores, 27 segmentos, sem overflow vertical). Homologação na instância Looker pendente.

---

# Looker Funnel — Performance v2.0.6

Substitui integralmente o visual anterior. Mesmo ID `recharts_custom_funnel`, mesmo label `Funil Recharts` e mesmo caminho `dist/bundle.js`. Não há modo clássico. Renderização SVG/DOM sem bibliotecas externas. Os arquivos React/Recharts antigos foram removidos; o build copia o arquivo fonte `index.js` para `dist/bundle.js`.

## Build e testes

Node.js 18+; `npm run build` e `npm test`. Não exige instalação de dependências. O teste usa DOM simulado, não uma instância Looker.

## Dados

Uma linha por etapa, sem pivôs. Por padrão usa primeira dimensão, primeira medida e ordem da consulta, como a versão anterior. O primeiro cálculo de tabela pode sobrescrever a porcentagem inicial exibida, quando habilitado em Dados (desativado por padrão). Para o novo mockup selecione também os campos de posição e evento e selecione-os nos menus dinâmicos em Dados. Configure escala 0–100 ou 0–1 e ordenação por posição. Volumes nulos são ignorados por padrão ou convertidos em zero; negativos são rejeitados. Denominador zero exibe travessão. As taxas só representam conversões reais se a consulta garantir uma população/coorte consistente.

## Personalização

Cabeçalho, paletas predefinidas ou personalizadas, gradiente, cores, fontes (dependem de disponibilidade no navegador), tamanhos, alinhamento lateral, largura, geometria linear ou proporcional, bordas, espaçamento, retenção, quebra e tooltip. Paletas são salvas por tile; não há sincronização automática com coleções administrativas. A largura mínima na geometria proporcional é configurável para legibilidade. Em tiles estreitos os rótulos permanecem ao lado e podem ser truncados (título ao passar o mouse). O modo automático calcula a altura das etapas conforme o espaço disponível, reduz fontes e margens e não usa scroll: comprime a geometria, põe rótulos e selos lado a lado em etapas baixas e omite textos que não cabem com legibilidade (tooltip preserva os detalhes). O modo manual mantém a altura escolhida. ResizeObserver recalcula ao redimensionar o tile. As opções são registradas no objeto options e via registerOptions; caso a aba Estilo no Explore novo não as exiba, use o Explore clássico.

## Publicação

Copie os arquivos para o repositório existente, removendo os arquivos antigos `index.tsx`, `FunnelViz.tsx`, `recharPuro.tsx`, `vite.config.ts`. Não publique node_modules. Execute build/test, commit, push e crie tag v2.0.9 (ou outra tag inédita). No Looker altere somente Main para https://cdn.jsdelivr.net/gh/JonathanAsf/looker-funnel-local@v2.0.9/dist/bundle.js . Preserve o ID administrativo existente e as permissões. Valide antes de trocar produção; rollback retornando à URL v2.0.7. A troca do URL afeta todos os tiles que usam o registro. Verifique a política corporativa antes de publicar código em repositório público.

## v2.0.4 — Etapas configuráveis

- Limitar etapas: desativado por padrão. Quando habilitado, exibe as primeiras N linhas após a ordenação configurada. Não altera a consulta.
- Quantidade máxima: 5 por padrão, ajustável pelo analista.
- Exibir quantidade de etapas: mostra o total e as omitidas quando o limitador está ativo.
- Distribuição da altura: uniforme, proporcional ao volume ou adaptativa (raiz quadrada do volume). Valores zero recebem um peso visual mínimo.
- Rótulos adaptativos: ativados por padrão; reduz ou oculta informações que não cabem.
- Mantém as opções originais da v2.0.3 e as fórmulas originais de retenção e quebra.

Demonstração: `demo.html?stages=27&height=500&limit=5&distribution=uniform` ou `demo.html?stages=27&height=500&distribution=adaptive`.

Validação: testes Node com DOM simulado; homologação visual e no Looker pendente.

## v2.0.6 — Dados e Identificadores

- Seletores dinâmicos de campos via registerOptions, atualizados quando os metadados da consulta mudam. Mantêm os IDs anteriores.
- Percentuais: inicial, máximo, anterior, soma dos volumes ou oculto. As bases são calculadas antes do limitador visual, após filtros de nulos/zeros e ordenação. A soma não equivale necessariamente a pessoas únicas.
- Quebra: anterior, inicial ou máximo; primeira etapa sem badge.
- Identificadores e valores com posição independente; porcentagem inline, acima, abaixo ou junto ao nome. Em espaços pequenos o ajuste adaptativo pode simplificar/ocultar textos.
- Marcador de cor, dimensão complementar, sobreposição opcional, dica personalizada com {name}, {value}, {percent}, {drop}, {event}, {position}.
- A opção de sobreposição pode causar colisões; desativada por padrão.
- A renderização e opções exigem homologação no Explore clássico. Não há garantia de editor no Explore novo.
- Rollback: retornar Main à tag v2.0.4.

## v2.0.9 — correção conservadora de tipografia
Base v2.0.7 com controles tipográficos da v2.0.8, sem alterar a geometria. Configurações nulas recuperam os padrões; erros de renderização exibem uma mensagem no tile. O modo legado permanece padrão. O ID da visualização não foi alterado. A causa da falha no Looker não foi confirmada; valide na instância antes de publicar em produção.
