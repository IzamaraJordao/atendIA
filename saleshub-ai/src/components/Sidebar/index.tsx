import {
  BsGrid,
  BsPeople,
  BsKanban,
  BsChatDots,
  BsBarChart,
  BsGear,
} from "react-icons/bs";

import { Container, Logo, Menu, MenuItem } from "./styles";

export function Sidebar() {
  return (
    <Container>
      <Logo>
        Atend<span>IA</span>
      </Logo>

      <Menu>
        <MenuItem>
          <BsGrid />
          Dashboard
        </MenuItem>

        <MenuItem>
          <BsPeople />
          Clientes
        </MenuItem>

        <MenuItem>
          <BsKanban />
          Kanban
        </MenuItem>

        <MenuItem>
          <BsChatDots />
          Atendimento
        </MenuItem>

        <MenuItem>
          <BsBarChart />
          Relatórios
        </MenuItem>

        <MenuItem>
          <BsGear />
          Configurações
        </MenuItem>
      </Menu>
    </Container>
  );
}
