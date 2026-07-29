import { Chip } from "@mui/material";
import { z } from "zod";
import type { BadgeSchema } from "../../schemas";

export type CatalogBadgeProps = z.infer<typeof BadgeSchema>;

export function CatalogBadge({ props }: { props: CatalogBadgeProps }) {
  return (
    <Chip
      label={props.text}
      variant={props.variant}
      color={props.color}
      sx={{
        borderRadius: "8px",
        fontWeight: 600,
        fontSize: "11px",
      }}
    />
  );
}
