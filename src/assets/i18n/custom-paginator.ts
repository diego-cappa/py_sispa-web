import { Injectable } from '@angular/core';
import { MatPaginatorIntl } from '@angular/material/paginator';
import { BehaviorSubject } from 'rxjs';

@Injectable()
export class CustomPaginatorIntl extends MatPaginatorIntl {

    constructor() {
        super();
        this.itemsPerPageLabel = 'Items per page';
        this.nextPageLabel = 'Siguiente';
        this.previousPageLabel = 'Anterior';
        this.firstPageLabel = 'Primera página';
        this.lastPageLabel = 'Última página';
    }

    translate(lang: string): void {
        if (lang === 'es') {
            console.log('idioma: ', lang),
            console.log('pre-traduccion: ', this.itemsPerPageLabel),
           
            this.itemsPerPageLabel = 'Elementos por pagina';
            this.nextPageLabel = 'Siguiente';
            this.previousPageLabel = 'Anterior';
            this.firstPageLabel = 'Primera página';
            this.lastPageLabel = 'Última página';
            console.log('post-traduccion: ', this.itemsPerPageLabel)
        } else {
            this.itemsPerPageLabel = 'Items per page';
            this.nextPageLabel = 'Next';
            this.previousPageLabel = 'Previous';
            this.firstPageLabel = 'First page';
            this.lastPageLabel = 'Last page';
        }
        this.updateLabels(); // Forzar la actualización de las etiquetas
    }

    // Método para forzar la actualización de las etiquetas
    updateLabels(): void {
        this.changes.next(); // Notificar a los suscriptores que las etiquetas han cambiado.
    }
}