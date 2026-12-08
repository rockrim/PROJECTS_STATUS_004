import { useEffect, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import TextField from "./froms/textfield";
import Selecter from "./froms/selecter";
import Date_picker from "./froms/datepiker";
import Multilinefield from "./froms/multilinefield";
import { useForm } from "react-hook-form";
import AxiosInstance from "./axios";
import dayjs from "dayjs";
import { useNavigate, useParams } from "react-router-dom";

const Edit = () => {
  const myParams = useParams();
  const myId = myParams.id;

  const [projectManger, setProjectManager] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const hardcore_options = [
    { id: "", name: "None" },
    { id: "open", name: "Open" },
    { id: "progress", name: "Progress" },
    { id: "complite", name: "Complete" },
  ];

  const navigate = useNavigate();
  const defaultValues = {
    name: "",
    project_manager: "",
    comments: "",
    status: "",
    start_date: null,
    end_date: null,
  };

  const { handleSubmit, setValue, control } = useForm({ defaultValues });

  const GetData = () => {
    AxiosInstance.get("projectmanager/")
      .then((res) => {
        setProjectManager(res.data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching managers:", err);
        setIsLoading(false);
      });

    AxiosInstance.get(`project/${myId}/`)
      .then((res) => {
        console.log(res.data);
        setValue("name", res.data.name);
        setValue("project_manager", res.data.project_manager);
        setValue("comments", res.data.comments);
        setValue("status", res.data.status);
        setValue("start_date", res.data.start_date ? dayjs(res.data.start_date) : null);
        setValue("end_date", res.data.end_date ? dayjs(res.data.end_date) : null);
      })
      .catch((err) => {
        console.error("Error fetching project:", err);
      });
  };

  useEffect(() => {
    GetData();
  }, []);

  const submission = (data) => {
    const startDate = data.start_date
      ? dayjs(data.start_date).format("YYYY-MM-DD")
      : null;
    const endDate = data.end_date
      ? dayjs(data.end_date).format("YYYY-MM-DD")
      : null;

    AxiosInstance.put(`project/${myId}/`, {
      name: data.name,
      project_manager: data.project_manager,
      status: data.status,
      comments: data.comments,
      start_date: startDate,
      end_date: endDate,
    })
      .then((res) => {
        navigate("/");
      })
      .catch((err) => {
        console.error("Submission error:", err.response?.data || err);
      });
  };

  return (
    <div>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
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
              Edit Record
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

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-around",
                marginBottom: "40px",
              }}
            >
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
                options={hardcore_options}
              />
              <Selecter
                label="Project Manager"
                name="project_manager"
                control={control}
                width={"30%"}
                options={projectManger}
              />
            </Box>

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-around",
                marginBottom: "40px",
              }}
            >
              <Button variant="contained" type="submit" sx={{ width: "50%" }}>
                Submit
              </Button>
            </Box>
          </Box>
        </form>
      )}
    </div>
  );
};

export default Edit;
