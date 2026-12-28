import { mergeThemes } from '@fluentui/theme';
import { IPartialTheme, ITheme } from '@fluentui/react/lib/Styling';
import { fluentUITeamsDarkTheme, fluentUITeamsDefaultTheme, fluentUITeamsHighContrastTheme } from '../../common/fluentUIThemes';
import { fluentUIDefaultTheme } from '../../common/fluentUIThemes/FluentUIDefaultTheme';
import { AdaptiveCardHostThemeType } from './models/AdaptiveCardHostThemeType';

/**
 * Get the theme to apply. It has no side effects, so it can be called while rendering.
 * The Teams theme types have their own themes and ignore the given one.
 */
export const resolveTheme = (themeType: AdaptiveCardHostThemeType, theme?: IPartialTheme | ITheme): ITheme => {
    switch (themeType) {
        case AdaptiveCardHostThemeType.Teams:
            return fluentUITeamsDefaultTheme;
        case AdaptiveCardHostThemeType.TeamsDark:
            return fluentUITeamsDarkTheme;
        case AdaptiveCardHostThemeType.TeamsHighContrast:
            return fluentUITeamsHighContrastTheme;
        default:
            return mergeThemes(fluentUIDefaultTheme(), theme);
    }
};
