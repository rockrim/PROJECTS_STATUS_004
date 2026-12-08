
import { useEffect,useState} from "react";
import { Box, Button, Typography } from "@mui/material";
import AxiosInstance from "./axios";
import {useNavigate,useParams} from 'react-router-dom'

const Delete= () => {
   const myParams = useParams()
   const myId = myParams.id 

   const [myData, setMyData] = useState([]);
   const [isLoading, setIsLoading] = useState(true);

   const GetData = () => {
    AxiosInstance.get('project/')
      .then((res) => {
        setMyData(res.data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching data:', err);
        setIsLoading(false);
      });
   };


   useEffect(() => {
    GetData();
   }, []);


   const navigate = useNavigate()

   const submission = (data) => {
      AxiosInstance.delete(`project/${myId}/`, {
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
         { isLoading ? <p>deleting....</p> :
            <div>
               <Box sx={{ display: "flex", width: "100%", backgroundColor: "#00003F", marginBottom: "10px", }}>
                  <Typography sx={{ margin: "20px", color: "#ffffff" }}>
                     Delete Records {myData.name}
                  </Typography>
               </Box>

               <Box sx={{ display: "flex", width: "100%", boxShadow: 3, padding: 4, flexDirection: "column"}}>
                  <Box sx={{ display: "flex", justifyContent: "space-around",marginBottom: "40px"}} >
                  Are you sure , Do you want to delete {myData.name} ?
                  </Box>

                  <Box sx={{ display: "flex", justifyContent: "space-around" }}>
                        <Button variant="contained" onClick={submission} sx={{ width: "100%" }}>
                           Delete
                        </Button>
                  </Box>
               </Box>
            </div> 
         }     
      </div>
   );
};

export default Delete;
