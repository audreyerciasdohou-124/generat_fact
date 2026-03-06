import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { TypeOrmModule } from '@nestjs/typeorm'; // Import nécessaire pour TypeORM
import { InvoiceService } from './invoice.service';
import { InvoiceController } from './invoice.controller';
import { Invoice } from './entities/invoice.entity';

@Module({
  imports: [
    HttpModule, 
    // Sert à rendre l'entité "Invoice" disponible pour l'injection dans ce module
    TypeOrmModule.forFeature([Invoice]) 
  ],
  providers: [InvoiceService],
  controllers: [InvoiceController]
})
export class InvoiceModule {}