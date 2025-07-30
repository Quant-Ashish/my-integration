const createPrefixedRoutes = (prefix, routes) => Object.keys(routes).reduce((acc, key) => {
  acc[key] = `${prefix}${routes[key]}`;
  return acc;
}, {});

export const ROUTES = {
  home: '/',
  login: '/login',
  signup: '/signup',
  mfa: '/mfa',
  otp: '/otp',
  qConsole: createPrefixedRoutes('/q-console', {
    integration: '/integration',
    transformer: '/transformer',
    addTransformer: '/transformer/add',
    editTransformer: '/transformer/edit',
    validator: '/validator',
    addValidator: '/validator/add',
    editValidator: '/validator/edit',
  }),
  qTables: createPrefixedRoutes('/q-tables', {
    dataTable: '/data-table',
    codeTable: '/code-table',
  }),
  userPrivilege: createPrefixedRoutes('/user-privilege', {
    branch: '/branch',
    addBranch: '/branch/add',
    editBranch: '/branch/edit',
    userManagement: '/user-management',
    roleManagement: '/role-management',
    permission: '/permission',
    commonApiAllowlist: '/common-api-allowlist',
    subsystemMenuManagement: '/subsystem-menu-management',
  }),
};
