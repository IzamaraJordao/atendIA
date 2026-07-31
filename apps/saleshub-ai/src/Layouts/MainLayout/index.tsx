
import { Sidebar } from '../../components/Sidebar';
import { Header } from '../../components/Header';

import {
  Container,
  Content,
} from './styles';
import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

export function MainLayout({ children }: Props) {
  return (
    <Container>
      <Sidebar />

      <Content>
        <Header />

        {children}
      </Content>
    </Container>
  );
}