
import { useEffect,useState} from "react";
import { Box, Button, Typography } from "@mui/material";
import TextField from "./froms/textfield";
import Selecter from "./froms/selecter";
import Date_picker from "./froms/datepiker";
import Multilinefield from "./froms/multilinefield";
import { useForm } from "react-hook-form";
import AxiosInstance from "./axios";
import dayjs from "dayjs";
import {useNavigate,useParams} from 'react-router-dom'

const Edit= () => {
   const myParams = useParams()
   const myId = myParams.id 
   const GetData = () => {
   AxiosInstance.get(`project/${myId}`)
      .then((res) => {
         console.log(res.data)
         setValue('name',res.data.name)
         setValue('comments',res.data.comments)
         setValue('status',res.data.status)
         setValue('start_date',dayjs(res.data.start_date))
         setValue('end_date',dayjs(res.data.end_date))
      })
      .catch((err) => {
        console.error('Error fetching data:', err);
      });
   };

   useEffect(() => {
    GetData();
   }, []);


   const navigate = useNavigate()
   const defaultValues = {
      name: "",
      comments: "",
      status: " ",
      start_date: null,
      end_date: null,
   };

   const { handleSubmit,setValue,control } = useForm({ defaultValues });

   const submission = (data) => {
      const startDate = data.start_date ? dayjs(data.start_date).format("YYYY-MM-DD") : null;
      const endDate = data.end_date ? dayjs(data.end_date).format("YYYY-MM-DD") : null;

      AxiosInstance.put(`project/${myId}/`, {
         name: data.name,
         status: data.status,
         comments: data.comments,
         start_date: startDate,
         end_date: endDate,
      })
      .then((res) => {
        navigate('/')
      })
      .catch((err) => {
         console.error("Submission error:", err);
      });
   };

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
                  Create Records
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
                     label="Name"
                     name="name"
                     control={control}
                     placeholder="Provide a project"
                     width={"30%"}
                  />
                  <Date_picker
                     label="Start Date"
                     name="start_date"
                     control={control}
                     width={"30%"}
                  />
                  <Date_picker
                     label="End Date"
                     name="end_date"
                     control={control}
                     width={"30%"}
                  />
               </Box>

               <Box sx={{ display: "flex", justifyContent: "space-around" }}>
                  <Multilinefield
                     label="Comments"
                     name="comments"
                     control={control}
                     placeholder="Provide comments"
                     width={"30%"}
                  />
                  <Selecter
                     label="Status"
                     name="status"
                     control={control}
                     width={"30%"}
                  />
                  <Box sx={{ width: "30%" }}>
                     <Button variant="contained" type="submit" sx={{ width: "100%" }}>
                        Submit
                     </Button>
                  </Box>
               </Box>
            </Box>
         </form>
      </div>
   );
};

export default Edit;
