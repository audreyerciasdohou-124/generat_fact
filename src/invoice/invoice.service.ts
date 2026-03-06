import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { InjectRepository } from '@nestjs/typeorm'; // Pour injecter la base de données
import { Repository } from 'typeorm'; // Type de l'outil de gestion de base
import { firstValueFrom } from 'rxjs';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { Invoice } from './entities/invoice.entity';

@Injectable()
export class InvoiceService {
  constructor(
    private readonly httpService: HttpService,
    // InjectRepository permet à NestJS de nous donner l'outil pour gérer la table Invoice
    @InjectRepository(Invoice)
    private readonly invoiceRepository: Repository<Invoice>,
  ) {}

  async generateInvoice(data: CreateInvoiceDto) {
    const url = `https://api.feexpay.me/api/facture/rxS3sQFfscj901n`;

    try {
      // ÉTAPE 1 : On crée l'objet facture et on l'enregistre dans MySQL
      // .create() prépare l'objet, .save() l'envoie réellement dans la base
      const newInvoice = this.invoiceRepository.create(data);
      await this.invoiceRepository.save(newInvoice);

      // ÉTAPE 2 : On demande le PDF à l'API externe
      const response = await firstValueFrom(
        this.httpService.get(url, {
          params: {
            amount: data.amount,
            description: data.description
          },
          responseType: 'arraybuffer'
        })
      );
      console.log("Taille du fichier reçu :", response.data.byteLength); // Si > 0, on reçoit bien quelque chose
      return response.data; 
    } catch (error) {
      throw new Error("Erreur : " + error.message);
    }
  }
}