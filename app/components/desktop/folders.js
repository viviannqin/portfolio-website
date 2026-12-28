import Main from "../Main";
import ExperiencePage from "../ExperiencePage";
import Projects from "../Projects";
import ContactPage from "../ContactPage";

export const FOLDERS = [
  { id: "about", description: "learn more about me", Component: Main },
  { id: "experience", description: "where i've worked", Component: ExperiencePage },
  { id: "projects", description: "things i've built", Component: Projects },
  { id: "contact", description: "get in touch", Component: ContactPage },
];

export const findFolder = (id) => FOLDERS.find((f) => f.id === id);
