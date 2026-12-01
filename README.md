# Looker Funnel — Performance v2.0.1

Substitui integralmente o visual anterior. Mesmo ID `recharts_custom_funnel`, mesmo label `Funil Recharts` e mesmo caminho `dist/bundle.js`. Não há modo clássico. Renderização SVG/DOM sem bibliotecas externas. Os arquivos React/Recharts antigos foram removidos; o build copia o arquivo fonte `index.js` para `dist/bundle.js`.

## Build e testes

Node.js 18+; `npm run build` e `npm test`. Não exige instalação de dependências. O teste usa DOM simulado, não uma instância Looker.

## Dados

Uma linha por etapa, sem pivôs. Por padrão usa primeira dimensão, primeira medida e ordem da consulta, como a versão anterior. O primeiro cálculo de tabela pode sobrescrever a retenção exibida (desative em Dados para usar cálculo automático). Para o novo mockup selecione também os campos de posição e evento e informe seus nomes técnicos completos nas configurações Dados. Configure escala 0–100 ou 0–1 e ordenação por posição. Valores nulos ou negativos são rejeitados. Denominador zero exibe travessão. As taxas só representam conversões reais se a consulta garantir uma população/coorte consistente.

## Personalização

Cabeçalho, paletas predefinidas ou personalizadas, gradiente, cores, fontes (dependem de disponibilidade no navegador), tamanhos, alinhamento lateral, largura, geometria linear ou proporcional, bordas, espaçamento, retenção, quebra e tooltip. Paletas são salvas por tile; não há sincronização automática com coleções administrativas. A largura mínima na geometria proporcional é configurável para legibilidade. Em tiles estreitos os rótulos permanecem ao lado e podem ser truncados (título ao passar o mouse). O modo automático calcula a altura das etapas conforme o espaço disponível, reduz fontes e margens e usa scroll quando nem a altura mínima de 24px comporta todas as etapas. O modo manual mantém a altura escolhida. ResizeObserver recalcula ao redimensionar o tile. As opções são registradas no objeto options e via registerOptions; caso a aba Estilo no Explore novo não as exiba, use o Explore clássico.

## Publicação

Copie os arquivos para o repositório existente, removendo os arquivos antigos `index.tsx`, `FunnelViz.tsx`, `recharPuro.tsx`, `vite.config.ts`. Não publique node_modules. Execute build/test, commit, push e crie tag v2.0.1 (ou outra tag inédita). No Looker altere somente Main para https://cdn.jsdelivr.net/gh/JonathanAsf/looker-funnel-local@v2.0.1/dist/bundle.js . Preserve o ID administrativo existente e as permissões. Valide antes de trocar produção; rollback retornando à URL v2.0.0. A troca do URL afeta todos os tiles que usam o registro. Verifique a política corporativa antes de publicar código em repositório público.
