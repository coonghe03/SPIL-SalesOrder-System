using Microsoft.EntityFrameworkCore;
using SPILSalesOrder.Domain.Entities;


namespace SPILSalesOrder.Infrastructure.Data;

public class ApplicationDbContext : DbContext
{

    public ApplicationDbContext(
        DbContextOptions<ApplicationDbContext> options)
        : base(options)
    {

    }


    public DbSet<Customer> Customers { get; set; }

    public DbSet<Item> Items { get; set; }

}