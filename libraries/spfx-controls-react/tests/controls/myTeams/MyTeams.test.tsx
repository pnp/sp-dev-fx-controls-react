///<reference types="jest" />
import * as fs from 'fs';
import * as path from 'path';
import * as React from 'react';
import { createRoot, Root } from 'react-dom/client';
import { createTheme, setIconOptions } from '@fluentui/react/lib/Styling';
import { SPComponentLoader } from '@microsoft/sp-loader';
import strings from 'ControlStrings';
import { transpile } from 'typescript';
import { act } from '../../utils/act';

jest.mock('@microsoft/sp-loader', () => ({ SPComponentLoader: { loadComponentById: jest.fn() } }));
jest.mock('@microsoft/sp-page-context', () => ({ PageContext: { serviceKey: 'PageContext' } }));

// MyTeamsStyles reads the page theme when the module loads.
(window as any).__themeState__ = { theme: {} };
import { MyTeams } from '../../../src/controls/MyTeams/MyTeams';

interface IGraphCall {
  url: string;
  filter?: string;
  body?: { ids: string[] };
}

type GraphHandler = (call: IGraphCall) => unknown;

setIconOptions({ disableWarnings: true });

const TEAM_ID = 'team-1';
const themeVariant: any = createTheme();

const createMembers = (count: number): any[] =>
  Array.from({ length: count }, (_, index) => ({
    userId: `id-${index + 1}`,
    displayName: `Member ${index + 1}`,
    email: `member${index + 1}@contoso.com`,
    roles: [] as string[]
  }));

const LivePersonaCard: React.FunctionComponent<React.PropsWithChildren<{ upn: string }>> = ({ upn, children }) => (
  <div data-card-upn={upn}>{children}</div>
);

