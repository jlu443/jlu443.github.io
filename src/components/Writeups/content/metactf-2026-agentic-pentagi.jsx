export default function Metactf2026AgenticPentagi() {
  return (
    <>
      <h2>Overview</h2>
      <p>
        This one is less of a traditional challenge writeup and more of a methodology writeup. Instead of
        solving the MetaCTF December 2026 Flash CTF challenges by hand, I ran them through <strong>PentAGI</strong>, an open-source
        autonomous penetration testing framework that coordinates a team of specialized AI agents inside an
        isolated Docker environment. My job shifted from typing commands to setting up the system, feeding it
        challenges, and steering it when it drifted.
      </p>

      <h2>Setup</h2>
      <p>
        PentAGI splits the work across specialized agent roles, and each role can use its own model. I
        customized the provider config so every role ran on the model best suited to it:
      </p>
      <ul>
        <li><strong>DeepSeek Flash</strong> as the main engine, covering the simple, primary_agent, pentester, generator, refiner, searcher, memorist, and installer roles. It drives most of the planning, recon, and tool calls at a low cost per token.</li>
        <li><strong>Qwen2.5-Coder-32B</strong> for the coder role, writing the exploit scripts.</li>
        <li><strong>Qwen3-235B</strong> for the adviser and reflector roles, bringing deeper reasoning when the swarm gets stuck.</li>
        <li><strong>OpenAI embeddings</strong> for the vector memory, so the agents could recall earlier findings and past techniques during a run.</li>
      </ul>

      <h2>Workflow</h2>
      <p>
        Each challenge went in through a reusable CTF prompt template: the challenge description, any
        provided files or endpoints, the expected flag format, and clear rules for when the run is finished.
        From there the agent swarm handled recon, tried exploitation paths, wrote and ran its own scripts,
        and reported back once it had a flag.
      </p>

      <h2>Lessons Learned</h2>

      <h3>1. A CTF prompt template tells the swarm when to stop</h3>
      <p>
        Autonomous agents do not naturally know when they are done. Without guidance, a run can keep
        enumerating and burning tokens long after the answer is on screen. Putting the flag format and a
        "stop once the flag is produced" rule into a standard template made runs end at the right moment,
        and it made every challenge start from the same structure.
      </p>

      <h3>2. Custom provider configs are the strongest play</h3>
      <p>
        No single model is the best choice for every role. Keeping a fast, cheap model like DeepSeek Flash
        on the high-volume roles, handing exploit code to a dedicated coding model, and saving a larger
        reasoning model for the adviser and reflector gave a much better balance of cost, speed, and solve
        quality than running everything through one model.
      </p>

      <h3>3. Agentic CTFs move the work to preparation</h3>
      <p>
        Using an agent swarm does not remove the effort; it moves it to before the competition. Most of my
        time went into collecting lessons from earlier CTFs, refining methodology and tactics, and tuning
        provider configs. In practice that looks a lot like blue teaming: building and hardening the system
        ahead of time so it performs when it matters.
      </p>

      <h2>Takeaways</h2>
      <ul>
        <li>Treat the prompt template as part of your tooling. Define the flag format and stop condition up front.</li>
        <li>Match each model to the job it does best instead of defaulting to one provider for everything.</li>
        <li>Budget more prep time than you would for solving by hand. The quality of the swarm depends on the knowledge and configuration you give it before the event starts.</li>
      </ul>
    </>
  )
}
