import { MainLayout } from "../../Layouts/MainLayout";
import { StatCard } from "../../components/StatCard";
import {
  BsPeople,
  BsCashCoin,
  BsGraphUp,
  BsClipboardData,
} from "react-icons/bs";
import { Container, Welcome, Cards, Charts, ChartCard } from "./styles";
import {
  LineChart,
  Line,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

function Dashboard() {
  const leadsData = [
    { month: "Jan", leads: 120 },
    { month: "Fev", leads: 180 },
    { month: "Mar", leads: 250 },
    { month: "Abr", leads: 220 },
    { month: "Mai", leads: 300 },
    { month: "Jun", leads: 420 },
  ];
  const pipelineData = [
    { name: "Lead", value: 320 },
    { name: "Contato", value: 180 },
    { name: "Proposta", value: 90 },
    { name: "Fechado", value: 45 },
  ];

  return (
    <MainLayout>
      <Container>
        <Welcome>
          <h1>Olá, Izamara</h1>
          <p>Aqui está o resumo do seu CRM</p>
        </Welcome>

        <Cards>
          <StatCard title="Leads" value="1.250" icon={<BsPeople />} />

          <StatCard title="Vendas" value="325" icon={<BsClipboardData />} />

          <StatCard title="Conversão" value="26%" icon={<BsGraphUp />} />

          <StatCard title="Receita" value="R$ 120k" icon={<BsCashCoin />} />
        </Cards>
        <Charts>
          <ChartCard>
            <h3>Leads por mês</h3>

            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={leadsData}>
                <XAxis dataKey="month" />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="leads"
                  stroke="#8b5cf6"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard>
            <h3>Pipeline</h3>

            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={pipelineData} dataKey="value" outerRadius={90}>
                  <Cell fill="#8b5cf6" />
                  <Cell fill="#7c3aed" />
                  <Cell fill="#6d28d9" />
                  <Cell fill="#5b21b6" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </Charts>
      </Container>
    </MainLayout>
  );
}

export default Dashboard;
