namespace Aztays.Api.Data.Entities;

public class Property
{
    public int Id { get; set; }

    public required string Code { get; set; }
    public required string Name { get; set; }
    public string? UnitType { get; set; }
    public string? UnitNumber { get; set; }
    public string? Floor { get; set; }
    public int Rooms { get; set; }

    public required string City { get; set; }
    public string? District { get; set; }
    public string? LocationUrl { get; set; }
    public string? WifiDetails { get; set; }

    public string? HostName { get; set; }
    public string? HostContact { get; set; }

    /// <summary>Percentage from 0 to 100. Copied to each booking when it is created.</summary>
    public decimal AzSharePercent { get; set; }

    /// <summary>Properties are deactivated, not deleted, so old bookings keep their property.</summary>
    public bool IsActive { get; set; } = true;

    public List<Booking> Bookings { get; set; } = [];
}
