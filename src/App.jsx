import './App.css'
import teamsData from './CollegeBasketballTeams.json'

function App() {
  const teams = teamsData.teams

  return (
    <>
      <section id="center">
        <header className="site-header">
          <h1>March Madness College Basketball Explorer</h1>
          <p>
            With March Madness upon us, this site lets you explore detailed
            information about NCAA college basketball programs from across the
            country. Browse schools, mascots, locations, and more using data
            from our <code>CollegeBasketballTeams.json</code> file.
          </p>
        </header>
      </section>

      <section className="teams-section">
        {teams.map((team) => (
          <article key={team.tid} className="team-card">
            <h2 className="team-school">{team.school}</h2>
            <p className="team-mascot">{team.name}</p>
            <p className="team-location">
              {team.city}, {team.state}
            </p>
          </article>
        ))}
      </section>
    </>
  )
}

export default App
