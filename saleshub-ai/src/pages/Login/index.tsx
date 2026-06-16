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

function Login() {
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
            <Input placeholder="seu@email.com" />

            <Label>Senha</Label>
            <Input type="password" placeholder="Digite sua senha" />

            <Button>Entrar</Button>

            <Divider>ou continue com</Divider>

            <GoogleButton>Entrar com Google</GoogleButton>
          </Form>
        </LoginCard>
      </RightSide>
    </Container>
  );
}

export default Login;
