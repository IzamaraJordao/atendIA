import {
  Container,
  LeftSide,
  RightSide,
  LoginCard,
  Logo,
  Badge,
  Title,
  Description,
  Cube,
  Form,
  Label,
  Input,
  Button,
  Divider,
  GoogleButton,
} from "./styles";
import { trpc } from "../../lib/trpc";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Login() {
    const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const loginMutation = trpc.auth.login.useMutation({
    onSuccess(data) {
      localStorage.setItem("@atendia/token", data.token);
      navigate("/dashboard");
    },

    onError(error) {
      alert(error.message);
    },
  });

  function handleLogin() {
    loginMutation.mutate({
      email,
      password,
    });
  }

  return (
    <Container>
      <LeftSide>
        <Logo>
          Atend<span>IA</span>
        </Logo>

        <Badge>CRM Inteligente com IA</Badge>

        <Title>
          Transforme conversas
          <br />
          em <span>resultados.</span>
        </Title>

        <Description>
          Gerencie leads, acompanhe negociações e aumente suas vendas utilizando
          inteligência artificial.
        </Description>

        <Cube />
      </LeftSide>

      <RightSide>
        <LoginCard>
          <h1>Bem-vindo de volta 👋</h1>
          <p>Faça login para acessar sua conta</p>

          <Form>
            <Label>E-mail</Label>
            <Input
              placeholder="seu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Label>Senha</Label>
            <Input
              type="password"
              placeholder="Digite sua senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <Button type="button" onClick={handleLogin}>
              Entrar
            </Button>

            <Divider>ou continue com</Divider>

            <GoogleButton>Entrar com Google</GoogleButton>
          </Form>
        </LoginCard>
      </RightSide>
    </Container>
  );
}

export default Login;
