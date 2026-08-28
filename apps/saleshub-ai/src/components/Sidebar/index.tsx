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
import { useNavigate } from "react-router-dom";

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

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
        <MenuItem onClick={() => navigate("/dashboard")}>
          <BsGrid />
          {!collapsed && "Dasboard"}
        </MenuItem>

        <MenuItem onClick={() => navigate("/clientes")}>
          <BsPeople />
          {!collapsed && "Clientes"}
        </MenuItem>

        <MenuItem onClick={() => navigate("/kanban")}>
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
