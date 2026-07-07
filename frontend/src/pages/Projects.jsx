import { useEffect, useState } from "react";
import { Grid } from "@mui/material";
import { toast } from "react-hot-toast";

import DashboardLayout from "../layouts/DashboardLayout";
import Loader from "../components/ui/Loader";

import ProjectCard from "../components/projects/ProjectCard";
import ProjectDialog from "../components/projects/ProjectDialog";
import ProjectHeader from "../components/projects/ProjectHeader";
import EmptyProjects from "../components/projects/EmptyProjects";

import {
  getProjects,
  createProject,
  deleteProject,
} from "../api/projectApi";

function Projects() {
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {

      const data = await getProjects();

      setProjects(data.projects || []);

    } catch (err) {

      console.log(err);

      toast.error("Failed to load projects");

    } finally {

      setLoading(false);

    }
  };

  const handleCreate = async (project) => {
    try {

      await createProject(project);

      toast.success("Project Created Successfully");

      setOpen(false);

      loadProjects();

    } catch (err) {

      console.log(err);

      toast.error(
        err.response?.data?.message ||
        "Failed to create project"
      );

    }
  };

  const handleDelete = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) return;

    try {

      await deleteProject(id);

      toast.success(
        "Project Deleted Successfully"
      );

      loadProjects();

    } catch (err) {

      console.log(err);

      toast.error(
        err.response?.data?.message ||
        "Failed to delete project"
      );

    }
  };

  if (loading) {
    return (
      <Loader text="Loading Projects..." />
    );
  }

  const filteredProjects = projects.filter(
    (project) =>
      project.title
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>

      <ProjectHeader
        search={search}
        setSearch={setSearch}
        totalProjects={projects.length}
        onCreate={() => {
          setSelectedProject(null);
          setOpen(true);
        }}
      />

      <Grid container spacing={3}>

        {filteredProjects.length > 0 ? (

          filteredProjects.map((project) => (

            <Grid
              key={project._id}
              size={{
                xs: 12,
                md: 6,
                lg: 4,
              }}
            >

              <ProjectCard
                project={project}
                onEdit={(project) => {
                  setSelectedProject(project);
                  setOpen(true);
                }}
                onDelete={handleDelete}
              />

            </Grid>

          ))

        ) : (

          <EmptyProjects />

        )}

      </Grid>

      <ProjectDialog
        open={open}
        onClose={() => {
          setOpen(false);
          setSelectedProject(null);
        }}
        onCreate={handleCreate}
        project={selectedProject}
        loadProjects={loadProjects}
      />

    </DashboardLayout>
  );
}

export default Projects;