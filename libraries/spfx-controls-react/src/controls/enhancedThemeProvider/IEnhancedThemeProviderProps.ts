import { ThemeProviderProps } from '@fluentui/react/lib/Theme';
import { BaseComponentContext } from '@microsoft/sp-component-base';

export default interface IEnhancedThemeProviderProps extends ThemeProviderProps {
  /**
  * Set the context from the SPFx component.
  */
  context: BaseComponentContext;
}
