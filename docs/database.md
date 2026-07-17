# Структура базы данных


Используется PostgreSQL.


ORM:

Prisma.


## Основные сущности


## Department

Хранит подразделения сотрудников.


Поля:

- id
- name


Связь:

Одно подразделение содержит несколько сотрудников.


---


## Employee

Хранит информацию о сотрудниках.


Поля:

- id
- fullName
- position
- departmentId


Связи:

Employee → Department

Employee → Request (author)

Employee → Request (executor)



---


## Request

Хранит заявки.


Поля:

- id
- number
- createdAt
- description
- deadline
- status
- authorId
- executorId


Связи:

Request имеет:

- автора;
- исполнителя.


---


## Нормализация

Данные разделены по отдельным таблицам:

- сотрудники;
- подразделения;
- заявки.


Это исключает:

- повторение данных;
- дублирование информации;
- проблемы обновления.


Используются связи между таблицами через внешние ключи.