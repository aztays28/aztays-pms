using Microsoft.AspNetCore.Identity;

namespace Aztays.Api.Data.Entities;

public class AppUser : IdentityUser<int>
{
    public required string FullName { get; set; }
    public bool IsActive { get; set; } = true;
}
