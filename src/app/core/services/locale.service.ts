import { Injectable, Injector, LOCALE_ID } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LocaleService {
  constructor(private injector: Injector, private translate: TranslateService) {}

  setLocaleMatDate(lang: string): void {
    this.translate.use(lang);
    const locale = lang === 'es' ? 'es' : 'en'; // Agrega más condiciones aquí si tienes más idiomas
    this.injector.get(LOCALE_ID, locale);
  }
}

