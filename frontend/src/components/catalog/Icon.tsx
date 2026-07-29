import * as Icons from "@mui/icons-material";

export function CatalogIcon({ props }: { props: { name: string; size?: number; color?: any } }) {
  const IconComponent = (Icons as any)[props.name] || Icons.Help;
  return (
    <IconComponent
      sx={{
        fontSize: props.size ?? 24,
        color: props.color ? `${props.color}.main` : "text.secondary",
      }}
    />
  );
}
