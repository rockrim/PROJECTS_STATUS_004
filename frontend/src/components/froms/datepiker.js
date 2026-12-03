import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { Controller } from 'react-hook-form';

export default function Date_Picker(props) {
    const { label ,name ,control, width } = props;
    return (
        <Controller
            name={name}
            control={control}
            render={({
               field:{onChange,value},
               fieldState: { error },
               formstate,
               })=>(
               <DatePicker 
                  label={label} 
                  sx={{width:{width}}}  
                  onChange={onChange}     
                  value={value}
                  slotProps={{
                     textField:{
                        error:!!error,
                        helperText:error?.message,
                        }
                  }}
               />
               )}
        />
    );
}
