import { useEffect, useState } from "react";

function Program() {
  type Program = {
    id: number;
    title: string;
    synopsis: string;
    poster: string;
    country: string;
    year: number;
  };

  const [programs, setPrograms] = useState<Program[]>([]);

  useEffect(() => {
    fetch("http://localhost:3310/api/programs")
      .then((response) => response.json())
      .then((data) => {
        console.log(data);
        setPrograms(data);
        console.log(data);
      });
  }, []);

  return (
    <>
      {programs.map((program) => {
        return (
          <div key={program.id}>
            <h1>{program.title}</h1>
            <img src={program.poster} alt={program.title} />
          </div>
        );
      })}
    </>
  );
}

export default Program;
