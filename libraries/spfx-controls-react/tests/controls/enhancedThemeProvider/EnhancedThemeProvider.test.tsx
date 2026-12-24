///<reference types="jest" />

import * as React from 'react';
import { mount } from 'enzyme';
import { PrimaryButton } from '@fluentui/react/lib/Button';
import { Label } from '@fluentui/react/lib/Label';
import { createTheme, ITheme } from '@fluentui/react/lib/Styling';
import { ThemeProvider, useTheme } from '@fluentui/react/lib/Theme';
import { EnhancedThemeProvider } from '../../../src/controls/enhancedThemeProvider';
import { Placeholder } from '../../../src/controls/placeholder';

jest.mock('@microsoft/sp-webpart-base', () => ({ WebPartContext: class { } }));

const themePrimary = '#ff0000';
const theme = createTheme({ palette: { themePrimary } });

describe('theme sharing with Fluent UI v8', () => {
  test('EnhancedThemeProvider supplies its theme to the Fluent UI v8 useTheme hook', () => {
    let received: ITheme;
    const Consumer = (): JSX.Element => {
      received = useTheme();
      return null;
    };

    mount(<EnhancedThemeProvider context={undefined} theme={theme}><Consumer /></EnhancedThemeProvider>);

    expect(received.palette.themePrimary).toBe(themePrimary);
  });

  test('EnhancedThemeProvider supplies its theme to styled Fluent UI v8 controls', () => {
    let received: ITheme;

    mount(
      <EnhancedThemeProvider context={undefined} theme={theme}>
        <Label styles={props => { received = props.theme; return {}; }}>Label</Label>
      </EnhancedThemeProvider>
    );

    expect(received.palette.themePrimary).toBe(themePrimary);
  });

  test('library controls use the theme of a Fluent UI v8 ThemeProvider', () => {
    const wrapper = mount(
      <ThemeProvider theme={theme}>
        <Placeholder iconName="Edit" iconText="Configure" description="Configure" buttonLabel="Configure" />
      </ThemeProvider>
    );

    expect(wrapper.find(PrimaryButton).prop('theme').palette.themePrimary).toBe(themePrimary);
  });
});