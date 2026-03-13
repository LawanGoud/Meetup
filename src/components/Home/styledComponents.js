import styled from 'styled-components'

export const HomeContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 90vh;
  text-align: center;
  gap: 12px;
`

export const Heading = styled.h1`
  font-size: 48px;
  color: #334155;
  margin: 0;
`

export const Description = styled.p`
  font-size: 20px;
  color: #64748b;
  margin: 0;
`

export const RegisterButton = styled.button`
  background-color: #3b82f6;
  color: white;
  border: none;
  padding: 12px 28px;
  border-radius: 8px;
  font-size: 16px;
  margin-top: 10px;
  cursor: pointer;
  transition: 0.2s;

  &:hover {
    background-color: #2563eb;
  }
`

export const Image = styled.img`
  width: 600px;
  margin-top: 40px;
`
