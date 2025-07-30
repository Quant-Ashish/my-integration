import { AddEditBranch, Branch } from '../Components/UserPrivilegeComponents';
import { ROUTES } from '../routes';

export const UserPrivilegeRoutes = [
  {
    path: ROUTES.userPrivilege.branch,
    element: <Branch />,
  },
  {
    path: ROUTES.userPrivilege.addBranch,
    element: <AddEditBranch />,
  },
  {
    path: ROUTES.userPrivilege.editBranch,
    element: <AddEditBranch />,
  },
];
