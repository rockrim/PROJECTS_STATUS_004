
import TextField from "@mui/material/TextField";
import { Controller } from "react-hook-form";

export default function Textfield(props) {
  const { label, placeholder, name, control } = props;
  return (
    <Controller
      name={name}
      control={control}
      render={({
        field: { onChange, value },
        fieldState: { error },
        formstate,
      }) => (
        <TextField
            onChange={onChange}
            value={value}
            id="standard-basic"
            label={label}
            placeholder={placeholder}
            variant="standard"
            error={!!error}
            helperText={error?.message}
        />
      )}
    />
  );
}
