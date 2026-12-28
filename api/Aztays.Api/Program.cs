using System.Text.Json.Serialization;
using Aztays.Api.Data;
using Aztays.Api.Data.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Set in appsettings.json. It uses the Windows login; never commit a SQL password.
var connectionString = builder.Configuration.GetConnectionString("Default")
    ?? throw new InvalidOperationException(
        "Connection string 'Default' is missing. Add ConnectionStrings:Default to appsettings.json.");

builder.Services.AddDbContext<AppDbContext>(options => options.UseSqlServer(connectionString));

// Login endpoints, cookie settings and access rules are added in Phase 2.
builder.Services
    .AddIdentity<AppUser, IdentityRole<int>>()
    .AddEntityFrameworkStores<AppDbContext>()
    .AddDefaultTokenProviders();

builder.Services
    .AddControllers()
    .AddJsonOptions(options =>
        options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter()));

builder.Services.AddProblemDetails();
builder.Services.AddOpenApi();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();

    // Test page for the API, at /swagger. Development only.
    app.UseSwaggerUI(options =>
        options.SwaggerEndpoint("/openapi/v1.json", "Aztays API v1"));
}
else
{
    app.UseExceptionHandler();
    app.UseHsts();
    app.UseHttpsRedirection();
}

app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();

app.Run();
