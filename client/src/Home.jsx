import { 
  Stack,
  Typography,
  Button,
  Card,
  CardContent,
  Grid,
  TextField,
  MenuItem,
  Paper,
} from "@mui/material";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthProvider";
import axios from "axios";

export default function Home() {
  const { isLogged } = useContext(AuthContext);

  const [incidents, setIncidents] = useState([]);

  const [formData, setFormData] = useState({
    impact: "",
    urgency: "",
    short_description: "",
  });

  const [editing, setEditing] = useState(null);

  const [search, setSearch] = useState("");
  const [filterImpact, setFilterImpact] = useState("");
  const [filterUrgency, setFilterUrgency] = useState("");

  useEffect(() => {
    async function fetchData() {
      if (isLogged) {
        try {
          const incidentList = await axios.get(
            "http://localhost:3001/api/incidents",
            { withCredentials: true }
          );
          setIncidents(incidentList.data.result || []);
        } catch (err) {
          console.error("Failed to fetch incidents:", err);
        }
      }
    }
    fetchData();
  }, [isLogged]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editing) {
        await axios.put(
          `http://localhost:3001/api/incidents/${editing}`,
          formData,
          { withCredentials: true }
        );
        alert("Incident updated successfully!");
      } else {
        await axios.post("http://localhost:3001/api/incidents", formData, {
          withCredentials: true,
        });
        alert("Incident inserted successfully!");
      }

      const res = await axios.get("http://localhost:3001/api/incidents", {
        withCredentials: true,
      });
      setIncidents(res.data.result || []);

      setFormData({ impact: "", urgency: "", short_description: "" });
      setEditing(null);
    } catch (err) {
      console.error("Save failed:", err);
      alert("Failed to save incident.");
    }
  };

  const handleDelete = async (sys_id) => {
    try {
      await axios.delete(`http://localhost:3001/api/incidents/${sys_id}`, {
        withCredentials: true,
      });
      setIncidents((prev) => prev.filter((inc) => inc.sys_id !== sys_id));
      alert("Incident deleted successfully!");
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Failed to delete incident.");
    }
  };

  const handleEdit = (inc) => {
    setFormData({
      impact: inc.impact || "",
      urgency: inc.urgency || "",
      short_description: inc.short_description || "",
    });
    setEditing(inc.sys_id);
  };

  const filteredIncidents = incidents.filter((inc) => {
    return (
      (search === "" ||
        inc.short_description?.toLowerCase().includes(search.toLowerCase()) ||
        inc.number?.toLowerCase().includes(search.toLowerCase())) &&
      (filterImpact === "" || inc.impact == filterImpact) &&
      (filterUrgency === "" || inc.urgency == filterUrgency)
    );
  });

  return (
    <>
      {isLogged && (
        <Stack spacing={4}>
          <Typography variant="h4" sx={{ fontWeight: 700, color: "primary.main" }}>
            Incident Management
          </Typography>

          <Paper sx={{ padding: 2, borderRadius: "14px" }}>
            <Stack direction="row" spacing={2} justifyContent="center">
              <TextField
                label="Search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                size="small"
                sx={{ width: 260 }}
              />

              <TextField
                label="Impact"
                name="impact"
                size="small"
                select
                value={filterImpact}
                onChange={(e) => setFilterImpact(e.target.value)}
                sx={{ width: 150 }}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="1">1</MenuItem>
                <MenuItem value="2">2</MenuItem>
                <MenuItem value="3">3</MenuItem>
                <MenuItem value="4">4</MenuItem>
                <MenuItem value="5">5</MenuItem>
              </TextField>

              <TextField
                label="Urgency"
                name="urgency"
                size="small"
                select
                value={filterUrgency}
                onChange={(e) => setFilterUrgency(e.target.value)}
                sx={{ width: 150 }}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="1">1</MenuItem>
                <MenuItem value="2">2</MenuItem>
                <MenuItem value="3">3</MenuItem>
                <MenuItem value="4">4</MenuItem>
                <MenuItem value="5">5</MenuItem>
              </TextField>
            </Stack>
          </Paper>

          <Paper sx={{ p: 3, borderRadius: "16px" }}>
            <form onSubmit={handleSubmit}>
              <Stack direction="row" spacing={2} justifyContent="center">
                <TextField
                  label="Impact"
                  name="impact"
                  select
                  value={formData.impact}
                  onChange={handleChange}
                  size="small"
                  sx={{ width: 140 }}
                >
                  <MenuItem value="1">1</MenuItem>
                  <MenuItem value="2">2</MenuItem>
                  <MenuItem value="3">3</MenuItem>
                  <MenuItem value="4">4</MenuItem>
                  <MenuItem value="5">5</MenuItem>
                </TextField>

                <TextField
                  label="Urgency"
                  name="urgency"
                  select
                  value={formData.urgency}
                  onChange={handleChange}
                  size="small"
                  sx={{ width: 140 }}
                >
                  <MenuItem value="1">1</MenuItem>
                  <MenuItem value="2">2</MenuItem>
                  <MenuItem value="3">3</MenuItem>
                  <MenuItem value="4">4</MenuItem>
                  <MenuItem value="5">5</MenuItem>
                </TextField>

                <TextField
                  label="Short Description"
                  name="short_description"
                  value={formData.short_description}
                  onChange={handleChange}
                  size="small"
                  sx={{ width: 300 }}
                />

                <Button type="submit" variant="contained" color="primary">
                  {editing ? "Update" : "Insert"}
                </Button>
              </Stack>
            </form>
          </Paper>

          <Grid container spacing={3} justifyContent="center">
            {filteredIncidents.map((inc) => (
              <Grid key={inc.sys_id} item>
                <Card sx={{ width: 300, height: 220 }}>
                  <CardContent>
                    <Typography variant="h6" color="primary">
                      {inc.number}
                    </Typography>

                    <Typography variant="body2" sx={{ mt: 1 }}>
                      Description: {inc.short_description}
                    </Typography>

                    <Typography variant="body2">
                      Priority: {inc.priority}
                    </Typography>

                    <Typography variant="body2">
                      State: {inc.state}
                    </Typography>

                    <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                      <Button
                        variant="contained"
                        color="success"
                        onClick={() => handleEdit(inc)}
                      >
                        Edit
                      </Button>
                      <Button
                        variant="contained"
                        color="error"
                        onClick={() => handleDelete(inc.sys_id)}
                      >
                        Delete
                      </Button>
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Stack>
      )}

      {!isLogged && <Typography>Please log in</Typography>}
    </>
  );
}
