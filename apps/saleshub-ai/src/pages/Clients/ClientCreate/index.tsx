import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { BsArrowLeft } from "react-icons/bs";
import toast from "react-hot-toast";

import { MainLayout } from "../../../Layouts/MainLayout";
import { trpc } from "../../../lib/trpc";
import { formatDocument, isValidDocument } from "../../../utils/document";

import {
  Container,
  Card,
  Title,
  Header,
  BackButton,
  Grid,
  InputGroup,
  Label,
  Input,
  Select,
  TextArea,
  Button,
  ErrorText,
} from "./styles";

const SOURCE_OPTIONS = [
  { value: "", label: "Selecione" },
  { value: "WEBSITE", label: "Website" },
  { value: "WHATSAPP", label: "WhatsApp" },
  { value: "INSTAGRAM", label: "Instagram" },
  { value: "FACEBOOK", label: "Facebook" },
  { value: "GOOGLE", label: "Google" },
  { value: "INDICATION", label: "Indicação" },
  { value: "MANUAL", label: "Manual" },
];

export default function ClientCreate() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);

  const utils = trpc.useUtils();

  const [documentError, setDocumentError] = useState("");

  const { data: client } = trpc.clients.findById.useQuery(id ?? "", {
    enabled: isEdit,
  });

  const createClient = trpc.clients.create.useMutation({
    onSuccess() {
      utils.clients.list.invalidate();

      toast.success("Cliente criado com sucesso!");
      navigate("/clientes");
    },
    onError(error) {
      toast.error(error.message);
    },
  });

  const updateClient = trpc.clients.update.useMutation({
    onSuccess() {
      utils.clients.list.invalidate();

      toast.success("Cliente atualizado com sucesso!");
      navigate("/clientes");
    },
    onError(error) {
      toast.error(error.message);
    },
  });

  const [form, setForm] = useState({
    name: "",
    companyName: "",
    email: "",
    phone: "",
    document: "",
    source: "",
    status: "LEAD",
    notes: "",
  });

  useEffect(() => {
    if (client) {
      setForm({
        name: client.name,
        companyName: client.companyName ?? "",
        email: client.email ?? "",
        phone: client.phone ?? "",
        document: client.document ?? "",
        source: client.source ?? "",
        status: client.status,
        notes: client.notes ?? "",
      });
    }
  }, [client]);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) {
    const { name, value } = e.target;

    if (name === "document") {
      setDocumentError("");
      setForm((prev) => ({ ...prev, document: formatDocument(value) }));
      return;
    }

    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit() {
    if (!isValidDocument(form.document)) {
      setDocumentError("CPF/CNPJ inválido");
      return;
    }

    const payload = {
      ...form,
      source: form.source || undefined,
    } as const;

    if (isEdit && id) {
      updateClient.mutate({ id, ...payload });
    } else {
      createClient.mutate(payload);
    }
  }

  return (
    <MainLayout>
      <Container>
        <Header>
          <BackButton type="button" onClick={() => navigate("/clientes")}>
            <BsArrowLeft />
            Voltar
          </BackButton>

          <Button primary type="button" onClick={handleSubmit}>
            Salvar
          </Button>
        </Header>

        <Title>{isEdit ? "Editar Cliente" : "Novo Cliente"}</Title>

        <Card>
          <Grid>
            <InputGroup>
              <Label>Nome *</Label>

              <Input
                name="name"
                value={form.name}
                onChange={handleChange}
              />
            </InputGroup>

            <InputGroup>
              <Label>Empresa</Label>

              <Input
                name="companyName"
                value={form.companyName}
                onChange={handleChange}
              />
            </InputGroup>

            <InputGroup>
              <Label>Email</Label>

              <Input
                name="email"
                value={form.email}
                onChange={handleChange}
              />
            </InputGroup>

            <InputGroup>
              <Label>Telefone</Label>

              <Input
                name="phone"
                value={form.phone}
                onChange={handleChange}
              />
            </InputGroup>

            <InputGroup>
              <Label>CPF/CNPJ</Label>

              <Input
                name="document"
                value={form.document}
                onChange={handleChange}
                maxLength={18}
              />

              {documentError && <ErrorText>{documentError}</ErrorText>}
            </InputGroup>

            <InputGroup>
              <Label>Origem</Label>

              <Select
                name="source"
                value={form.source}
                onChange={handleChange}
              >
                {SOURCE_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </Select>
            </InputGroup>

            <InputGroup>
              <Label>Status</Label>

              <Select
                name="status"
                value={form.status}
                onChange={handleChange}
              >
                <option value="LEAD">Lead</option>
                <option value="CONTACTED">Contato</option>
                <option value="NEGOTIATION">Negociação</option>
                <option value="CUSTOMER">Cliente</option>
                <option value="LOST">Perdido</option>
              </Select>
            </InputGroup>
          </Grid>

          <InputGroup>
            <Label>Observações</Label>

            <TextArea
              rows={5}
              name="notes"
              value={form.notes}
              onChange={handleChange}
            />
          </InputGroup>
        </Card>
      </Container>
    </MainLayout>
  );
}