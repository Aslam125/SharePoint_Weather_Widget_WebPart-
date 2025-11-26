import { Version } from '@microsoft/sp-core-library';
import {IPropertyPaneConfiguration} from '@microsoft/sp-property-pane';
import { BaseClientSideWebPart } from '@microsoft/sp-webpart-base';

import * as React from 'react';
import * as ReactDom from 'react-dom';
import WeatherWidget from './components/WeatherWidget';
import { IWeatherWidgetProps } from './components/IWeatherWidgetProps';

export interface IWeatherWidgetWebPartProps {}

export default class WeatherWidgetWebPart extends BaseClientSideWebPart<IWeatherWidgetWebPartProps> {

  private _isDarkTheme: boolean = false;
  private _environmentMessage: string = "";

  public render(): void {
    const element: React.ReactElement<IWeatherWidgetProps> = React.createElement(
      WeatherWidget,
      {
        description: "",
        isDarkTheme: this._isDarkTheme,
        environmentMessage: this._environmentMessage,
        hasTeamsContext: !!this.context.sdks.microsoftTeams,
        userDisplayName: this.context.pageContext.user.displayName
      }
    );

    ReactDom.render(element, this.domElement);
  }

  protected onThemeChanged(currentTheme: any): void {
    if (!currentTheme) return;

    this._isDarkTheme = !!currentTheme.isInverted;
  }

  protected get dataVersion(): Version {
    return Version.parse('1.0');
  }

  protected getPropertyPaneConfiguration(): IPropertyPaneConfiguration {
    return {
      pages: []
    };
  }
}
