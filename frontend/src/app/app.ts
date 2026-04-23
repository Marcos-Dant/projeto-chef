import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReceitaService } from './receita';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  ingredienteAtual: string = '';
  listaIngredientes: string[] = [];
  receita: any = null;
  carregando: boolean = false;

  
  constructor(private service: ReceitaService, private cdr: ChangeDetectorRef) {}

  adicionar() {
    if (this.ingredienteAtual.trim()) {
      this.listaIngredientes.push(this.ingredienteAtual.trim());
      this.ingredienteAtual = '';
    }
  }

  gerar() {
    this.carregando = true;
    this.receita = null;

    this.service.enviarIngredientes(this.listaIngredientes).subscribe({
      next: (res: any) => {
        console.log("Chegou do Python:", res); 
        this.receita = res;
        this.carregando = false;
        
        
        this.cdr.detectChanges(); 
      },
      error: (err) => {
        alert("Erro na requisição.");
        this.carregando = false;
        this.cdr.detectChanges();
      }
    });
  }

  limparTudo() {
    this.listaIngredientes = []; 
    this.ingredienteAtual = '';  
    this.receita = null;         
    this.carregando = false;     
    
    
    this.cdr.detectChanges(); 
  }
}