import { Outlet } from 'react-router-dom';
import styled from '@emotion/styled';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const Principal = styled.main`
  margin-left: ${({ theme }) => theme.layout.sidebarWidth};
  padding: calc(${({ theme }) => theme.layout.navbarHeight} + ${({ theme }) => theme.spacing.lg})
    ${({ theme }) => theme.spacing.lg} ${({ theme }) => theme.spacing.lg};
  min-height: 100vh;
`;

export default function Layout() {
  return (
    <>
      <Navbar />
      <Sidebar />
      <Principal>
        <Outlet />
      </Principal>
    </>
  );
}