SELECT * FROM UNNEST([
 STRUCT(0 AS stagePercentage, 'Início de Atendimento' AS stageName, 'ViewContent' AS performanceEvent, 4761 AS totalConversations),
 (25,'Simulação de Crédito Realizada','Lead',3428),
 (50,'Proposta Comercial Enviada','AddToCart',2380),
 (75,'Documentação Enviada / Análise','InitiateCheckout',1785),
 (100,'Conversão Final Concluída','Purchase',1493)
]) ORDER BY stagePercentage;
