using SPILSalesOrder.Domain.Entities;

namespace SPILSalesOrder.Application.Interfaces;

public interface ICustomerService
{
    Task<IEnumerable<Customer>> GetAllCustomersAsync();

    Task<Customer?> GetCustomerByIdAsync(int id);

    Task CreateCustomerAsync(Customer customer);

    Task UpdateCustomerAsync(Customer customer);

    Task DeleteCustomerAsync(int id);
}