# WorkFlow HRMS - VS Code Project

This project contains:

- `frontend` - Next.js + Tailwind CSS WorkFlow HRMS UI
- `backend/WorkFlow.Api` - .NET 8 Web API + PostgreSQL scaffold

## Run Frontend

```powershell
cd frontend
npm install
npm run dev
```

Open the URL shown in terminal, usually:

```text
http://localhost:3000
```

If port 3000 is busy, Next.js may use `3001`.

## Run Backend

```powershell
cd backend/WorkFlow.Api
dotnet restore
dotnet run
```

Backend URL:

```text
http://localhost:5000
```

Test API:

```text
http://localhost:5000/api/employees
```

## Important

This ZIP uses the uploaded frontend files:

- `app/page.tsx`
- `app/layout.tsx`
- `app/globals.css` adjusted to Tailwind v3 syntax for stable styling
- `lib/workflowData.ts`
