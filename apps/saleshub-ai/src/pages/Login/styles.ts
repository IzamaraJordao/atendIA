import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  width: 100%;
  min-height: 100vh;
  background: #030712;
  overflow: hidden;

`;

export const LeftSide = styled.div`
  flex: 1;
  padding: 80px;
  display: flex;
  flex-direction: column;
  justify-content: center;
`;

export const RightSide = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const Logo = styled.h1`
  color: white;
  font-size: 52px;
  font-weight: 700;

  span {
    color: #8b5cf6;
  }
`;

export const Badge = styled.div`
  margin-top: 24px;
  width: fit-content;

  padding: 10px 20px;
  border-radius: 999px;

  color: #a855f7;
  border: 1px solid #a855f7;
`;

export const Title = styled.h2`
  margin-top: 40px;

  color: white;
  font-size: 64px;
  line-height: 1.1;

  span {
    color: #8b5cf6;
  }
`;

export const Description = styled.p`
  margin-top: 24px;

  color: #94a3b8;
  font-size: 22px;
  max-width: 550px;
`;

export const Cube = styled.div`
  width: 320px;
  height: 320px;

  margin-top: 60px;

  border-radius: 32px;

  background: radial-gradient(
    circle,
    rgba(139, 92, 246, 0.8) 0%,
    rgba(139, 92, 246, 0.1) 70%
  );

  box-shadow: 0 0 120px #8b5cf6;
`;

export const LoginCard = styled.div`
  width: 550px;

  padding: 48px;

  border-radius: 24px;

  background: rgba(15, 23, 42, 0.8);

  border: 1px solid rgba(139, 92, 246, 0.2);

  backdrop-filter: blur(20px);

  h1 {
    color: white;
    font-size: 36px;
  }

  p {
    color: #94a3b8;
    margin-top: 12px;
  }
`;

export const Form = styled.div`
  margin-top: 40px;
`;

export const Label = styled.label`
  color: white;
  display: block;
  margin-bottom: 8px;
`;

export const Input = styled.input`
  width: 100%;
  height: 58px;

  margin-bottom: 24px;

  border-radius: 12px;

  border: 1px solid #334155;

  background: #0f172a;

  color: white;

  padding: 0 16px;

  &:focus {
    outline: none;
    border-color: #8b5cf6;
  }
`;

export const Button = styled.button`
  width: 100%;
  height: 58px;

  border: none;

  border-radius: 12px;

  font-size: 18px;
  font-weight: 600;

  cursor: pointer;

  color: white;

  background: linear-gradient(90deg, #7c3aed, #a855f7);
`;

export const Divider = styled.div`
  text-align: center;
  color: #64748b;

  margin: 32px 0;
`;

export const GoogleButton = styled.button`
  width: 100%;
  height: 58px;

  border-radius: 12px;

  border: 1px solid #334155;

  background: transparent;

  color: white;

  cursor: pointer;
`;
