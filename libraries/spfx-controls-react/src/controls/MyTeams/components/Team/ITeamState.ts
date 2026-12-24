import { IContextualMenuProps } from "@fluentui/react/lib/ContextualMenu";
import { ITeamMenber } from "../../../../common/model/ITeamMember";
import { IShowMessageProps } from "../ShowMessage";
export interface ITeamState {
  teamMembers: ITeamMenber[];
  teamsOwners:string;
  channelsMenu:IContextualMenuProps;
  message: IShowMessageProps;
  hasError: boolean;
  isLoading:boolean;
}
