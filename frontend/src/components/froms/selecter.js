import * as React from 'react';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { Controller } from 'react-hook-form';
import { FormHelperText } from '@mui/material'; 

export default function Selecter(props) {
   const [age, setAge] = React.useState('');

   const handleChange = (event) => {
      setAge(event.target.value);
      };

   const { label ,name ,control,width } = props;
   return (
         <div>
            
            <Controller
               name={name} 
               control={control}
               render={({
                  field:{onChange,value},
                  fieldState:{error},
                  formstate,
                  })=>(
                        <FormControl variant="filled" sx={{width:{width}}}>
                           <InputLabel id="demo-simple-select-filled-label">{label}</InputLabel>
                           <Select
                              labelId="demo-simple-select-filled-label"
                              id="demo-simple-select-filled"
                              onChange={onChange}
                              value={value}
                              error={!!error}
                           >
                           <MenuItem value="">
                           <em>None</em>
                           </MenuItem>
                           <MenuItem value={'not started'}>not started</MenuItem>
                           <MenuItem value={'in progress'}>in progress</MenuItem>
                           <MenuItem value={'comleted'}>completed</MenuItem>
                           </Select>

                           <FormHelperText sx={{color:"#d32f2f"}}> { error?.message}</FormHelperText>
                        </FormControl>
                     )
               }    
            />
           
         </div>
      );

   }