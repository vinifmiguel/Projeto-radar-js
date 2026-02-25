# 🚦 Sistema de Monitoramento de Velocidade

Uma aplicação web interativa desenvolvida para simular um radar de trânsito, processando dados de velocidade e classificando infrações com base em regras lógicas. 

Este projeto une fundamentos de lógica de programação com foco em usabilidade e feedback visual claro para o usuário final.

## 🚀 Funcionalidades

* **Processamento de Dados:** Captura e conversão de dados inseridos pelo usuário em tempo real.
* **Motor de Regras (Condições):** Avaliação da velocidade com base em um limite pré-estabelecido (80 km/h), classificando a situação em:
  * Dentro do limite (Seguro)
  * Infração Média (Até 20% acima do limite)
  * Infração Grave (Mais de 20% acima do limite)
* **Feedback Visual Dinâmico:** Alteração automática da interface (cores e mensagens) utilizando manipulação de classes CSS pelo JavaScript.

## 🛠️ Tecnologias Utilizadas

* **HTML5:** Estruturação semântica da interface.
* **CSS3:** Estilização responsiva e separação de classes para manipulação de estado (`.ok`, `.multaMedia`, `.multaGrave`).
* **JavaScript (ES6+):** * Uso de variáveis de escopo de bloco (`const`).
  * Manipulação do DOM (`querySelector`, `textContent`, `innerHTML`).
  * Escuta de eventos isolada do HTML (`addEventListener`).
  * Template Literals para concatenação de strings.

## 🧠 Aprendizados e Boas Práticas

Este projeto foi construído seguindo os padrões de **Clean Code**, mantendo a estrutura (HTML), o design (CSS) e o comportamento (JS) em arquivos separados. O foco principal foi dominar o controle de fluxo da aplicação através de estruturas condicionais (`if`, `else if`, `else`) e garantir a tipagem correta dos dados capturados de formulários.