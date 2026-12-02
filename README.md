# Looker Funnel — Performance v2.0.5

Substitui integralmente o visual anterior. Mesmo ID `recharts_custom_funnel`, mesmo label `Funil Recharts` e mesmo caminho `dist/bundle.js`. Não há modo clássico. Renderização SVG/DOM sem bibliotecas externas. Os arquivos React/Recharts antigos foram removidos; o build copia o arquivo fonte `index.js` para `dist/bundle.js`.

## Build e testes

Node.js 18+; `npm run build` e `npm test`. Não exige instalação de dependências. O teste usa DOM simulado, não uma instância Looker.

## Dados

Uma linha por etapa, sem pivôs. Por padrão usa primeira dimensão, primeira medida e ordem da consulta, como a versão anterior. O primeiro cálculo de tabela pode sobrescrever a porcentagem inicial exibida, quando habilitado em Dados (desativado por padrão). Para o novo mockup selecione também os campos de posição e evento e selecione-os nos menus dinâmicos em Dados. Configure escala 0–100 ou 0–1 e ordenação por posição. Volumes nulos são ignorados por padrão ou convertidos em zero; negativos são rejeitados. Denominador zero exibe travessão. As taxas só representam conversões reais se a consulta garantir uma população/coorte consistente.

## Personalização

Cabeçalho, paletas predefinidas ou personalizadas, gradiente, cores, fontes (dependem de disponibilidade no navegador), tamanhos, alinhamento lateral, largura, geometria linear ou proporcional, bordas, espaçamento, retenção, quebra e tooltip. Paletas são salvas por tile; não há sincronização automática com coleções administrativas. A largura mínima na geometria proporcional é configurável para legibilidade. Em tiles estreitos os rótulos permanecem ao lado e podem ser truncados (título ao passar o mouse). O modo automático calcula a altura das etapas conforme o espaço disponível, reduz fontes e margens e não usa scroll: comprime a geometria, põe rótulos e selos lado a lado em etapas baixas e omite textos que não cabem com legibilidade (tooltip preserva os detalhes). O modo manual mantém a altura escolhida. ResizeObserver recalcula ao redimensionar o tile. As opções são registradas no objeto options e via registerOptions; caso a aba Estilo no Explore novo não as exiba, use o Explore clássico.

## Publicação

Copie os arquivos para o repositório existente, removendo os arquivos antigos `index.tsx`, `FunnelViz.tsx`, `recharPuro.tsx`, `vite.config.ts`. Não publique node_modules. Execute build/test, commit, push e crie tag v2.0.5 (ou outra tag inédita). No Looker altere somente Main para https://cdn.jsdelivr.net/gh/JonathanAsf/looker-funnel-local@v2.0.5/dist/bundle.js . Preserve o ID administrativo existente e as permissões. Valide antes de trocar produção; rollback retornando à URL v2.0.1. A troca do URL afeta todos os tiles que usam o registro. Verifique a política corporativa antes de publicar código em repositório público.

## v2.0.4 — Etapas configuráveis

- Limitar etapas: desativado por padrão. Quando habilitado, exibe as primeiras N linhas após a ordenação configurada. Não altera a consulta.
- Quantidade máxima: 5 por padrão, ajustável pelo analista.
- Exibir quantidade de etapas: mostra o total e as omitidas quando o limitador está ativo.
- Distribuição da altura: uniforme, proporcional ao volume ou adaptativa (raiz quadrada do volume). Valores zero recebem um peso visual mínimo.
- Rótulos adaptativos: ativados por padrão; reduz ou oculta informações que não cabem.
- Mantém as opções originais da v2.0.3 e as fórmulas originais de retenção e quebra.

Demonstração: `demo.html?stages=27&height=500&limit=5&distribution=uniform` ou `demo.html?stages=27&height=500&distribution=adaptive`.

Validação: testes Node com DOM simulado; homologação visual e no Looker pendente.

## v2.0.5 — Dados e Identificadores

- Seletores dinâmicos de campos via registerOptions, atualizados quando os metadados da consulta mudam. Mantêm os IDs anteriores.
- Percentuais: inicial, máximo, anterior, soma dos volumes ou oculto. As bases são calculadas antes do limitador visual, após filtros de nulos/zeros e ordenação. A soma não equivale necessariamente a pessoas únicas.
- Quebra: anterior, inicial ou máximo; primeira etapa sem badge.
- Identificadores e valores com posição independente; porcentagem inline, acima, abaixo ou junto ao nome. Em espaços pequenos o ajuste adaptativo pode simplificar/ocultar textos.
- Marcador de cor, dimensão complementar, sobreposição opcional, dica personalizada com {name}, {value}, {percent}, {drop}, {event}, {position}.
- A opção de sobreposição pode causar colisões; desativada por padrão.
- A renderização e opções exigem homologação no Explore clássico. Não há garantia de editor no Explore novo.
- Rollback: retornar Main à tag v2.0.4.
