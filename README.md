# Feira de Ciências - CEDUP Perfeito Manoel de Aguiar

Este projeto consiste em uma **página inicial responsiva** para a divulgação da Feira de Ciências da escola CEDUP Perfeito Manoel de Aguiar. O objetivo é apresentar os projetos dos alunos, fornecer informações e permitir contato com a organização da feira.

---

## Tecnologias Utilizadas

- **HTML**: Estrutura da página
- **Bootstrap 5.3 via CDN**: Grid responsivo, navbar, cards, modais e utilitários de tipografia e espaçamento
- **Bootstrap Icons**: Ícones para links externos
- **CSS customizado** (`style.css`): Ajustes de estilo específicos
- **JavaScript** (`script.js`): Interação do formulário e alertas de sucesso

---

## Estrutura do Projeto

### Navbar Responsiva
- Menu com links para **Início**, **Projetos** e **Contato**
- Funciona em dispositivos móveis com botão “hambúrguer”
- Background customizado em azul claro (`#e3f2fd`)

### Header
- Apresenta o nome da feira e da escola
- Títulos centralizados com tipografia destacada
- Texto de introdução convidativo

### Seção de Projetos
- **Grid responsivo** usando o sistema de colunas do Bootstrap
  - 4 projetos lado a lado em telas grandes
  - Colunas únicas em telas pequenas
- Cada projeto é exibido em um **card**:
  - Imagem do projeto
  - Nome do projeto
  - Descrição breve
  - Botão "Mais detalhes" que abre um **modal informativo**

### Modais de Detalhes
- Ao clicar em “Mais detalhes”, um **modal** é exibido com informações adicionais sobre o projeto
- Cada projeto possui seu próprio modal individual

### Formulário de Contato
- Campos: **Nome**, **E-mail** e **Mensagem**
- Botão de envio estilizado com classe personalizada
- Após o envio, exibe um **alerta de sucesso verde** confirmando que a mensagem foi recebida

### Footer
- Informações de copyright
- Link para o Instagram da escola com ícone correspondente

---

## Funcionalidades Principais

- Página totalmente responsiva para **desktop e dispositivos móveis**
- Layout limpo e organizado, com boa legibilidade usando **utilitários de espaçamento e tipografia**
- Interatividade com **modais** e **alertas dinâmicos** via JavaScript
- Estrutura modular que permite fácil adição de novos projetos ou campos no formulário