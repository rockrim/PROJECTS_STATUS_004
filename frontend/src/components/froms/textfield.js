import * as React from "react";
import TextField from "@mui/material/TextField";
import { Controller } from "react-hook-form";

export default function Textfield(props) {
  const { label, placeholder, name, control } = props;
  return (
    <Controller
      name={name}
      control={control}
      render={({
        field: { onChange, Value },
        fieldState: { error },
        formstate,
      }) => (
        <TextField
          onChange={onChange}
          value={Value}
          id="standard-basic"
          label={label}
          placeholder={placeholder}
          variant="standard"
        />
      )}
    />
  );
}
