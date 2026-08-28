import { useMemo } from "react";
import { BsPencil, BsTrash } from "react-icons/bs";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";

import {
  Table,
  TH,
  TD,
  TR,
  Empty,
  ActionsCell,
  ActionButton,
} from "./styles";

type Client = {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  companyName: string | null;
  status: string;
};

interface Props {
  clients: Client[];
  loading: boolean;
  onEdit: (id: string) => void;
  onDelete: (id: string) => void;
}

const columnHelper = createColumnHelper<Client>();

export default function ClientTable({
  clients,
  loading,
  onEdit,
  onDelete,
}: Props) {
  const columns = useMemo(
    () => [
      columnHelper.accessor("name", {
        header: "Nome",
      }),
      columnHelper.accessor("companyName", {
        header: "Empresa",
        cell: (info) => info.getValue() ?? "-",
      }),
      columnHelper.accessor("email", {
        header: "Email",
        cell: (info) => info.getValue() ?? "-",
      }),
      columnHelper.accessor("phone", {
        header: "Telefone",
        cell: (info) => info.getValue() ?? "-",
      }),
      columnHelper.accessor("status", {
        header: "Status",
      }),
      columnHelper.display({
        id: "actions",
        header: "Ações",
        cell: (info) => (
          <ActionsCell>
            <ActionButton
              type="button"
              title="Editar"
              onClick={() => onEdit(info.row.original.id)}
            >
              <BsPencil />
            </ActionButton>

            <ActionButton
              type="button"
              className="danger"
              title="Excluir"
              onClick={() => onDelete(info.row.original.id)}
            >
              <BsTrash />
            </ActionButton>
          </ActionsCell>
        ),
      }),
    ],
    [onEdit, onDelete],
  );

  const table = useReactTable({
    data: clients,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  if (loading) {
    return <p>Carregando...</p>;
  }

  if (!clients.length) {
    return <Empty>Nenhum cliente encontrado.</Empty>;
  }

  return (
    <Table>
      <thead>
        {table.getHeaderGroups().map((headerGroup) => (
          <TR key={headerGroup.id}>
            {headerGroup.headers.map((header) => (
              <TH key={header.id}>
                {flexRender(
                  header.column.columnDef.header,
                  header.getContext(),
                )}
              </TH>
            ))}
          </TR>
        ))}
      </thead>

      <tbody>
        {table.getRowModel().rows.map((row) => (
          <TR key={row.id}>
            {row.getVisibleCells().map((cell) => (
              <TD key={cell.id}>
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </TD>
            ))}
          </TR>
        ))}
      </tbody>
    </Table>
  );
}