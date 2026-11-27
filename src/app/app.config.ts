import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';

import {
  provideLucideIcons,
  LucidePanelLeft,
  LucideStar,
  LucideSearch,
  LucideSun,
  LucideHistory,
  LucideBell,
  LucideChartPie,
  LucideFlag,
  LucideLayers,
  LucideUsers,
  LucideFolder,
  LucidePlus,
  LucidePencil,
  LucideClipboardCheck,
  LucideFileText,
  LucideMapPin,
  LucideCreditCard,
  LucideScale,
  LucideFiles,
  LucideShield,
  LucideChevronDown,
  LucideChevronRight,
  LucideCircleX,
} from '@lucide/angular';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),

    provideLucideIcons(
      LucidePanelLeft,
      LucideStar,
      LucideSearch,
      LucideSun,
      LucideHistory,
      LucideBell,
      LucideChartPie,
      LucideFlag,
      LucideLayers,
      LucideUsers,
      LucideFolder,
      LucidePlus,
      LucidePencil,
      LucideClipboardCheck,
      LucideFileText,
      LucideMapPin,
      LucideCreditCard,
      LucideScale,
      LucideFiles,
      LucideShield,
      LucideChevronDown,
      LucideChevronRight,
      LucideCircleX,
    ),
  ],
};