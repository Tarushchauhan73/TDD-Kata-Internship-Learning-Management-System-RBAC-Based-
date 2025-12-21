import api from "../api/api";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [courses, setCourses] = useState<any[]>([]);

  useEffect(() => {
    api.get("/courses").then(res => setCourses(res.data));
  }, []);

  return (
    <div>
      <h2>My Courses</h2>
      {courses.map(course => (
        <div key={course.id}>
          <h3>{course.title}</h3>
          <button onClick={() => api.post(`/courses/${course.id}/complete`)}>
            Complete Course
          </button>
        </div>
      ))}
      <br />
      <button onClick={() => api.get("/certificates/download")}>
        Download Certificate
      </button>
    </div>
  );
}
