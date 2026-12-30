# HoverReactionsBar

This control allows you to select an emoji from emoji bar or select from picker.

Here is an example of the control in action:

![hoverReactions3Bar](../assets/hoverReactions3Bar.png)

![hoverReactionsBar2](../assets/hoverReactionsBar2.png)

![hoverReactionsBar1](../assets/hoverReactionsBar1.png)

## How to use this control in your solutions

- Check that you installed the `@pnp/spfx-controls-react` dependency. Check out the [getting started](../index.md#getting-started) page for more information about installing the dependency.
- Import the following modules to your component:

```TypeScript
import { HoverReactionsBar } from '@pnp/spfx-controls-react/lib/HoverReactionsBar';
import { IEmojiInfo } from '@pnp/spfx-controls-react/lib/controls/HoverReactionsBar/models/IFluentEmoji';
```

- Use the `HoverReactionsBar` control in your code as follows:

```TypeScript
<HoverReactionsBar
  isOpen={isOpenHoverReactionBar}
  onSelect={onSelectEmoji}
  onDismiss={(): void => {
    setIsOpenHoverReactionBar(false);
  }}
  target={divRefAddReaction.current as HTMLDivElement}
/>
```

- With the `onSelect` property you can get the selected emoji:

```typescript
const onSelectEmoji = React.useCallback((emoji: string | undefined, emojiInfo?: IEmojiInfo) => {
  console.log('emoji', emoji);
  console.log('emojiInfo object',emojiInfo);
  setIsOpenHoverReactionBar(false);
}, []);
```

## Implementation

The HoverReactionsBar control can be configured with the following properties:

| Property      | Type                                                       | Required | Description                                          |
| ------------- | ---------------------------------------------------------- | -------- | ---------------------------------------------------- |
| isOpen        | boolean                                                    | yes      | show hoverReactionsBar                               |
| onSelect      | (emoji: string \| undefined, emojiInfo?: IEmojiInfo) => void | yes      | selected Emoji                                       |
| top4Reactions | string[]                                                   | no       | name of emojis to show on the bar                    |
| target        | HTMLDivElement                                             | yes      | container of controls who fire the HoverReactionsBar |
| onDismiss     | () => void                                                 | yes      | function to call to dismiss HoverReactionsBar        |
| themeV8       | Theme                                                      | no       | Set Fluent UI Theme                                  |

![](https://telemetry.sharepointpnp.com/sp-dev-fx-controls-react/wiki/controls/HoverReactionsBar)
