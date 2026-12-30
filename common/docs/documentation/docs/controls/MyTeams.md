# MyTeams control

This control show all Teams the user has access (joined),and for each Team the user can see the channels has permissions and quick open the channel or if callback is specified can return the Team Id and Channel Id for use in App.

The user can quick see the members and owner of the group.
For each team the control shows up to six members with their photo and presence, followed by the number of other members. Set `enablePersonCardInteraction` to show the SharePoint person card when the user points to a member. The card uses the [LivePersona](./LivePersona.md) control.

Here is an example of the control:

![myTeams](../assets/myteams01.gif)

![myTeams](../assets/myteams02.gif)

![myTeams](../assets/myteams01.png)

## How to use this control in your solutions

- Check that you installed the `@pnp/spfx-controls-react` dependency. Check out the [getting started](../index.md#getting-started) page for more information about installing the dependency.
- Import the control into your component:

```TypeScript
import { MyTeams } from "@pnp/spfx-controls-react/lib/MyTeams";
```

- Use the `MyTeams` control in your code as follows:

```TypeScript
<MyTeams
  title="My Teams"
  webPartContext={context}
  themeVariant={themeVariant} />
```

```TypeScript
<MyTeams
  title="My Teams"
  webPartContext={context}
  themeVariant={themeVariant}
  enablePersonCardInteraction={true}
  onSelectedChannel={onSelectedChannel} />
```

- The `onSelectedChannel` callback returns the teamId and ChannelId and can be implemented as follows:

```TypeScript
const onSelectedChannel = (teamsId: string, channelId: string) => {
  console.log("TeamsId", teamsId);
  console.log("ChannelId", channelId);
};
```

## Implementation

The `MyTeams` control can be configured with the following properties:

| Property                    | Type                                      | Required | Description                                   |
| --------------------------- | ----------------------------------------- | -------- | --------------------------------------------- |
| webPartContext              | BaseComponentContext                      | yes      | The context object of the SPFx loaded webpart or customizer |
| title                       | string                                    | no       | Title of WebPart                              |
| themeVariant                | IReadonlyTheme                            | no       | themeVariant                                  |
| enablePersonCardInteraction | boolean                                   | no       | Show Person Card on hover                     |
| onSelectedChannel           | (teamsId: string, channelId: string) => void | no       | callBack with TeamId and ChannelId Selected   |

## MSGraph Permissions required

The control uses these delegated permissions:

| Permission | Required | Used for |
| --- | --- | --- |
| `Team.ReadBasic.All` | yes | The user's teams |
| `Channel.ReadBasic.All` | yes | The channels of each team |
| `TeamMember.Read.All` | yes | The members and owners of each team |
| `Presence.Read.All` | no | The presence of members. Without it, members are shown without presence |
| `User.ReadBasic.All` | no | Person cards, when `enablePersonCardInteraction` is `true`. Without it, members are shown without a card |

Request them in `config/package-solution.json` of your solution, then ask an administrator to approve them on the **API access** page of the SharePoint admin center:

```json
"webApiPermissionRequests": [
  { "resource": "Microsoft Graph", "scope": "Team.ReadBasic.All" },
  { "resource": "Microsoft Graph", "scope": "Channel.ReadBasic.All" },
  { "resource": "Microsoft Graph", "scope": "TeamMember.Read.All" },
  { "resource": "Microsoft Graph", "scope": "Presence.Read.All" },
  { "resource": "Microsoft Graph", "scope": "User.ReadBasic.All" }
]
```
