import { useState } from "react";
import { BsPlusLg } from "react-icons/bs";
import { useNavigate } from "react-router-dom";
import type { inferRouterInputs } from "@trpc/server";
import type { AppRouter } from "@atendia/api";

import { trpc } from "../../lib/trpc";

import { MainLayout } from "../../Layouts/MainLayout";

import ClientTable from "./components/ClientTable";

import {
  Container,
  Header,
  Title,
  Subtitle,
  Actions,
  NewButton,
  Card,
  Filters,
  SearchInput,
  StatusSelect,
  Pagination,
  PaginationControls,
  PageInfo,
  PageButton,
} from "./styles";

type RouterInputs = inferRouterInputs<AppRouter>;
type ClientStatusValue = NonNullable<RouterInputs["clients"]["list"]["status"]>;

const STATUS_LABELS: Record<string, string> = {
  LEAD: "Lead",
  CONTACTED: "Contatado",
  PROPOSAL: "Proposta",
  NEGOTIATION: "Negociação",
  CUSTOMER: "Cliente",
  LOST: "Perdido",
};

export default function Clients() {
  const navigate = useNavigate();
  const utils = trpc.useUtils();

  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");

  const { data: statuses } = trpc.clients.statuses.useQuery();

  const { data, isLoading } = trpc.clients.list.useQuery({
    page,
    perPage,
    search: search || undefined,
    status: status ? (status as ClientStatusValue) : undefined,
  });

  const deleteClient = trpc.clients.delete.useMutation({
    onSuccess() {
      utils.clients.list.invalidate();
    },
  });

  function handleEdit(id: string) {
    navigate(`/clientes/${id}/editar`);
  }

  function handleDelete(id: string) {
    if (window.confirm("Tem certeza que deseja excluir este cliente?")) {
      deleteClient.mutate(id);
    }
  }

  function handleSearchChange(value: string) {
    setSearch(value);
    setPage(1);
  }

  function handleStatusChange(value: string) {
    setStatus(value);
    setPage(1);
  }

  function handlePerPageChange(value: string) {
    setPerPage(Number(value));
    setPage(1);
  }

  return (
    <MainLayout>
      <Container>
        <Header>
          <div>
            <Title>Clientes</Title>

            <Subtitle>
              Gerencie todos os clientes da empresa.
            </Subtitle>
          </div>

          <Actions>
            <NewButton onClick={() => navigate("/clientes/novo")}>
              <BsPlusLg />
              Novo Cliente
            </NewButton>
          </Actions>
        </Header>

        <Card>
          <Filters>
            <SearchInput
              placeholder="Buscar por nome, e-mail ou telefone..."
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
            />

            <StatusSelect
              value={status}
              onChange={(e) => handleStatusChange(e.target.value)}
            >
              <option value="">Todos os status</option>

              {statuses?.map((option) => (
                <option key={option} value={option}>
                  {STATUS_LABELS[option] ?? option}
                </option>
              ))}
            </StatusSelect>
          </Filters>

          <ClientTable
            loading={isLoading}
            clients={data?.items ?? []}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

          {data && (
            <Pagination>
              <PageInfo>
                Página {data.page} de {data.totalPages} ({data.total} clientes)
              </PageInfo>

              <PaginationControls>
                <StatusSelect
                  value={perPage}
                  onChange={(e) => handlePerPageChange(e.target.value)}
                >
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={100}>100</option>
                </StatusSelect>

                <PageButton
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                >
                  Anterior
                </PageButton>

                <PageButton
                  disabled={page >= data.totalPages}
                  onClick={() => setPage((p) => p + 1)}
                >
                  Próxima
                </PageButton>
              </PaginationControls>
            </Pagination>
          )}
        </Card>
      </Container>
    </MainLayout>
  );
}