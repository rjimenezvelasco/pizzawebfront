import { TestBed } from '@angular/core/testing';

import { ContactoServicio } from './contacto-servicio';

describe('ContactoServicio', () => {
  let service: ContactoServicio;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ContactoServicio);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
