namespace Aztays.Api.Data.Entities;

public enum BookingPlatform
{
    Direct,
    Airbnb,
    Gathern,
    BookingCom
}

public enum BookingStatus
{
    Confirmed,
    Cancelled
}

public class Booking
{
    public int Id { get; set; }

    public int PropertyId { get; set; }
    public Property Property { get; set; } = null!;

    public BookingPlatform Platform { get; set; }

    /// <summary>The platform's own code. Empty for direct bookings.</summary>
    public string? ConfirmationCode { get; set; }

    public required string GuestName { get; set; }

    public DateOnly CheckIn { get; set; }
    public DateOnly CheckOut { get; set; }

    public BookingStatus Status { get; set; } = BookingStatus.Confirmed;

    public decimal Amount { get; set; }
    public decimal Discount { get; set; }
    public decimal Commission { get; set; }

    /// <summary>The property's percentage at the time of booking, so later changes do not alter it.</summary>
    public decimal AzSharePercent { get; set; }
    public decimal AzShareAmount { get; set; }
    public decimal HostShareAmount { get; set; }

    public int CreatedById { get; set; }
    public AppUser CreatedBy { get; set; } = null!;
    public DateTime CreatedAtUtc { get; set; }

    public int? UpdatedById { get; set; }
    public AppUser? UpdatedBy { get; set; }
    public DateTime? UpdatedAtUtc { get; set; }

    /// <summary>Lets SQL Server detect two people saving the same booking.</summary>
    public byte[] RowVersion { get; set; } = [];
}
