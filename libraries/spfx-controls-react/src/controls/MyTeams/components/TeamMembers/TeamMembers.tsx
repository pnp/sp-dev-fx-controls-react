import * as React from "react";
import { Presence, User } from "@microsoft/microsoft-graph-types";
import { Log } from "@microsoft/sp-core-library";
import { Persona, PersonaPresence, PersonaSize } from "@fluentui/react/lib/Persona";
import { Stack } from "@fluentui/react/lib/Stack";
import { Text } from "@fluentui/react/lib/Text";
import strings from "ControlStrings";

import { ITeamMenber } from "../../../../common/model/ITeamMember";
import { useTeams } from "../../../../hooks";
import { LivePersona } from "../../../LivePersona";
import { ITeamMembersProps } from "./ITeamMembersProps";

const MAX_MEMBERS = 6;
const PHOTO_URL = "/_layouts/15/userphoto.aspx?size=M&accountname=";
const LOG_SOURCE = "[MyTeams]";

const getPresence = (availability: string): { presence: PersonaPresence; title?: string } => {
  switch (availability) {
    case "Available":
    case "AvailableIdle":
      return { presence: PersonaPresence.online, title: strings.MyTeamsPresenceAvailable };
    case "Away":
      return { presence: PersonaPresence.away, title: strings.MyTeamsPresenceAway };
    case "BeRightBack":
      return { presence: PersonaPresence.away, title: strings.MyTeamsPresenceBeRightBack };
    case "Busy":
    case "BusyIdle":
      return { presence: PersonaPresence.busy, title: strings.MyTeamsPresenceBusy };
    case "DoNotDisturb":
      return { presence: PersonaPresence.dnd, title: strings.MyTeamsPresenceDoNotDisturb };
    case "Offline":
      return { presence: PersonaPresence.offline, title: strings.MyTeamsPresenceOffline };
    default:
      return { presence: PersonaPresence.none };
  }
};

interface IMemberAvatarProps {
  member: ITeamMenber;
  availability?: string;
}

const MemberAvatar: React.FunctionComponent<IMemberAvatarProps> = ({ member, availability }) => {
  const { displayName, email } = member;
  const { presence, title } = getPresence(availability);
  const label = title ? `${displayName}, ${title}` : displayName;

  return (
    <div role="img" aria-label={label} title={label}>
      <Persona
        text={displayName}
        imageUrl={email ? `${PHOTO_URL}${encodeURIComponent(email)}` : undefined}
        showInitialsUntilImageLoads
        size={PersonaSize.size32}
        presence={presence}
        hidePersonaDetails
      />
    </div>
  );
};

export const TeamMembers: React.FunctionComponent<ITeamMembersProps> = ({
  members,
  serviceScope,
  enablePersonCardInteraction,
}) => {
  const { getUsersPresence, getUserPrincipalNames } = useTeams(serviceScope);
  const [presences, setPresences] = React.useState<Presence[]>([]);
  const [accounts, setAccounts] = React.useState<Pick<User, "id" | "userPrincipalName">[]>([]);

  const shownMembers = React.useMemo(() => members.slice(0, MAX_MEMBERS), [members]);
  const hiddenCount = members.length - shownMembers.length;

  React.useEffect(() => {
    const userIds = shownMembers.map((member) => member.userId).filter(Boolean);
    if (!userIds.length) return;

    let isCurrent = true;
    getUsersPresence(userIds)
      .then((result) => isCurrent && setPresences(result))
      .catch((error) => Log.warn(LOG_SOURCE, `Presence isn't available: ${error?.message}`, serviceScope));

    return () => {
      isCurrent = false;
    };
  }, [shownMembers, getUsersPresence]);

  React.useEffect(() => {
    const userIds = shownMembers.map((member) => member.userId).filter(Boolean);
    if (!enablePersonCardInteraction || !userIds.length) return;

    let isCurrent = true;
    // The email of a member can differ from the user principal name that the person card needs.
    getUserPrincipalNames(userIds)
      .then((result) => isCurrent && setAccounts(result))
      .catch((error) => Log.warn(LOG_SOURCE, `Person cards aren't available: ${error?.message}`, serviceScope));

    return () => {
      isCurrent = false;
    };
  }, [shownMembers, enablePersonCardInteraction, getUserPrincipalNames]);

  return (
    <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 4 }} role="list">
      {shownMembers.map((member) => {
        const availability = presences.find(({ id }) => id === member.userId)?.availability;
        const upn = enablePersonCardInteraction
          ? accounts.find(({ id }) => id === member.userId)?.userPrincipalName
          : undefined;
        const avatar = <MemberAvatar member={member} availability={availability} />;

        return (
          <div role="listitem" key={member.id ?? member.userId}>
            {upn ? (
              <LivePersona upn={upn} template={avatar} serviceScope={serviceScope} alwaysShowTemplate />
            ) : (
              avatar
            )}
          </div>
        );
      })}
      {hiddenCount > 0 && (
        <div role="listitem">
          <Text variant="small">+{hiddenCount}</Text>
        </div>
      )}
    </Stack>
  );
};
