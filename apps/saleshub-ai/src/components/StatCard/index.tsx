
import type { ReactNode } from 'react';
import { Card, Header } from './styles';

interface Props {
  title: string;
  value: string;
  icon: ReactNode;
}

export function StatCard({
  title,
  value,
  icon,
}: Props) {
  return (
    <Card>
      <Header>
        <span>{title}</span>
        {icon}
      </Header>

      <h2>{value}</h2>

      <small>+12% este mês</small>
    </Card>
  );
}