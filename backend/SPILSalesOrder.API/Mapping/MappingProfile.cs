using AutoMapper;
using SPILSalesOrder.API.Models;
using SPILSalesOrder.Domain.Entities;

namespace SPILSalesOrder.API.Mapping;

public class MappingProfile : Profile
{
    public MappingProfile()
    {
        CreateMap<Customer, CustomerDto>().ReverseMap();
    }
}