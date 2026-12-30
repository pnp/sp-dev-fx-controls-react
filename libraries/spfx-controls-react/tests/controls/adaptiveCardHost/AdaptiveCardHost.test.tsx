///<reference types="jest" />

import * as React from 'react';
import { mount, ReactWrapper } from 'enzyme';
import { act } from '../../utils/act';
import { createTheme, ITheme } from '@fluentui/react/lib/Styling';
import { fluentUITeamsDarkTheme } from '../../../src/common/fluentUIThemes';
import { AdaptiveCardHost, AdaptiveCardHostThemeType } from '../../../src/controls/adaptiveCardHost';
import { EnhancedThemeProvider } from '../../../src/controls/enhancedThemeProvider';

jest.mock('@microsoft/sp-webpart-base', () => ({ WebPartContext: class { } }));
jest.mock('swiper', () => ({}));

const card = {
  type: 'AdaptiveCard',
  version: '1.5',
  body: [{ type: 'TextBlock', text: 'Hello' }]
};

const red = 'rgb(255, 0, 0)';
const green = 'rgb(0, 255, 0)';

const throwError = (error: Error): void => { throw error; };

const themeWithText = (neutralPrimary: string): ITheme => createTheme({ palette: { neutralPrimary } });

interface IHostProps {
  theme: ITheme;
  themeType?: AdaptiveCardHostThemeType;
}

const ThemePropHost = ({ theme, themeType }: IHostProps): JSX.Element => (
  <AdaptiveCardHost
    className="cardHost"
    card={card}
    theme={theme}
    themeType={themeType}
    onInvokeAction={undefined}
    onError={throwError}
  />
);

const ContextHost = ({ theme }: IHostProps): JSX.Element => (
  <EnhancedThemeProvider context={undefined} theme={theme}>
    <ThemePropHost theme={undefined} />
  </EnhancedThemeProvider>
);

describe('<AdaptiveCardHost /> theme', () => {
  let container: HTMLElement;
  let wrapper: ReactWrapper;

  const render = (element: JSX.Element): void => { wrapper = mount(element, { attachTo: container }); };
  const update = (props: Partial<IHostProps>): Promise<void> => act(async () => { wrapper.setProps(props); });
  const textBlock = (): HTMLElement => container.querySelector('[class*="-textBlock"], .ac-textBlock');
  const textColors = (): { wrapper: string; card: string } => ({
    wrapper: getComputedStyle(container.querySelector('.cardHost').parentElement).color,
    card: textBlock().style.color
  });

  beforeEach(() => {
    (window as unknown as { __themeState__: object }).__themeState__ = {};
    container = document.body.appendChild(document.createElement('div'));
  });

  afterEach(() => {
    wrapper.unmount();
    container.remove();
    delete (window as unknown as { __themeState__?: object }).__themeState__;
  });

  describe.each([
    ['the surrounding provider', ContextHost],
    ['the theme property', ThemePropHost]
  ])('from %s', (_source, Host) => {
    test('is applied to the wrapper and the card on first render', () => {
      render(<Host theme={themeWithText('#ff0000')} />);

      expect(textColors()).toEqual({ wrapper: red, card: red });
    });

    test('is applied to the wrapper and the card after a change', async () => {
      render(<Host theme={themeWithText('#ff0000')} />);

      await update({ theme: themeWithText('#00ff00') });

      expect(textColors()).toEqual({ wrapper: green, card: green });
    });

    test('does not redraw the card or add styles when recreated with the same values', async () => {
      render(<Host theme={themeWithText('#ff0000')} />);
      const rendered = textBlock();
      const styleCount = document.querySelectorAll('style').length;

      await update({ theme: themeWithText('#ff0000') });

      expect(textBlock()).toBe(rendered);
      expect(document.querySelectorAll('style').length).toBe(styleCount);
    });
  });

  test('is applied to the wrapper and the card after the theme type changes', async () => {
    render(<ThemePropHost theme={themeWithText('#ff0000')} />);
    const probe = document.createElement('div');
    probe.style.color = fluentUITeamsDarkTheme.semanticColors.bodyText;

    await update({ themeType: AdaptiveCardHostThemeType.TeamsDark });

    expect(textColors()).toEqual({ wrapper: probe.style.color, card: probe.style.color });
  });
});
