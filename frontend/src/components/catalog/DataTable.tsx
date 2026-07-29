import { TableContainer, Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";

export function CatalogDataTable({ props }: { props: { columns: any; rows: any } }) {
  const cols = props.columns ?? [];
  const rows = props.rows ?? [];
  return (
    <TableContainer sx={{ maxHeight: 300, border: "1px solid rgba(255, 255, 255, 0.08)", borderRadius: "8px" }}>
      <Table stickyHeader size="small">
        <TableHead>
          <TableRow>
            {cols.map((col: any) => (
              <TableCell
                key={col.key}
                sx={{
                  backgroundColor: "#1f2833",
                  color: "#66fcf1",
                  fontWeight: 700,
                  fontSize: "11px",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  borderBottom: "2px solid rgba(255, 255, 255, 0.12)",
                }}
              >
                {col.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row: any, i: number) => (
            <TableRow key={i} sx={{ "&:last-child td, &:last-child th": { border: 0 } }}>
              {cols.map((col: any) => (
                <TableCell key={col.key} sx={{ color: "#c5c6c7", borderBottom: "1px solid rgba(255, 255, 255, 0.06)" }}>
                  {String(row[col.key] ?? "")}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
