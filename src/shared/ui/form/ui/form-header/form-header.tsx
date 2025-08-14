import { Link } from "react-router-dom";

import "./assets/styles.css";

interface FormHeaderProps {
  onBack: string;
  title: string;
}

export function FormHeader({ onBack, title }: FormHeaderProps) {
  return (
    <div style={{ textAlign: "center" }}>
      <Link to={onBack} style={{ color: "#fff", fontSize: 16 }}>
        &#x2935; Return
      </Link>
      <h1>{title}</h1>
    </div>
  );
}
