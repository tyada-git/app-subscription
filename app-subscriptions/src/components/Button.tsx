import React from "react";
import styled from "styled-components";

type ButtonProps = {
  text: string;
  onClick: () => void;
};
const Button: React.FC<ButtonProps> = ({ text, onClick }) => {
  return <ButtonWrapper onClick={onClick}>{text}</ButtonWrapper>;
};

export default Button;

const ButtonWrapper = styled.button`
  background-color: white;
  border-radius: 25px;
  padding: 8px 10px;
  margin-top: 20px;
  border: 1px solid grey;
  cursor: pointer;
`;
