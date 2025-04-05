import { NgModule, Optional, SkipSelf } from '@angular/core';
import { httpProviders } from './core/providers/remote/http/providers';

@NgModule({
  providers: [...httpProviders]
})
export class DataModule {
  constructor(@Optional() @SkipSelf() parentModule?: DataModule) {
    if (parentModule) {
      throw new Error('DataModule is already loaded. Import it in the AppModule only');
    }
  }
}
