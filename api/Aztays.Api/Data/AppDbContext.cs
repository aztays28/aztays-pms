using Aztays.Api.Data.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace Aztays.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options)
    : IdentityDbContext<AppUser, IdentityRole<int>, int>(options)
{
    public DbSet<Property> Properties => Set<Property>();
    public DbSet<Booking> Bookings => Set<Booking>();

    protected override void ConfigureConventions(ModelConfigurationBuilder configurationBuilder)
    {
        configurationBuilder.Properties<decimal>().HavePrecision(18, 2);
    }

    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        builder.Entity<AppUser>(user =>
        {
            user.Property(u => u.FullName).HasMaxLength(150);
        });

        builder.Entity<Property>(property =>
        {
            property.Property(p => p.Code).HasMaxLength(30);
            property.Property(p => p.Name).HasMaxLength(150);
            property.Property(p => p.UnitType).HasMaxLength(50);
            property.Property(p => p.UnitNumber).HasMaxLength(30);
            property.Property(p => p.Floor).HasMaxLength(30);
            property.Property(p => p.City).HasMaxLength(100);
            property.Property(p => p.District).HasMaxLength(100);
            property.Property(p => p.LocationUrl).HasMaxLength(500);
            property.Property(p => p.WifiDetails).HasMaxLength(200);
            property.Property(p => p.HostName).HasMaxLength(150);
            property.Property(p => p.HostContact).HasMaxLength(50);
            property.Property(p => p.AzSharePercent).HasPrecision(5, 2);

            property.HasIndex(p => p.Code).IsUnique();

            property.ToTable(t => t.HasCheckConstraint(
                "CK_Properties_AzSharePercent", "[AzSharePercent] BETWEEN 0 AND 100"));
        });

        builder.Entity<Booking>(booking =>
        {
            booking.Property(b => b.Platform).HasConversion<string>().HasMaxLength(20);
            booking.Property(b => b.Status).HasConversion<string>().HasMaxLength(20);
            booking.Property(b => b.ConfirmationCode).HasMaxLength(50);
            booking.Property(b => b.GuestName).HasMaxLength(150);
            booking.Property(b => b.AzSharePercent).HasPrecision(5, 2);
            booking.Property(b => b.RowVersion).IsRowVersion();

            booking.HasOne(b => b.Property)
                .WithMany(p => p.Bookings)
                .HasForeignKey(b => b.PropertyId)
                .OnDelete(DeleteBehavior.Restrict);

            booking.HasOne(b => b.CreatedBy)
                .WithMany()
                .HasForeignKey(b => b.CreatedById)
                .OnDelete(DeleteBehavior.Restrict);

            booking.HasOne(b => b.UpdatedBy)
                .WithMany()
                .HasForeignKey(b => b.UpdatedById)
                .OnDelete(DeleteBehavior.Restrict);

            // Used by the calendar and the overlapping-dates check.
            booking.HasIndex(b => new { b.PropertyId, b.CheckIn, b.CheckOut });

            // The same code cannot be entered twice for one platform.
            booking.HasIndex(b => new { b.Platform, b.ConfirmationCode })
                .IsUnique()
                .HasFilter("[ConfirmationCode] IS NOT NULL");

            booking.ToTable(t =>
            {
                t.HasCheckConstraint("CK_Bookings_Dates", "[CheckOut] > [CheckIn]");
                t.HasCheckConstraint("CK_Bookings_Amounts",
                    "[Amount] >= 0 AND [Discount] >= 0 AND [Commission] >= 0");
            });
        });
    }
}
