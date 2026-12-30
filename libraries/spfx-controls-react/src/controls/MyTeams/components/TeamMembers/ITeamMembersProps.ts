import { ServiceScope } from "@microsoft/sp-core-library";
import { ITeamMenber } from "../../../../common/model/ITeamMember";

export interface ITeamMembersProps {
  members: ITeamMenber[];
  serviceScope: ServiceScope;
  enablePersonCardInteraction?: boolean;
}
