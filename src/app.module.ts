import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InvoiceModule } from './invoice/invoice.module';
import { Invoice } from './invoice/entities/invoice.entity';

@Module({
  imports: [
    // Configuration globale de la base de données
    TypeOrmModule.forRoot({
      type: 'mysql',            
      host: 'localhost',        
      port: 3306,              
      username: 'root',         
      password: 'root',          
      database: 'fexxpay_db',    
      entities: [Invoice],      // On liste les entités à gérer
      synchronize: true,        // TRÈS IMPORTANT : Crée la table automatiquement au démarrage
    }),
    InvoiceModule,
  ],
})
export class AppModule {}