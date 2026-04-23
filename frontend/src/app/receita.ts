import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ReceitaService {
  private apiUrl = 'http://localhost:8000/gerar-receita';

  constructor(private http: HttpClient) {}

  enviarIngredientes(ingredientes: string[]) {
    return this.http.post(this.apiUrl, { ingredientes });
  }
}