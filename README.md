# Aplicação Web de Cadastro de Equipamentos

Este projeto é uma aplicação web Django para cadastrar e gerenciar equipamentos. Inclui uma API REST para operações CRUD e uma interface web simples para os usuários interagirem com os dados dos equipamentos.

## Funcionalidades

- Cadastrar novos equipamentos com detalhes como Tipo, Fabricante, Modelo, Número de Série, Data de Compra e Valor de Compra.
- Visualizar uma lista de equipamentos cadastrados em formato de tabela.
- Editar os detalhes de equipamentos existentes.
- Visualizar informações detalhadas sobre equipamentos específicos.
- API REST para gerenciar equipamentos com endpoints para criar, ler, atualizar e excluir equipamentos.


## Instalação

1. Clone o repositório:
   ```
   git clone https://github.com/m-Theilor/django-app
   ```
   ```
   cd django-app
   ```

2. Crie um ambiente virtual:
   ```
   python -m venv .venv
   ```
   ```
   .venv\Scripts\activate
   ```

3. Instale os pacotes necessários:
   ```
   pip install -r requirements.txt
   ```

4. Aplique as migrações:
   ```
   python manage.py migrate
   ```

5. Execute o servidor de desenvolvimento:
   ```
   python manage.py runserver
   ```

## Uso

- Acesse a interface web em `http://127.0.0.1:8000/`.
- Use os formulários fornecidos para adicionar ou editar equipamentos.
- Visualize a lista de equipamentos cadastrados e os detalhes de cada item.

## Endpoints da API

- `GET /api/equipment/` - Lista todos os equipamentos
- `POST /api/equipment/` - Cria um novo equipamento
- `GET /api/equipment/<id>/` - Recupera um equipamento específico
- `PUT /api/equipment/<id>/` - Atualiza um equipamento específico
- `DELETE /api/equipment/<id>/` - Exclui um equipamento específico