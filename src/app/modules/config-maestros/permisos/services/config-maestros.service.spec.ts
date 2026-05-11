import { TestBed } from '@angular/core/testing';

import { ConfigMaestrosService } from './config-maestros.service';

describe('ConfigMaestrosService', () => {
  let service: ConfigMaestrosService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ConfigMaestrosService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
