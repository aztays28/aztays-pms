using Aztays.Api.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Aztays.Api.Controllers;

[ApiController]
[Route("api/health")]
public class HealthController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> Get(CancellationToken cancellationToken)
    {
        if (!await db.Database.CanConnectAsync(cancellationToken))
        {
            return StatusCode(StatusCodes.Status503ServiceUnavailable,
                new { api = "ok", database = "unavailable" });
        }

        var pending = await db.Database.GetPendingMigrationsAsync(cancellationToken);

        return Ok(new { api = "ok", database = "connected", pendingMigrations = pending.Count() });
    }
}
