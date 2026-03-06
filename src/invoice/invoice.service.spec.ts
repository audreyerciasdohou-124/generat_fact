import { Test, TestingModule } from '@nestjs/testing';
import { InvoiceService } from './invoice.service';
import { HttpService } from '@nestjs/axios';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Invoice } from './entities/invoice.entity';


describe('InvoiceService', () => {
  let service: InvoiceService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InvoiceService,
        {
          provide: HttpService,
          useValue: { get: jest.fn() }, // Mock de HttpService
        },
        {
          provide: getRepositoryToken(Invoice),
          useValue: { save: jest.fn(), create: jest.fn() }, // Mock du Repository MySQL
        },
      ],
    }).compile();

    service = module.get<InvoiceService>(InvoiceService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});