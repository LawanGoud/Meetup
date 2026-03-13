import styled from 'styled-components'

export const PageContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 80px;
  margin-top: 80px;
`

export const Image = styled.img`
  width: 500px;
`

export const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  width: 320px;
`

export const Heading = styled.h1`
  font-size: 28px;
  color: #334155;
  margin-bottom: 10px;
`

export const Label = styled.label`
  font-size: 14px;
  color: #475569;
  margin-top: 15px;
`

export const Input = styled.input`
  height: 38px;
  padding: 8px;
  margin-top: 5px;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
`

export const Select = styled.select`
  height: 38px;
  padding: 8px;
  margin-top: 5px;
  border: 1px solid #cbd5e1;
  border-radius: 4px;
`

export const Button = styled.button`
  margin-top: 20px;
  height: 40px;
  background-color: #2563eb;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
`

export const ErrorText = styled.p`
  color: red;
  font-size: 14px;
  margin-top: 10px;
`