describe('<MyTeams /> members', () => {
  const loadComponent = SPComponentLoader.loadComponentById as jest.Mock;
  let calls: IGraphCall[];
  let members: any[];
  let handlers: { [url: string]: GraphHandler };
  let reactRoot: Root;

  const callsTo = (url: string): IGraphCall[] => calls.filter(call => call.url === url);

  const createGraphClient = (): unknown => ({
    api: (url: string) => {
      const call: IGraphCall = { url };
      const send = async (): Promise<unknown> => {
        calls.push(call);
        return handlers[url](call);
      };
      const request = {
        filter: (filter: string) => {
          call.filter = filter;
          return request;
        },
        select: () => request,
        get: send,
        post: (body: IGraphCall['body']) => {
          call.body = body;
          return send();
        }
      };
      return request;
    }
  });

  const render = async (props: { enablePersonCardInteraction?: boolean } = {}): Promise<HTMLElement> => {
    const services: { [key: string]: unknown } = {
      PageContext: {},
      MSGraphClientFactory: { getClient: async () => createGraphClient() }
    };
    const context: any = { serviceScope: { consume: (key: string) => services[key] } };
    const container = document.createElement('div');
    reactRoot = createRoot(container);
    await act(async () => {
      reactRoot.render(<MyTeams title="My Teams" webPartContext={context} themeVariant={themeVariant} {...props} />);
    });
    await act(async () => {
      await new Promise(resolve => setTimeout(resolve, 0));
    });
    return container;
  };

  const avatarNames = (root: HTMLElement): string[] =>
    Array.from(root.querySelectorAll('[role="listitem"] [role="img"][aria-label^="Member"]')).map(avatar =>
      avatar.getAttribute('aria-label')
    );

  const cardUpns = (root: HTMLElement): string[] =>
    Array.from(root.querySelectorAll('[data-card-upn]')).map(card => card.getAttribute('data-card-upn'));

  beforeEach(() => {
    calls = [];
    members = createMembers(2);
    loadComponent.mockReset().mockResolvedValue({ LivePersonaCard });
    handlers = {
      '/me/joinedTeams': () => ({ value: [{ id: TEAM_ID, displayName: 'Team 1' }] }),
      [`/teams/${TEAM_ID}/members`]: ({ filter }) => ({ value: filter ? [] : members }),
      [`/teams/${TEAM_ID}/channels`]: () => ({ value: [] }),
      '/communications/getPresencesByUserId': ({ body }) => ({
        value: body.ids.map(id => ({ id, availability: 'Available' }))
      }),
      '/users': () => ({
        value: members.map(member => ({ id: member.userId, userPrincipalName: member.email }))
      })
    };
  });

  afterEach(async () => {
    await act(() => reactRoot.unmount());
  });

  test('shows six members and counts the others', async () => {
    members = createMembers(9);

    const root = await render();

    expect(avatarNames(root).map(name => name.split(',')[0])).toEqual([
      'Member 1', 'Member 2', 'Member 3', 'Member 4', 'Member 5', 'Member 6'
    ]);
    expect(root.textContent).toContain('+3');
  });

  test('shows no count when every member fits', async () => {
    members = createMembers(6);

    const root = await render();

    expect(avatarNames(root)).toHaveLength(6);
    expect(root.textContent).not.toContain('+');
  });

  test('requests presence once per team and only for the members it shows', async () => {
    members = createMembers(9);
    handlers['/communications/getPresencesByUserId'] = () => ({
      value: [{ id: 'id-2', availability: 'DoNotDisturb' }, { id: 'id-1', availability: 'BusyIdle' }]
    });

    const root = await render();

    expect(callsTo('/communications/getPresencesByUserId').map(call => call.body)).toEqual([
      { ids: ['id-1', 'id-2', 'id-3', 'id-4', 'id-5', 'id-6'] }
    ]);
    expect(avatarNames(root).slice(0, 3)).toEqual(['Member 1, MyTeamsPresenceBusy', 'Member 2, MyTeamsPresenceDoNotDisturb', 'Member 3']);
    expect(root.querySelectorAll('.ms-Persona-presence')).toHaveLength(2);
  });

  test.each([
    ['Available', 'MyTeamsPresenceAvailable'],
    ['AvailableIdle', 'MyTeamsPresenceAvailable'],
    ['Away', 'MyTeamsPresenceAway'],
    ['BeRightBack', 'MyTeamsPresenceBeRightBack'],
    ['Busy', 'MyTeamsPresenceBusy'],
    ['BusyIdle', 'MyTeamsPresenceBusy'],
    ['DoNotDisturb', 'MyTeamsPresenceDoNotDisturb'],
    ['Offline', 'MyTeamsPresenceOffline']
  ])('describes the %s presence in the page language', async (availability, key) => {
    members = createMembers(1);
    handlers['/communications/getPresencesByUserId'] = () => ({ value: [{ id: 'id-1', availability }] });
    const localizedStrings = strings as unknown as { [key: string]: string };
    // Set after the control is imported, so this also fails if the control reads the strings too early.
    localizedStrings[key] = 'localized text';

    try {
      const avatar = (await render()).querySelector('[role="img"][aria-label^="Member"]');

      expect(avatar.getAttribute('aria-label')).toBe('Member 1, localized text');
      expect(avatar.getAttribute('title')).toBe('Member 1, localized text');
    } finally {
      delete localizedStrings[key];
    }
  });

  test('shows members without presence when the presence request fails', async () => {
    handlers['/communications/getPresencesByUserId'] = () => {
      throw new Error('Forbidden');
    };

    const root = await render();

    expect(avatarNames(root)).toEqual(['Member 1', 'Member 2']);
    expect(root.querySelector('.ms-Persona-presence')).toBeNull();
    expect(root.querySelector('.ms-MessageBar')).toBeNull();
  });

  test('does not load person cards or look up accounts unless they are enabled', async () => {
    const root = await render();

    expect(avatarNames(root)).toHaveLength(2);
    expect(loadComponent).not.toHaveBeenCalled();
    expect(callsTo('/users')).toHaveLength(0);
  });

  test('opens person cards by user principal name, not by email', async () => {
    members[1].email = 'guest@fabrikam.com';
    handlers['/users'] = () => ({
      value: [
        { id: 'id-2', userPrincipalName: 'guest_fabrikam.com#EXT#@contoso.onmicrosoft.com' },
        { id: 'id-1', userPrincipalName: 'member1@contoso.onmicrosoft.com' }
      ]
    });

    const root = await render({ enablePersonCardInteraction: true });

    expect(callsTo('/users').map(call => call.filter)).toEqual(["id in ('id-1','id-2')"]);
    expect(cardUpns(root)).toEqual([
      'member1@contoso.onmicrosoft.com',
      'guest_fabrikam.com#EXT#@contoso.onmicrosoft.com'
    ]);
    expect(avatarNames(root)).toHaveLength(2);
  });

  test('shows a member without a card when the user principal name is unknown', async () => {
    handlers['/users'] = () => ({ value: [{ id: 'id-1', userPrincipalName: 'member1@contoso.com' }] });

    const root = await render({ enablePersonCardInteraction: true });

    expect(cardUpns(root)).toEqual(['member1@contoso.com']);
    expect(avatarNames(root)).toHaveLength(2);
  });

  test('shows members without cards when the account lookup fails', async () => {
    handlers['/users'] = () => {
      throw new Error('Forbidden');
    };

    const root = await render({ enablePersonCardInteraction: true });

    expect(cardUpns(root)).toEqual([]);
    expect(avatarNames(root)).toEqual(['Member 1, MyTeamsPresenceAvailable', 'Member 2, MyTeamsPresenceAvailable']);
    expect(root.querySelector('.ms-MessageBar')).toBeNull();
  });

  test('shows members when the SharePoint person card cannot be loaded', async () => {
    loadComponent.mockRejectedValue(new Error('Not available'));

    const root = await render({ enablePersonCardInteraction: true });

    expect(loadComponent).toHaveBeenCalled();
    expect(avatarNames(root)).toEqual(['Member 1, MyTeamsPresenceAvailable', 'Member 2, MyTeamsPresenceAvailable']);
  });
});

describe('MyTeams presence strings', () => {
  const localeFolder = path.join(__dirname, '../../../src/loc');
  const localeFiles = fs.readdirSync(localeFolder).filter(file => file !== 'mystrings.d.ts');

  test.each(localeFiles)('%s has every presence', file => {
    let localeStrings: { [key: string]: string };
    const define = (_dependencies: string[], factory: () => typeof localeStrings): void => {
      localeStrings = factory();
    };
    new Function('define', transpile(fs.readFileSync(path.join(localeFolder, file), 'utf8')))(define);

    const missing = ['Available', 'Away', 'BeRightBack', 'Busy', 'DoNotDisturb', 'Offline']
      .map(presence => `MyTeamsPresence${presence}`)
      .filter(key => !localeStrings[key]?.trim());

    expect(missing).toEqual([]);
  });
});
