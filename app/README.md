#Node.js

##O que é node?
Node.js é um ambiente de execução JavaScript multiplataforma e de código aberto que permite executar código JavaScript no lado do servidor, fora do contexto de um navegador web. A principal característica do Node.js é sua arquitetura orientada a eventos e não-bloqueante, que utiliza um modelo de I/O assíncrono.

##Por que usar node?
 A plataforma funciona como um **servidor de eventos de rede** que processa requisições HTTP, WebSockets, conexões TCP raw e outros protocolos de comunicação de forma assíncrona. Quando uma requisição de rede chega, o Node.js não cria uma nova thread para processá-la (como fazem os servidores tradicionais), mas sim registra a requisição no event loop e continua disponível para aceitar novas conexões.