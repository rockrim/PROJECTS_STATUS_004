import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import {Controller} from 'react-hook-form';

export default function Multilinefield(props) {
   const { label , placeholder,name ,control,width} = props;
    return (
      <Controller
          name={name}
          control={control}
          render={({
          field:{onChange,Value},
          fieldState:{error},
          formstate,
          })=>(
           <TextField
           onChange={onChange}
           value={Value}
           id="standard-multiline-static"
           label={label}
           sx={{width:{width}}}
           multiline
           rows={1}
           variant="standard"
           placeholder={placeholder}
           />
        )}
      />
    );
}
