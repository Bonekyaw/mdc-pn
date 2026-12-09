# Node Express + TypeScript + SQLite REST API

A simple Express starter kit using **raw parameterized SQL** against a standalone **SQLite** database (`better-sqlite3`). No ORM.

## Stack

- Express + TypeScript
- SQLite (local file)
- JWT auth + bcrypt
- express-validator
- File uploading
- Cursor-based product pagination

## Quick start

```bash
npm install
npm run dev
```

That is enough after cloning. On install/start the project automatically:

- creates `.env` from [`.env.example`](.env.example) if missing
- creates `data/` and `uploads/images/`
- migrates SQLite and seeds demo data when the database is empty

The API listens on port `8080` by default (`PORT` in `.env` if you set it).

### Environment

Default values (auto-copied to `.env`):

```
DB_PATH=./data/dev.db
TOKEN_SECRET="something hard to guess"
REFRESH_TOKEN_SECRET="Should be hard to guess"
```

`DB_PATH` is relative to the project root. The SQLite file under `data/` is gitignored.

### Database commands (optional)

| Command | Purpose |
|---------|---------|
| `npm run db:bootstrap` | Same auto-setup used by `postinstall` / server start |
| `npm run db:migrate` | Apply pending SQL migrations only |
| `npm run db:seed` | Force reset and reload demo data |
| `npm run db:setup` | Force re-seed (migrate + wipe + seed) |

### Demo account (after first seed)

- Phone: `778661260`
- Password: `12345678`

## API endpoints

`POST /api/v1/register` — Register  
`POST /api/v1/verify-otp` — Verify OTP  
`POST /api/v1/confirm-password` — Confirm password  
`POST /api/v1/login` — Login  
`POST /api/v1/refresh-token` — Refresh expired token  
`PUT /api/v1/admins/upload` — Upload file(s)  
`GET /api/v1/users/categories` — Categories  
`GET /api/v1/users/products` — Products (cursor pagination)  
`GET /api/v1/users/products/:id` — Product detail  
`PATCH /api/v1/users/products/favourite-toggle` — Toggle favourite  

### Auth examples

**Register**

```json
POST /api/v1/register
{ "phone": "0977******7" }
```

**Verify OTP**

```json
POST /api/v1/verify-otp
{ "phone": "77******7", "token": "...", "otp": "123456" }
```

**Confirm password**

```json
POST /api/v1/confirm-password
{ "token": "...", "phone": "77******7", "password": "12345678" }
```

**Login**

```json
POST /api/v1/login
{ "phone": "0977******7", "password": "12345678" }
```

## Security notes (raw SQL)

- All queries use **bound parameters** (`?`) via prepared statements — never concatenate user input into SQL.
- Dynamic `UPDATE` helpers only allow **whitelisted** table/column names.
- Sort order for product lists is fixed in code (`ORDER BY id DESC`), not taken from the request.
- Keep `express-validator` checks on controllers as the first line of defense.

## Project layout

```
db/
  migrations/     # Versioned .sql files
  migrate.ts      # Migration runner
  seed.ts         # Demo seed data
  setup.ts        # migrate + seed
src/
  db/
    client.ts     # SQLite connection
    sql.ts        # Safe query helpers
    types.ts      # Row types
  services/       # Data access with parameterized SQL
```

## Authorization helpers

```javascript
const authorise = require('./middlewares/authorise');
app.use("/api/v1", isAuth, authorise(true, "admin"), adminRoutes);
```

`true, "admin"` allows only the admin role. `false, "user"` denies the user role.

## Contact

If something is hard to solve:  
phonenai2014@gmail.com  
https://www.facebook.com/phonenyo1986/  
https://www.linkedin.com/in/phone-nyo-704596135
