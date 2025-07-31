import { ROUTES } from '../routes';
import { DataTableComponent } from '../Components/QTablesComponents';

export const QTablesRoutes = [
  {
    path: ROUTES.qTables.dataTable,
    element: <DataTableComponent />,
  },
  {
    path: ROUTES.qTables.codeTable,
    // element: <TransformerPage />,
  },
];
