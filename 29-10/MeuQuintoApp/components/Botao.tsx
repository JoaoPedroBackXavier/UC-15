// =====================================
// ARQUIVO: src/components/ComponenteBotao.tsx
// =====================================

import React from "react";
import { Button, Switch } from "react-native";
import { useTema } from "../context/TemaContext";

// =====================================
// Botão que acessa o contexto e muda o tema
// =====================================
export const ComponenteBotao = () => {
  const { temaEscuro, setTemaEscuro } = useTema(); // pegando os dados globais

  return (
    <Switch
      
      onValueChange={() => setTemaEscuro(!temaEscuro)} // alterna o tema
    />
  );
};