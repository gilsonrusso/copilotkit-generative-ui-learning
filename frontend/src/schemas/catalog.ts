import { z } from "zod";

export const typographyVariantSchema = z.enum([
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "subtitle1",
  "subtitle2",
  "body1",
  "body2",
  "caption",
  "overline",
  "button",
]);

export const typographyPropsSchema = z.object({
  variant: typographyVariantSchema.optional(),
  color: z.string().optional(),
  align: z.enum(["inherit", "left", "center", "right", "justify"]).optional(),
});

export const TitleSchema = z.object({
  text: z.string(),
  variant: typographyPropsSchema.shape.variant,
});

export const TextSchema = z.object({
  text: z.union([z.string(), z.object({ path: z.string() })]),
  variant: typographyPropsSchema.shape.variant,
  color: typographyPropsSchema.shape.color,
});

export const IconSchema = z.object({
  name: z
    .string()
    .describe("Material icon name (PascalCase, e.g. 'TrendingUp')"),
  size: z.number().optional().describe("Size in pixels"),
  color: z
    .enum([
      "inherit",
      "action",
      "disabled",
      "primary",
      "secondary",
      "error",
      "info",
      "success",
      "warning",
    ])
    .optional()
    .describe("MUI Icon color prop"),
});

export const ImageSchema = z.object({
  src: z.union([z.string(), z.object({ path: z.string() })]),
  alt: z.union([z.string(), z.object({ path: z.string() })]).optional(),
  width: z.union([z.number(), z.string()]).optional(),
  height: z.union([z.number(), z.string()]).optional(),
});

export const DividerSchema = z.object({
  orientation: z
    .enum(["horizontal", "vertical"])
    .optional()
    .describe("MUI Divider orientation"),
  variant: z
    .enum(["fullWidth", "inset", "middle"])
    .optional()
    .describe("MUI Divider alignment variant"),
});

export const CardSchema = z.object({
  child: z.string().optional().describe("The ID of the child component"),
  variant: z
    .enum(["elevation", "outlined"])
    .optional()
    .describe("MUI Card layout variant"),
  elevation: z
    .number()
    .min(0)
    .max(24)
    .optional()
    .describe("MUI Card shadow elevation depth (0-24)"),
});

export const ListSchema = z.object({
  children: z.union([
    z.array(z.string()),
    z.object({ componentId: z.string(), path: z.string() }),
  ]),
  direction: z.enum(["horizontal", "vertical"]).optional(),
  gap: z
    .number()
    .optional()
    .describe("Spacing between items (MUI theme spacing scale)"),
});

export const TabsSchema = z.object({
  tabs: z.array(z.object({ label: z.string(), child: z.string() })),
  variant: z
    .enum(["standard", "scrollable", "fullWidth"])
    .optional()
    .describe("MUI Tabs layout variant"),
  color: z
    .enum(["primary", "secondary"])
    .optional()
    .describe("MUI Tabs color theme"),
});

export const RowSchema = z.object({
  gap: z.number().optional().describe("Spacing in theme units"),
  align: z
    .string()
    .optional()
    .describe("Align-items value (e.g. center, flex-start)"),
  justify: z
    .string()
    .optional()
    .describe("Justify-content value (e.g. space-between, center)"),
  children: z.union([
    z.array(z.string()),
    z.object({ componentId: z.string(), path: z.string() }),
  ]),
});

export const ColumnSchema = z.object({
  gap: z.number().optional().describe("Spacing in theme units"),
  align: z
    .string()
    .optional()
    .describe("Align-items value (e.g. center, flex-start)"),
  children: z.union([
    z.array(z.string()),
    z.object({ componentId: z.string(), path: z.string() }),
  ]),
});

export const DashboardCardSchema = z.object({
  title: z.string(),
  subtitle: z.string().optional(),
  child: z.string().optional(),
});

export const MetricSchema = z.object({
  label: z.string(),
  value: z.string(),
  trend: z.enum(["up", "down", "neutral"]).optional(),
  trendValue: z.string().optional(),
});

export const PieChartCatalogSchema = z.object({
  data: z.array(
    z.object({
      label: z.string(),
      value: z.number(),
      color: z.string().optional(),
    }),
  ),
  innerRadius: z
    .number()
    .optional()
    .describe(
      "Donut chart inner hole radius (defaults to 0 for a full pie chart)",
    ),
});

export const BarChartSchema = z.object({
  data: z.array(z.object({ label: z.string(), value: z.number() })),
  color: z.string().optional().describe("Bar chart default theme color"),
});

export const BadgeSchema = z.object({
  text: z.string(),
  variant: z
    .enum(["filled", "outlined"])
    .optional()
    .describe("MUI Chip styling variant"),
  color: z
    .enum([
      "default",
      "primary",
      "secondary",
      "error",
      "info",
      "success",
      "warning",
    ])
    .optional()
    .describe("MUI Chip color theme"),
});

export const DataTableSchema = z.object({
  columns: z.array(z.object({ key: z.string(), label: z.string() })),
  rows: z.array(z.record(z.string(), z.any())),
});

export const ButtonSchema = z.object({
  label: z.string().optional(),
  child: z
    .string()
    .describe(
      "The ID of the child component (e.g. a Text component for the label).",
    )
    .optional(),
  variant: z
    .enum(["text", "outlined", "contained"])
    .optional()
    .describe("MUI Button layout variant"),
  color: z
    .enum([
      "inherit",
      "primary",
      "secondary",
      "success",
      "error",
      "info",
      "warning",
    ])
    .optional()
    .describe("MUI Button color theme"),
  size: z
    .enum(["small", "medium", "large"])
    .optional()
    .describe("MUI Button size"),
  action: z
    .union([
      z.object({
        event: z.object({
          name: z.string(),
          context: z.record(z.string(), z.any()).optional(),
        }),
      }),
      z.null(),
    ])
    .optional(),
});
