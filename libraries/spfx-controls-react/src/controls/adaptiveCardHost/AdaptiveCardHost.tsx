import * as React from 'react';
import { useCallback, useEffect, useRef } from 'react';
import { ThemeProvider } from '@fluentui/react/lib/Theme';
import {
  Action,
  AdaptiveCard,
  CardElement,
  CardObjectRegistry,
  ExecuteAction,
  GlobalRegistry,
  OpenUrlAction,
  SerializationContext,
  SubmitAction,
} from 'adaptivecards';
import { Template } from 'adaptivecards-templating';
import isEqual from 'lodash/isEqual';
import omit from 'lodash/omit';
import { ITheme, CustomizerContext } from '@fluentui/react';
import { initializeAdaptiveCardHost } from './AdaptiveCardHost.HostConfig';
import {
  initProcessMarkdown,
  injectContextProperty,
} from './AdaptiveCardHost.Utilities';
import { resolveTheme } from './AdaptiveCardHost.Theme';
import { registerFluentUIActions, registerFluentUIElements } from './fluentUI';
import { IAdaptiveCardHostProps } from './IAdaptiveCardHostProps';
import { AdaptiveCardHostThemeType } from './models/AdaptiveCardHostThemeType';
import { IAdaptiveCardHostActionResult } from './models/IAdaptiveCardHostActionResult';

export const AdaptiveCardHost = (
  props: IAdaptiveCardHostProps
): JSX.Element => {
  const renderElementRef = useRef<HTMLDivElement>(null);
  const adaptiveCardInstanceRef = useRef<AdaptiveCard>(null);
  const serializationContextInstanceRef = useRef<SerializationContext>(null);
  const fluentUICustomizerContext = React.useContext(CustomizerContext);
  const themeRef = useRef<ITheme>(null);
  const themeType = props.themeType || AdaptiveCardHostThemeType.SharePoint;

  // if this control is wrapped on "ThemeProvider" take the theme from the context
  const currentTheme = resolveTheme(
    themeType,
    props.theme || fluentUICustomizerContext.customizations.settings.theme
  );
  // Callers and theme providers can create an equal theme (with a new id) on every render.
  // Compare by value, because redrawing the card discards the user's input.
  if (!isEqual(omit(themeRef.current, 'id'), omit(currentTheme, 'id'))) {
    themeRef.current = currentTheme;
  }
  const theme = themeRef.current;
  // *****

  const adaptiveCardInstanceRefDependencies = [
    props.card,
    props.onSetCustomElements,
    props.onSetCustomActions,
    props.onUpdateHostCapabilities,
  ];

  // Init Process Markdown
  useEffect(() => {
    initProcessMarkdown();
  }, []);
  // *****

  // create the instance of AdaptiveCard & SerializationContext
  useEffect(() => {
    adaptiveCardInstanceRef.current = new AdaptiveCard();
    serializationContextInstanceRef.current = new SerializationContext();
  }, [...adaptiveCardInstanceRefDependencies]);
  // *****

  // create executeAction
  const invokeAction = useCallback(
    (action: Action) => {
      if (props.onInvokeAction) {
        let actionResult: IAdaptiveCardHostActionResult;
        const type = action.getJsonTypeName();
        switch (type) {
          case OpenUrlAction.JsonTypeName:
            {
              const openUrlAction = action as OpenUrlAction;
              actionResult = {
                type: type,
                title: openUrlAction.title,
                url: openUrlAction.url,
              };
            }
            break;
          case SubmitAction.JsonTypeName:
            {
              const submitAction = action as SubmitAction;
              actionResult = {
                type: type,
                title: submitAction.title,
                data: submitAction.data,
              };
            }
            break;
          case ExecuteAction.JsonTypeName:
            {
              const executeAction = action as ExecuteAction;
              actionResult = {
                type: type,
                title: executeAction.title,
                data: executeAction.data,
                verb: executeAction.verb,
              };
            }
            break;
        }

        props.onInvokeAction(actionResult);
      }
    },
    [props.onInvokeAction]
  );
  // *****

  // set hostConfig
  useEffect(() => {
    const currentHostConfig = initializeAdaptiveCardHost(themeType, theme).hostConfig;

    adaptiveCardInstanceRef.current.hostConfig = currentHostConfig;

    if (props.onUpdateHostCapabilities) {
      props.onUpdateHostCapabilities(currentHostConfig.hostCapabilities);
    }
  }, [
    ...adaptiveCardInstanceRefDependencies,
    theme,
    themeType,
    props.hostConfig,
  ]);
  // *****

  // set invokeAction
  useEffect(() => {
    adaptiveCardInstanceRef.current.onExecuteAction = invokeAction;
  }, [...adaptiveCardInstanceRefDependencies, invokeAction]);
  // *****

  // set elements & actions registry
  useEffect(() => {
    const elementRegistry = new CardObjectRegistry<CardElement>();
    const actionRegistry = new CardObjectRegistry<Action>();

    GlobalRegistry.populateWithDefaultElements(elementRegistry);
    GlobalRegistry.populateWithDefaultActions(actionRegistry);

    registerFluentUIElements(elementRegistry);
    registerFluentUIActions(actionRegistry);

    if (props.onSetCustomElements) {
      props.onSetCustomElements(elementRegistry);
    }

    if (props.onSetCustomActions) {
      props.onSetCustomActions(actionRegistry);
    }

    const currentSerializationContext = serializationContextInstanceRef.current;
    currentSerializationContext.setElementRegistry(elementRegistry);
    currentSerializationContext.setActionRegistry(actionRegistry);
  }, [...adaptiveCardInstanceRefDependencies]);
  // *****

  // set Adaptive Card
  useEffect(() => {
    const currentRenderElement = renderElementRef.current;

    if (!currentRenderElement) {
      return;
    }

    const currentAdaptiveCard = adaptiveCardInstanceRef.current;
    try {
      const template = new Template(props.card);
      const evaluationContext = injectContextProperty(
        props.data,
        theme,
        props.context
      );
      const cardPayload = template.expand(evaluationContext);

      currentAdaptiveCard.parse(
        cardPayload,
        serializationContextInstanceRef.current
      );

      const renderedElement = currentAdaptiveCard.render();
      // If this isn't acceptable, we should compare the old template with the new template
      if (renderedElement.outerHTML !== currentRenderElement.innerHTML) {
        currentRenderElement.innerHTML = '';
        currentRenderElement.appendChild(renderedElement);
      }
    } catch (cardRenderError) {
      if (props.onError) {
        props.onError(cardRenderError as Error);
      }
    }
  }, [
    ...adaptiveCardInstanceRefDependencies,
    theme,
    themeType,
    props.data,
    props.hostConfig,
    props.onError,
  ]);
  // *****

  return (
    <ThemeProvider theme={theme}>
      <div
        ref={renderElementRef}
        className={`${props.className ? props.className : ''}`}
        style={props.style}
      />
    </ThemeProvider>
  );
};
