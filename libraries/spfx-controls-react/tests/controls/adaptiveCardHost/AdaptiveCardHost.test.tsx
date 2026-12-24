///<reference types="jest" />

import * as React from 'react';
import { mount, ReactWrapper } from 'enzyme';
import { act } from '../../utils/act';
import { createTheme, ITheme } from '@fluentui/react/lib/Styling';
import { AdaptiveCardHost } from '../../../src/controls/adaptiveCardHost';
import { EnhancedThemeProvider } from '../../../src/controls/enhancedThemeProvider';

jest.mock('@microsoft/sp-webpart-base', () => ({ WebPartContext: class { } }));
jest.mock('swiper', () => ({}));

const card = {
  type: 'AdaptiveCard',
  version: '1.5',
  body: [{ type: 'TextBlock', text: 'Hello' }]
};

const throwError = (error: Error): void => { throw error; };

const themeWithText = (neutralPrimary: string): ITheme => createTheme({ palette: { neutralPrimary } });

const Host = ({ theme }: { theme: ITheme }): JSX.Element => (
  <EnhancedThemeProvider context={undefined} theme={theme}>
    <AdaptiveCardHost card={card} onInvokeAction={undefined} onError={throwError} />
  </EnhancedThemeProvider>
);

const textBlock = (wrapper: ReactWrapper): HTMLElement =>
  wrapper.getDOMNode().querySelector<HTMLElement>('.ac-textBlock, [class*="-textBlock"]');

describe('<AdaptiveCardHost /> inside EnhancedThemeProvider', () => {
  let wrapper: ReactWrapper;

  beforeEach(() => {
    (window as unknown as { __themeState__: object }).__themeState__ = {};
  });

  afterEach(() => {
    wrapper.unmount();
    delete (window as unknown as { __themeState__?: object }).__themeState__;
  });

  test('renders the card with the wrapping theme', () => {
    wrapper = mount(<Host theme={themeWithText('#ff0000')} />);

    expect(textBlock(wrapper).style.color).toBe('rgb(255, 0, 0)');
  });

  test('renders the card again when the wrapping theme changes', async () => {
    wrapper = mount(<Host theme={themeWithText('#ff0000')} />);

    await act(async () => { wrapper.setProps({ theme: themeWithText('#00ff00') }); });

    expect(textBlock(wrapper).style.color).toBe('rgb(0, 255, 0)');
  });

  test('keeps the rendered card and its styles when the wrapping theme is recreated with the same values', async () => {
    wrapper = mount(<Host theme={themeWithText('#ff0000')} />);
    const rendered = textBlock(wrapper);
    const styleCount = document.querySelectorAll('style').length;

    await act(async () => { wrapper.setProps({ theme: themeWithText('#ff0000') }); });

    expect(textBlock(wrapper)).toBe(rendered);
    expect(document.querySelectorAll('style').length).toBe(styleCount);
  });
});