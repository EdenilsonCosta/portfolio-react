function Projects() {
  const projetos = [
    {
      nome: "Portfólio HTML",
      descricao: "Meu primeiro site em HTML, CSS e JS",
      link: "https://edenilsoncosta.github.io/portfolio-mvp/"
    },
    {
      nome: "MeuPrazo",
      descricao: "Sistema de organização de tarefas acadêmicas desenvolvido em projeto integrador",
      link: "https://shirt-tutu-76809354.figma.site/"
    }
  ]

  return (
    <section>
      <h2>Meus Projetos</h2>

      {projetos.map((projeto, index) => (
        <div key={index}>
          <h3>{projeto.nome}</h3>
          <p>{projeto.descricao}</p>
          <a href={projeto.link} target="_blank">
            Ver projeto
          </a>
        </div>
      ))}
    </section>
  )
}

export default Projects