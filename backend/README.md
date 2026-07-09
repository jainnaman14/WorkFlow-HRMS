# WorkFlow HRMS Backend

.NET 8 Web API + PostgreSQL + Entity Framework Core.

## Run

```powershell
cd backend/WorkFlow.Api
dotnet restore
dotnet run
```

API: http://localhost:5000
Swagger: http://localhost:5000/swagger

## PostgreSQL connection

Default connection string:

```text
Host=localhost;Port=5432;Database=workflow_hrms;Username=postgres;Password=postgres
```

Change the password in `appsettings.json` if your PostgreSQL password is different.
