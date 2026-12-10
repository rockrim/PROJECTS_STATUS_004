import { useEffect, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import TextField from "./froms/textfield";
import Selecter from "./froms/selecter";
import Date_picker from "./froms/datepiker";
import Multilinefield from "./froms/multilinefield";
import MultiSelectField from "./froms/muliselectfield"; // Check spelling of this filename
import { useForm } from "react-hook-form";
import AxiosInstance from "./axios";
import dayjs from "dayjs";
import { useNavigate } from "react-router-dom";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const Create = () => {
  const [projectManger, setProjectManager] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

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
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setIsLoading(false);
      });
    AxiosInstance.get("employees/")
      .then((res) => {
        setEmployees(res.data);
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

  const defaultValues = {
    name: "",
    projectmanager: "",
    Employee: [], // Added default array for MultiSelectField
    comments: "",
    status: "",
    start_date: null,
    end_date: null,
  };

  const schema = yup.object({
    name: yup.string().required("Name is required"),
    projectmanager: yup.string().required("Project manager is required"),
    Employee: yup.array().min(1,'pick atlest one'), // Added validation for Employee
    comments: yup.string(),
    status: yup.string().required("Status is required"),
    start_date: yup.mixed().nullable(), // Changed to mixed() to accept dayjs objects smoothly
    end_date: yup
      .mixed()
      .nullable()
      .test(
        "is-after-start",
        "End date cannot be before start date",
        function (value) {
          const { start_date } = this.parent;
          if (!start_date || !value) return true;
          return dayjs(value).isSame(dayjs(start_date)) || dayjs(value).isAfter(dayjs(start_date));
        }
      ),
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
      project_manager: data.projectmanager, // Check if Django expects 'projectmanager' or 'project_manager'
      employees: data.Employee,             // Check if Django expects 'employees' or 'employee'
      status: data.status,
      comments: data.comments,
      start_date: startDate,
      end_date: endDate,
   })
      .then(() => {
        navigate("/");
      })
      .catch((err) => {
        console.error("Submission error:", err.response?.data || err);
      });
  };

  // Logs validation errors in the console if submit fails
  const onError = (errors) => {
    console.log("Form Validation Errors:", errors);
  };

  return (
    <div>
      {isLoading ? (
        <p>Loading....</p>
      ) : (
        <form onSubmit={handleSubmit(submission, onError)}>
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

            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                marginBottom: "40px",
              }}
            >
              <MultiSelectField
                label="Employee"
                name="Employee"
                control={control}
                width={"30%"}
                options={employees}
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
