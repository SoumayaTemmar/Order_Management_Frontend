import { TestBed } from '@angular/core/testing';

import { CmdItemService } from './cmd-item.service';

describe('CmdItemService', () => {
  let service: CmdItemService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CmdItemService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
