import { Divider } from "@mui/material";

export function CatalogDivider({ props }: { props: { orientation?: any; variant?: any } }) {
  return (
    <Divider
      orientation={props.orientation ?? "horizontal"}
      variant={props.variant ?? "fullWidth"}
      sx={{ borderColor: "rgba(255, 255, 255, 0.08)", my: 1 }}
    />
  );
}
