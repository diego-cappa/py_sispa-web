import { TestBed } from '@angular/core/testing';

import { TradMatPaginatorService } from './trad-mat-paginator.service';

describe('TradMatPaginatorService', () => {
  let service: TradMatPaginatorService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(TradMatPaginatorService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
