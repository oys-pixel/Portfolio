import { TextField } from "@mui/material";

const Input = ({ Change, onBlur, label, name, values, multiline, rows }) => {
  return (
    <TextField
      variant="outlined"
      name={name}
      value={values}
      onChange={Change}
      onBlur={onBlur}
      label={label}
      fullWidth
      multiline={multiline}
      rows={rows}
      className="transparent-form"
    />
  );
};

export default Input;
