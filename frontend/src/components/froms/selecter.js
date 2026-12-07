import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { Controller } from 'react-hook-form';
import { FormHelperText } from '@mui/material';

export default function Selecter(props) {
   const { label, name, control, width, options } = props;

   return (
      <Controller
         name={name}
         control={control}
         render={({
            field: { onChange, value },
            fieldState: { error },
         }) => (
            <FormControl variant="filled" sx={{ width: width }}>
               <InputLabel id={`${name}-label`}>{label}</InputLabel>
               <Select
                  labelId={`${name}-label`}
                  id={`${name}-select`}
                  onChange={onChange}
                  value={value ?? ''}
                  error={!!error}
               >
                  {options?.map((item, index) => (
                     <MenuItem key={index} value={item.id}>
                        {item.name}
                     </MenuItem>
                  ))}
               </Select>

               <FormHelperText sx={{ color: "#d32f2f" }}>
                  {error?.message}
               </FormHelperText>
            </FormControl>
         )}
      />
   );
}
