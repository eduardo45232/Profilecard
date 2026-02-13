const dados = {
    idade: 16,
    cargo: "Estudante",
    cidade: "Bariri",
    estado: "SP",
    email: "eduardo.moises53@aluno.senai.br"
}

const skills = [ "CSS", "JS", "HTML"];
const languages = [ "Portugues", "Inglês"];

const projects = [
    {name: "Desenvolvedor júnior", tech: "Empresa A (2 anos)"},
    {name: "Desenvolvidor Front-End", tech: "Empresa B (3 anos)",},
];

const TemplateExpression = () => {
  return (
    <div>
      <h4>Cargo: {dados.cargo} </h4>
      <h4>Cidade: {dados.cidade} - {dados.estado} </h4>
      <h4>Email: {dados.email} </h4>

        <p>Daqui 5 anos você terá {dados.idade + 5} anos</p>
       
       
        <h4>Habilidades</h4>
        <ul>
            {skills.map((skill) =>(
                <li key={skill}> {skill} </li>
            ))}
        </ul>

        <h4>Expêriencias</h4>
        <ul>
            {projects.map((project) =>(
                 <li key={project.name}> {project.name} - {project.tech} </li>
            ))}
           
        </ul>

        <h4>Linguas</h4>
        <ul>
            {languages.map((language) =>(
                <li key={language}> {language} </li>
            ))}
        </ul>
    </div>

  )
}

export default TemplateExpression