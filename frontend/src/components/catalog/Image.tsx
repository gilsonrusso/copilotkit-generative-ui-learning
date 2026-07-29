import { Box } from "@mui/material";
import { resolveText } from "./utils";

export function CatalogImage({ props }: { props: { src: any; alt?: any; width?: any; height?: any } }) {
  return (
    <Box
      component="img"
      src={resolveText(props.src)}
      alt={resolveText(props.alt ?? "")}
      sx={{
        width: props.width ?? "auto",
        height: props.height ?? "auto",
        maxWidth: "100%",
        borderRadius: "8px",
        border: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    />
  );
}
