const ROUTES = {
  register: 'account/register',
  login: 'account/login',
  account: 'account/account',
  logout: 'account/logout',
} as const;

export type RouteName = keyof typeof ROUTES;

export function buildRoute(name: RouteName): string {
  return `/index.php?route=${ROUTES[name]}`;
}
