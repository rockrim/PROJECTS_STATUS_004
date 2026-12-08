import { useEffect, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import TextField from "./froms/textfield";
import Selecter from "./froms/selecter";
import Date_picker from "./froms/datepiker";
import Multilinefield from "./froms/multilinefield";
import { useForm } from "react-hook-form";
import AxiosInstance from "./axios";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const Create = () => {
  const [projectManger, setProjectManager] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const hardcore_options = [
    { id: "", name: "None" },
    { id: "open", name: "Open" },
    { id: "progress", name: "Progress" },
    { id: "complite", name: "Complete" },
  ];

  const GetData = () => {
    AxiosInstance.get("projectmanager/")
      .then((res) => {
        setProjectManager(res.data);
        console.log(res.data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setIsLoading(false);
      });
  };

  useEffect(() => {
    GetData();
  }, []);

  const navigate = useNavigate();
  const defaultValues = {
    name: "",
    projectmanager: "",
    comments: "",
    status: "",
    start_date: null,
    end_date: null,
  };

  const schema = yup.object({
    name: yup.string().required("name is required"),
    projectmanager: yup.string().required("project manager is required"),
    comments: yup.string(),
    status: yup.string().required("status is required"),
    start_date: yup.date().nullable(),
    end_date: yup
      .date()
      .nullable()
      .min(yup.ref("start_date"), "End date cannot be before start date"),
  });

  const { handleSubmit, control } = useForm({
    defaultValues,
    resolver: yupResolver(schema),
  });

  const submission = (data) => {
    const startDate = data.start_date
      ? dayjs(data.start_date).format("YYYY-MM-DD")
      : null;
    const endDate = data.end_date
      ? dayjs(data.end_date).format("YYYY-MM-DD")
      : null;

    AxiosInstance.post("project/", {
      name: data.name,
      project_manager: data.projectmanager,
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
        <p>Loading....</p>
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
                name="projectmanager"
                control={control}
                width={"30%"}
                options={projectManger}
              />
            </Box>

            <Box sx={{ display: "flex", justifyContent: "center" }}>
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

export default Create;
