# Looker Funnel Performance

![Version](https://img.shields.io/badge/version-3.6-059669) ![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E) ![Dependencies](https://img.shields.io/badge/dependencies-0-059669)

Visualização de funil personalizável para o Looker, desenvolvida com JavaScript, SVG e CSS. Projetada para representar etapas de atendimento, jornadas e conversões com quantidade dinâmica de registros, mantendo a legibilidade em dashboards de diferentes dimensões.

## Recursos

- Geometria linear ou proporcional, com distribuição de altura uniforme, proporcional ao volume ou adaptativa.
- Smart Label Engine: seleção e reposicionamento de identificadores, resolução de colisões e linhas conectoras configuráveis.
- Volume e percentual exibidos em conjunto quando habilitados; fallback para rótulos laterais ou tooltip quando não houver espaço.
- Limites independentes de etapas e identificadores, sem modificar a consulta.
- Seletores dinâmicos de dimensões, medidas, posição e evento de performance.
- Paletas predefinidas e personalizadas, gradientes, tipografia, bordas, sombras e espaçamentos.
- Redimensionamento automático com ResizeObserver e modo manual de altura.
- Tooltips configuráveis e suporte a cálculo de tabela opcional.

## Início rápido

Requisito: Node.js 18 ou superior. Não há dependências externas para instalar.

```bash
npm run build
npm test
```

Abra `demo.html` no navegador. Para simular diferentes cenários, utilize os parâmetros de URL:

```text
demo.html?stages=5&height=500&distribution=uniform
demo.html?stages=27&height=550&distribution=adaptive
demo.html?stages=27&height=500&limit=5&distribution=uniform
```

## Contrato de dados

Uma linha por etapa, sem pivôs. Por padrão, a primeira dimensão identifica a etapa, a primeira medida fornece o volume e a ordem da consulta é preservada. Os campos adicionais são opcionais.

| Campo ilustrativo | Tipo | Obrigatório |
|---|---|---|
| `stage_name` | Dimensão | Sim |
| `volume` | Measure | Sim |
| `stage_position` | Dimensão numérica | Não |
| `performance_event` | Dimensão | Não |

Exemplo sintético:

| Etapa | Posição | Evento | Volume |
|---|---:|---|---:|
| Início | 0 | ViewContent | 1000 |
| Interesse | 25 | Lead | 800 |
| Proposta | 50 | AddToCart | 600 |
| Análise | 75 | InitiateCheckout | 400 |
| Conversão | 100 | Purchase | 250 |

Selecione os campos no Explore e configure os seletores da aba Dados. Não é necessário utilizar os nomes ilustrativos acima. Valores nulos podem ser ignorados ou convertidos para zero; volumes negativos são rejeitados. Denominadores iguais a zero resultam em percentual indefinido.

## Configurações

| Categoria | Controles |
|---|---|
| Cabeçalho | Título, subtítulo e visibilidade |
| Dados | Seleção de campos, ordenação, nulos, escala de posição e bases de cálculo |
| Etapas | Limite visual, contador e distribuição de altura |
| Identificadores | Posições, porcentagens, quebra, eventos, estratégia, prioridade, conectores e tooltip |
| Cores | Paletas, gradientes e cores individuais |
| Tipografia | Fontes, tamanhos e pesos |
| Layout | Geometria, largura, altura, bordas e espaçamento |

### Distribuição e responsividade

- Uniforme: pesos iguais para todos os segmentos.
- Proporcional: pesos baseados nos volumes.
- Adaptativa: pesos baseados na raiz quadrada dos volumes, equilibrando espaço e legibilidade.

No modo automático, o gráfico se ajusta ao tile. A estratégia inteligente prioriza os rótulos e utiliza conectores para reposicioná-los quando necessário. O modo manual de identificadores define um teto, não uma garantia de que todos caibam. O limitador de etapas, desativado por padrão, seleciona as primeiras N etapas após ordenação; o limite de identificadores não remove segmentos.

### Métricas

```text
Percentual inicial = volume atual / volume inicial × 100
Variação (quebra) = (volume atual / volume de referência − 1) × 100
```

As bases podem ser configuradas no editor. Os denominadores são calculados sobre os registros elegíveis antes do limitador visual. A quebra padrão compara etapas consecutivas. Uma redução aparece como valor negativo. A opção percentual sobre a soma dos volumes não representa necessariamente participação de pessoas únicas. Para interpretar os números como conversão ou abandono, a origem dos dados deve garantir uma coorte consistente e sequência válida.

### Tooltip

Variáveis disponíveis: `{name}`, `{value}`, `{percent}`, `{drop}`, `{event}`, `{position}`.

## Instalação no Looker

1. Gere o bundle e publique `dist/bundle.js` em uma URL HTTPS autorizada.
2. Acesse **Admin → Platform → Visualizations**.
3. Adicione ou edite a visualização conforme a tabela:

| Campo | Valor |
|---|---|
| ID | `recharts_custom_funnel` |
| Label | `Funil Recharts` |
| Main | URL HTTPS do bundle |
| Dependencies | Vazio |

Ao atualizar um registro existente, preserve seu ID e altere apenas o Main. A troca afeta todos os tiles que utilizam o registro.

### Publicação via GitHub e jsDelivr

Em um repositório já configurado, após build e testes:

```bash
git add .
git commit -m "release: funnel performance"
git push origin main
git tag -a v3.6 -m "Release v3.6"
git push origin v3.6
```

URL de distribuição (substitua os placeholders):

```text
https://cdn.jsdelivr.net/gh/OWNER/REPOSITORY@v3.6/dist/bundle.js
```

Utilize uma tag inédita para novas versões. Para rollback, restaure a última URL homologada no Looker. Publique somente código e exemplos autorizados; não inclua credenciais, dados internos ou `node_modules`.

## Estrutura

```text
.
├── index.js          # Código-fonte da visualização
├── dist/bundle.js    # Artefato de distribuição
├── build.cjs         # Geração do bundle
├── test.cjs          # Testes automatizados
├── demo.html         # Demonstração local
├── mock_data.sql     # Consulta de demonstração
├── package.json
└── README.md
```

## Compatibilidade e limitações

- Looker Visualization API 2.0; opções dinâmicas via `registerOptions`.
- Se o novo Explore não apresentar opções de estilo, utilize o editor clássico enquanto disponível.
- Paletas são configuradas por tile; não há sincronização automática com coleções administrativas.
- Em espaço insuficiente, alguns textos ficam disponíveis apenas no tooltip. Fontes dependem da disponibilidade no navegador.
- Validação da versão: 23 testes com DOM simulado e teste de renderização Chromium com 27 etapas em 1000 × 550 px. A homologação na instância de destino é necessária.

## Histórico de versões

| Versão | Evolução |
|---|---|
| 3.1–3.3 | Personalização e ajustes responsivos |
| 3.4 | Limitador de etapas e distribuição de altura |
| 3.5 | Seletores dinâmicos e posicionamento de identificadores |
| 3.6 | Smart Label Engine e preservação conjunta de volume e percentual |

## Referências

- [Looker Custom Visualization API](https://github.com/looker/custom_visualizations_v2)
- [jsDelivr](https://www.jsdelivr.com/)
