import { Controller, Post, Body, Res, HttpStatus } from '@nestjs/common';
import type { Response } from 'express'; // Importation depuis le package express
import { InvoiceService } from './invoice.service';
import { CreateInvoiceDto } from './dto/create-invoice.dto';

@Controller('invoice')
export class InvoiceController {
  constructor(private readonly invoiceService: InvoiceService) {}

  @Post('create')
  async createInvoice(
    @Body() dto: CreateInvoiceDto, 
    @Res() res: Response // Le type Response d'express est maintenant reconnu
  ) {
    try {
      // 1. On récupère les données binaires (le Buffer)
      const pdfBuffer = await this.invoiceService.generateInvoice(dto);

      // 2. On configure les "Headers" pour le PDF
      res.set({
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename=facture.pdf',
        'Content-Length': pdfBuffer.length,
      });

      // 3. On envoie le fichier directement
      return res.send(pdfBuffer);
    } catch (error) {
      return res.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
        message: "Erreur lors de la génération de la facture",
        error: error.message,
      });
    }
  }
}