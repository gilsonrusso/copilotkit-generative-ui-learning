import { Button } from "@mui/material";

export function CatalogButton({ props, children, dispatch }: { props: { label?: string; child?: string; variant?: any; color?: any; size?: any; action?: any }; children: any; dispatch?: any }) {
  return (
    <Button
      variant={props.variant ?? "contained"}
      color={props.color ?? "primary"}
      size={props.size ?? "medium"}
      onClick={() => dispatch?.(props.action)}
      sx={{
        textTransform: "none",
        borderRadius: "8px",
        fontWeight: 600,
        width: "100%",
        boxShadow: "none",
        "&:hover": {
          boxShadow: "none",
        },
      }}
    >
      {typeof props.child === "string" ? children(props.child) : props.label ?? null}
    </Button>
  );
}
