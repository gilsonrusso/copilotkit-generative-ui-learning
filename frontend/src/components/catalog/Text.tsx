import { Typography } from "@mui/material";
import { z } from "zod";
import type { TextSchema } from "../../schemas";

export type CatalogTextProps = z.infer<typeof TextSchema>;

export function CatalogText({ props }: { props: CatalogTextProps }) {
  return (
    <Typography variant={props.variant} color={props.color}>
      {typeof props.text === "string" ? props.text : props.text.path}
    </Typography>
  );
}
