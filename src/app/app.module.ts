import { APP_INITIALIZER, EnvironmentInjector, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppInitService } from '@core';
import { G11nModule } from '@g11n';
import { ButtonComponent } from '@ui/shared';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DataModule } from './data/data.module';
import { HomePageComponent } from './ui/main/pages/home-page/home-page.component';
import { DiContainer } from '@web-fragments/core';

function containerFactory(injector: EnvironmentInjector): DiContainer {
  return new DiContainer(injector);
}

export function appInitializer(appInitService: AppInitService): () => void {
  return () => appInitService.init();
}

@NgModule({
  declarations: [AppComponent, HomePageComponent],
  imports: [BrowserModule, AppRoutingModule, DataModule, G11nModule, ButtonComponent],
  providers: [
    {
      provide: DiContainer,
      useFactory: containerFactory,
      deps: [EnvironmentInjector]
    },
    {
      provide: APP_INITIALIZER,
      useFactory: appInitializer,
      deps: [AppInitService],
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
