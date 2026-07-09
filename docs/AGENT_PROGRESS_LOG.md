# Registo de progresso do agente autónomo

Este ficheiro é atualizado pelo agente agendado diário (ver tarefa `cabaz-daily-dev`). Cada entrada regista o que foi feito nessa execução, para a execução seguinte saber por onde continuar e não repetir trabalho.

## Formato de cada entrada

```
## AAAA-MM-DD
- O que foi feito
- Branch: agent/AAAA-MM-DD-slug
- PR: <url de compare, se aplicável>
- Próximo passo sugerido: ...
```

(Sem entradas ainda — a primeira execução agendada cria a primeira entrada.)
