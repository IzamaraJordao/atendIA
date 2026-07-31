import {
  BsGrid,
  BsPeople,
  BsKanban,
  BsChatDots,
  BsBarChart,
  BsGear,
  BsList,
} from "react-icons/bs";

import { Container, Logo, Menu, MenuItem, ToggleButton } from "./styles";
import { useState } from "react";

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <Container collapsed={collapsed}>
      <Logo collapsed={collapsed}>
        Atend<span>IA</span>
      </Logo>

      <Menu>
        <MenuItem>
          <ToggleButton onClick={() => setCollapsed(!collapsed)}>
            <BsList />
          </ToggleButton>
        </MenuItem>
        <MenuItem>
          <BsGrid />
          {!collapsed && "Dasboard"}
        </MenuItem>

        <MenuItem>
          <BsPeople />
          {!collapsed && "Clientes"}
        </MenuItem>

        <MenuItem>
          <BsKanban />
          {!collapsed && "Kanban"}
        </MenuItem>

        <MenuItem>
          <BsChatDots />
          {!collapsed && "Atendimento"}
        </MenuItem>

        <MenuItem>
          <BsBarChart />
          {!collapsed && "Relatórios"}
        </MenuItem>

        <MenuItem>
          <BsGear />
          {!collapsed && "Configurações"}
        </MenuItem>
      </Menu>
    </Container>
  );
}
