import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  type ColumnDef,
} from "@tanstack/react-table";
import { fetchCharacters, type Character } from "../api/characterAPI";
import { useSearch, useNavigate } from "@tanstack/react-router";

export function CharacterList() {
  const search = useSearch({ from: "/" });
  const page = parseInt(search.page ?? "1");
  const navigate = useNavigate();

  const { data, isPending, error, refetch } = useQuery({
    queryKey: ["characters", page],
    queryFn: () => fetchCharacters(page),
    placeholderData: (prev) => prev,
  });

  const columns = useMemo<ColumnDef<Character>[]>(
    () => [
      { header: "ID", accessorKey: "id" },
      {
        header: "Name",
        accessorKey: "name",
        cell: (info) => (
          <span
            style={{ color: "blue", cursor: "pointer" }}
            onClick={() =>
              navigate({
                to: "/character/$id",
                params: { id: String(info.row.original.id) },
              })
            }
          >
            {info.getValue() as string}
          </span>
        ),
      },
      { header: "Status", accessorKey: "status" },
      { header: "Species", accessorKey: "species" },
    ],
    [navigate]
  );

  const table = useReactTable({
    data: data?.results ?? [],
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (isPending) return <p>Loading...</p>;
  if (error) return <p>Error loading characters.</p>;

  return (
    <div>
      <h2>Characters - Page {page}</h2>
      <button onClick={() => refetch()}>Refresh</button>

      <table border={1} cellPadding={8} style={{ marginTop: 10 }}>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id}>
                  {flexRender(
                    header.column.columnDef.header,
                    header.getContext()
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div className="footer">
        <button
          onClick={() =>
            navigate({ to: "/", search: { page: String(page - 1) } })
          }
          disabled={!data.info.prev}
        >
          Prev
        </button>
        <span style={{ margin: "0 10px" }}>Page {page}</span>
        <button
          onClick={() =>
            navigate({ to: "/", search: { page: String(page + 1) } })
          }
          disabled={!data.info.next}
        >
          Next
        </button>
      </div>
    </div>
  );
}
