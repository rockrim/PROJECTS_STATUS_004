import React from "react";
import { Box, Button, Typography } from "@mui/material";
import TextField from "./froms/textfield";
import Selecter from "./froms/selecter";
import Date_picker from "./froms/datepiker";
import Multilinefield from "./froms/multilinefield";
import { useForm } from 'react-hook-form'

const Create = () => {
  const { handleSubmit, reset, setValue, width, control } = useForm();
  const submission = (data) => console.log(data);

  return (
    <div>
      <form onSubmit={handleSubmit(submission)}>
        <Box
          sx={{
            display: "flex",
            width: "100%",
            backgroundColor: "#00003F",
            marginBottom: "10px",
          }}
        >
          <Typography sx={{ margin: "20px", color: "#ffffff" }}>
            create records
          </Typography>
        </Box>
        <Box
          sx={{
            display: "flex",
            width: "100%",
            boxShadow: 3,
            padding: 4,
            flexDirection: "column",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-around",
              marginBottom: "40px",
            }}
          >
            <TextField
              sx={{ width: { width } }}
              label="name"
              name="name"
              control={control}
              placeholder="provide a project"
              width={"30%"}
            />
            <Date_picker
              label="start_date"
              name="start_date"
              control={control}
            />
            <Date_picker label="end_date" name="end_date" control={control} />
          </Box>
          <Box sx={{ display: "flex", justifyContent: "space-around" }}>
            <Multilinefield
              sx={{ width: { width } }}
              label="comments"
              name="comments"
              control={control}
              placeholder="provide a project"
              width={"30%"}
            />
            <Selecter
              sx={{ width: { width } }}
              label="status"
              name="status"
              control={control}
            />
            <Box sx={{ width: "30%" }}>
              <Button variant="contained" type="submit" sx={{ width: "100%" }}>
                submit
              </Button>
            </Box>
          </Box>
        </Box>
      </form>
    </div>
  );
};

export default Create;
