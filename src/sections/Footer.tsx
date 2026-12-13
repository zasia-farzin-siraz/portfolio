import { personal } from "../constants/personal";
export default function Footer() {
  return (
    <footer className="wrap">
      © {new Date().getFullYear()} {personal.name}
      <a href="#home">Back to top ↑</a>
    </footer>
  );
}
