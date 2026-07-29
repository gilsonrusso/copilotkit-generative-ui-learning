import { Typography } from "@mui/material";
import { resolveText } from "./utils";

export function CatalogTitle({ props }: { props: { text: string; variant?: any } }) {
  return (
    <Typography
      variant={props.variant ?? "h6"}
      sx={{
        margin: 0,
        fontWeight: 700,
        color: "#ffffff",
        letterSpacing: "-0.01em",
      }}
    >
      {resolveText(props.text)}
    </Typography>
  );
}
