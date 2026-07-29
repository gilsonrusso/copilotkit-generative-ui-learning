import {
  TitleSchema,
  TextSchema,
  IconSchema,
  ImageSchema,
  DividerSchema,
  CardSchema,
  ListSchema,
  TabsSchema,
  RowSchema,
  ColumnSchema,
  DashboardCardSchema,
  MetricSchema,
  PieChartCatalogSchema,
  BarChartSchema,
  BadgeSchema,
  DataTableSchema,
  ButtonSchema,
} from "../schemas";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const demonstrationCatalogDefinitions: any = {
  Title: {
    description: "A heading. Use for section titles and page headers.",
    props: TitleSchema,
  },

  Text: {
    description: "A text element. Use for labels, values, captions.",
    props: TextSchema,
  },

  Icon: {
    description: "A Material Design icon by name.",
    props: IconSchema,
  },

  Image: {
    description: "An image element.",
    props: ImageSchema,
  },

  Divider: {
    description: "A horizontal or vertical divider line.",
    props: DividerSchema,
  },

  Card: {
    description: "A generic Card container with a child slot.",
    props: CardSchema,
  },

  List: {
    description:
      "A list of children. Supports horizontal or vertical direction.",
    props: ListSchema,
  },

  Tabs: {
    description: "A tabbed container. Each tab has a label and child content.",
    props: TabsSchema,
  },

  Row: {
    description: "Horizontal layout container (Flexbox row).",
    props: RowSchema,
  },

  Column: {
    description: "Vertical layout container (Flexbox column).",
    props: ColumnSchema,
  },

  DashboardCard: {
    description:
      "A card container with title and optional subtitle. Has a 'child' slot for content (chart, metrics, etc). Use 'child' with a single component ID.",
    props: DashboardCardSchema,
  },

  Metric: {
    description:
      "A key metric display with label, value, and optional trend indicator. Great for KPIs and stats.",
    props: MetricSchema,
  },

  PieChart: {
    description:
      "A pie/donut chart. Provide data as array of {label, value, color} objects.",
    props: PieChartCatalogSchema,
  },

  BarChart: {
    description:
      "A bar chart. Provide data as array of {label, value} objects.",
    props: BarChartSchema,
  },

  Badge: {
    description:
      "A small status badge/tag (renders as a MUI Chip). Use for labels, statuses, categories.",
    props: BadgeSchema,
  },

  DataTable: {
    description: "A data table with columns and rows.",
    props: DataTableSchema,
  },

  Button: {
    description:
      "An interactive button. Use 'label' for simple text or 'child' for a child component. 'action' is dispatched on click.",
    props: ButtonSchema,
  },
};

/** Type helper for renderers */
export type DemonstrationCatalogDefinitions =
  typeof demonstrationCatalogDefinitions;
