import { useEffect, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import TextField from "./froms/textfield";
import Selecter from "./froms/selecter";
import Date_picker from "./froms/datepiker";
import Multilinefield from "./froms/multilinefield";
import MultiSelectField from "./froms/muliselectfield";
import { useForm } from "react-hook-form";
import AxiosInstance from "./axios";
import dayjs from "dayjs";
import { useNavigate, useParams } from "react-router-dom";

const Edit = () => {
  const myParams = useParams();
  const myId = myParams.id;
  const [projectManger, setProjectManager] = useState([]);
  const [employees, setEmployees] = useState([]);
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
    employees: [],
    status: "",
    start_date: null,
    end_date: null,
  };

  const { handleSubmit, setValue, control } = useForm({ defaultValues });

  const GetData = () => {
    Promise.all([
      AxiosInstance.get("projectmanager/"),
      AxiosInstance.get("employees/"),
      AxiosInstance.get(`project/${myId}/`),
    ])
      .then(([pmRes, empRes, projectRes]) => {
        setProjectManager(pmRes.data);
        setEmployees(empRes.data);

        const project = projectRes.data;
        setValue("name", project.name);
        setValue("project_manager", project.project_manager);
        setValue("comments", project.comments);

        // Handles both [1, 2] and [{ id: 1, name: "..." }] formats from Django
        const employeeIds = Array.isArray(project.employees)
          ? project.employees.map((emp) => (typeof emp === "object" ? emp.id : emp))
          : [];
        setValue("employees", employeeIds);

        setValue("status", project.status);
        setValue("start_date", project.start_date ? dayjs(project.start_date) : null);
        setValue("end_date", project.end_date ? dayjs(project.end_date) : null);

        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching data:", err);
        setIsLoading(false);
      });
  };

  useEffect(() => {
    GetData();
  }, [myId]);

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
      employees: data.employees, // Added employees to PUT request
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
                justifyContent: "center",
                marginBottom: "40px",
              }}
            >
              <MultiSelectField
                label="Employee"
                name="employees" // Matched with defaultValues and setValue
                control={control}
                width={"30%"}
                options={employees}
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
