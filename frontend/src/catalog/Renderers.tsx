import {
    createCatalog,
    type CatalogRenderers,
} from "@copilotkit/a2ui-renderer";
import {
    CatalogBadge,
    CatalogBarChart,
    CatalogButton,
    CatalogCard,
    CatalogColumn,
    CatalogDashboardCard,
    CatalogDataTable,
    CatalogDivider,
    CatalogIcon,
    CatalogImage,
    CatalogList,
    CatalogMetric,
    CatalogPieChart,
    CatalogRow,
    CatalogTabs,
    CatalogText,
    CatalogTitle,
} from "../components/catalog";
import {
    demonstrationCatalogDefinitions,
    type DemonstrationCatalogDefinitions,
} from "./definitions";

const demonstrationCatalogRenderers = {
  Title: CatalogTitle,
  Text: CatalogText,
  Icon: CatalogIcon,
  Image: CatalogImage,
  Divider: CatalogDivider,
  Card: CatalogCard,
  List: CatalogList,
  Tabs: CatalogTabs,
  Row: CatalogRow,
  Column: CatalogColumn,
  DashboardCard: CatalogDashboardCard,
  Metric: CatalogMetric,
  PieChart: CatalogPieChart,
  BarChart: CatalogBarChart,
  Badge: CatalogBadge,
  DataTable: CatalogDataTable,
  Button: CatalogButton,
} satisfies CatalogRenderers<DemonstrationCatalogDefinitions>;

export const demonstrationCatalog = createCatalog(
  demonstrationCatalogDefinitions,
  demonstrationCatalogRenderers,
  {
    catalogId: "copilotkit://app-dashboard-catalog",
    includeBasicCatalog: false,
  },
);
