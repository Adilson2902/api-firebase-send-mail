# Ferramentas locais · api-firebase-send-mail

Execute na raiz com Node.js 20 ou superior. Não exige pacotes extras.

## Monitor de resposta

Com o servidor em execução, use a porta configurada ou a padrão 5000. A rota medida é `/healthz`. O monitor consulta apenas o loopback. Uma resposta válida do processo não garante acesso às dependências. 

```sh
node check-health.cjs --help
node check-health.cjs --contagem=5 --aguardar=3000 --intervalo=500 --detalhes
node check-health.cjs --contagem=10 --minimo=90 --p95=400 --json
node check-health.cjs --contagem=5 --csv
```

Os limites são exemplos ajustáveis. A mediana e o p95 usam a ordem das amostras válidas com arredondamento de posição para cima. As tentativas de repetição fazem parte da mesma amostra. A opção de espera antecede a coleta. A saída 0 indica sucesso, 1 falha de qualidade e 2 argumento ou lote inválido.

## Pré-validação de mensagens individuais para conferir antes do envio

```sh
node local/validate.cjs --exemplo | node local/validate.cjs
node local/validate.cjs < lote.json
node --test local/local.test.cjs
```

Envie uma lista de objetos conforme o exemplo. A utilidade só confere o lote em memória. Não importa dados, não altera o contrato da API e não consulta registros existentes. Em conflitos, o primeiro item válido tem prioridade. Revise as suspeitas antes de descartar qualquer linha. As regras de conferência podem ser mais estritas que o servidor.

- Valida destinatário único por mensagem.
- Identifica assuntos vazios.
- Detecta quebras de linha no assunto.
- Identifica conteúdo vazio mesmo com espaços.
- Evita duplicação de destinatário, assunto e mensagem.
- Conta destinatários e bytes úteis sem enviar e-mail.
