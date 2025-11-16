# Лабораторна робота №5: REST API для системи залізничних квитків

Метою цієї роботи була реалізація REST API бекенд-сервісу на базі boilerplate-проєкту, інтегрованого з власною схемою бази даних (система продажу квитків).

## Технологічний стек

* Node.js
* Express
* TypeScript
* TypeORM (v0.2.x)
* PostgreSQL (запущено через Docker)
* class-validator

## Реалізовані сутності та зв'язки

Було реалізовано дві ключові сутності з моєї курсової роботи:

1.  **`User` (Пасажир)**: Представляє таблицю `user_data`.
2.  **`Ticket` (Квиток)**: Представляє таблицю `ticket`.

Між ними налаштований зв'язок **One-to-Many**: один Пасажир (`User`) може мати багато Квитків (`Ticket`).

## Реалізовані API Ендпоінти

API дотримується архітектури `Controller` -> `Service` -> `DTO` / `Entity` та використовує `Middleware` для валідації вхідних даних.

### Пасажири (User Data)

* `POST /api/v1/passengers` - Створення нового пасажира (з валідацією DTO).
* `GET /api/v1/passengers` - Отримання списку всіх пасажирів.
* `GET /api/v1/passengers/:id` - Отримання пасажира за ID (з усіма його квитками).
* `PATCH /api/v1/passengers/:id` - Оновлення пасажира (з валідацією DTO).
* `DELETE /api/v1/passengers/:id` - Видалення пасажира.

### Квитки (Ticket)

* `POST /api/v1/tickets` - Створення нового квитка (з валідацією DTO).
* `GET /api/v1/tickets` - Отримання списку квитків (з даними пасажирів).
* `GET /api/v1/tickets/:id` - Отримання квитка за ID (з даними пасажира).
* `PATCH /api/v1/tickets/:id` - Оновлення квитка (з валідацією DTO).
* `DELETE /api/v1/tickets/:id` - Видалення квитка.

## Результати тестування в Postman (Лабораторна №5)

### 1. Створення Пасажира (`POST /api/v1/passengers`)

Успішне створення нового пасажира (відповідь `201 Created`).
![Створення пасажира](images/post_user.png)


### 2. Створення Квитка (`POST /api/v1/tickets`)

Успішне створення квитка для щойно створеного пасажира.
![Створення квитка](images/post_ticket.png)

### 3. Перевірка JOIN (`GET /api/v1/tickets/:id`)

Успішне отримання квитка, яке демонструє JOIN з даними пасажира (вкладений об'єкт `user`).
![Перевірка JOIN](images/get_ticket.png)

---

## Архітектура (Лабораторна робота №6)

Для виконання цієї роботи було проведено рефакторинг коду, щоб він відповідав сучасним архітектурним практикам та принципу розділення відповідальності (Separation of Concerns).

Архітектура тепер складається з чотирьох чітких шарів:

1.  **Middleware (Validation):** Перший рівень захисту. Його єдина задача — перевірити вхідні дані (`req.body`). Якщо дані невалідні, він негайно повертає помилку `400 Bad Request`.
2.  **Controller:** "Тонкий" шар, який діє як диспетчер. Він приймає запит (який вже пройшов валідацію), викликає відповідний метод сервісу та повертає клієнту відфільтровану відповідь (DTO).
3.  **Service:** "Мозок" додатку. Тут міститься вся бізнес-логіка (перевірки, робота зі зв'язаними сутностями тощо).
4.  **Repository:** Шар доступу до даних, який надається TypeORM. Використовується *тільки* всередині сервісів.

---

### Приклади коду (Лабораторна №6)

#### 1. Middleware (Валідація)

Цей middleware-валідатор перевіряє `req.body` під час створення нового пасажира (`User`).

```typescript
import { Request, Response, NextFunction } from 'express';
import { validate } from 'class-validator';
import { CreateUserDto } from '../../../dtos/user/user.dto';

export const validatorCreateUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const userDto = new CreateUserDto();
  userDto.name = req.body.name;
  userDto.surname = req.body.surname;
  userDto.dateOfBirth = req.body.dateOfBirth;
  userDto.sex = req.body.sex;
  userDto.email = req.body.email;
  userDto.phone = req.body.phone;

  const errors = await validate(userDto);

  if (errors.length > 0) {
    return res.status(400).json(errors);
  }

  req.body = userDto;
  return next();
};
```



#### 2. Service (Бізнес-логіка)

Сервіс інкапсулює всю логіку роботи з базою даних, використовуючи getRepository (для TypeORM 0.2.x).

```typescript

import { getRepository, Repository } from 'typeorm';
import { Ticket } from '../orm/entities/Ticket.entity';
import { User } from '../orm/entities/User.entity';
// ...

export class TicketService {
  private get ticketRepository(): Repository<Ticket> {
    return getRepository(Ticket);
  }

  private get userRepository(): Repository<User> {
    return getRepository(User);
  }

  async findOne(id: number): Promise<Ticket | null> {
    return this.ticketRepository.findOne({
      where: { id: id },
      relations: ['user'],
    });
  }

  // ...інші методи
}
```

#### 3. Response DTO (Фільтрація відповіді)

Цей DTO "огортає" відповідь сервера, щоб приховати внутрішні поля (bonuses, confirmed) від клієнта, як того вимагає завдання.

```typescript
import { User } from '../../orm/entities/User.entity';

export class UserResponseDto {
  id: number;
  name: string;
  surname: string;
  dateOfBirth: Date;
  sex: string;
  email: string;
  phone: string;

  constructor(user: User) {
    this.id = user.id;
    this.name = user.name;
    this.surname = user.surname;
    this.dateOfBirth = user.dateOfBirth;
    this.sex = user.sex;
    this.email = user.email;
    this.phone = user.phone;
  }
}
```

### Результати тестування (Лабораторна робота №6)

#### 1. Помилка валідації (`400 Bad Request`)

Тестування middleware-валідатора. Спроба створити пасажира з невалідним `email` та без `name`.

![Помилка валідації](images/lab6_400_error.png)

#### 2. Успішна відповідь (Response DTO)

Успішний запит `GET /api/v1/tickets/1`. Відповідь відфільтрована через `TicketResponseDto` та `UserResponseDto`.

![Успішний DTO](images/lab6_dto_success.png)
