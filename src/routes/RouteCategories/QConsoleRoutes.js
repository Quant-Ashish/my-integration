import {
  AddEditTransformer,
  AddEditValidator,
  IntegrationPage,
  TransformerPage,
  ValidatorPage,
} from '../Components/QConsoleComponents';
import { ROUTES } from '../routes';

export const QConsoleRoutes = [
  {
    path: ROUTES.qConsole.integration,
    element: <IntegrationPage />,
  },
  {
    path: ROUTES.qConsole.transformer,
    element: <TransformerPage />,
  },
  {
    path: ROUTES.qConsole.addTransformer,
    element: <AddEditTransformer />,
  },
  {
    path: ROUTES.qConsole.editTransformer,
    element: <AddEditTransformer />,
  },
  {
    path: ROUTES.qConsole.validator,
    element: <ValidatorPage />,
  },
  {
    path: ROUTES.qConsole.addValidator,
    element: <AddEditValidator />,
  },
  {
    path: ROUTES.qConsole.editValidator,
    element: <AddEditValidator />,
  },
];
