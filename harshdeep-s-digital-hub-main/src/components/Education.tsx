import { GraduationCap } from 'lucide-react';
import { Heading, Reveal } from './Common';
export default function Education() {
  return (
    <section className="section" id="education">
      <div className="wrap history">
        <Heading label="07 / Education">Academic Foundation</Heading>
        <Reveal className="timeline">
          <div className="track" />
          <GraduationCap className="accent mb-4" size={34} />
          <p className="micro">September 2023 – Present</p>
          <h3>Bachelor of Technology in Computer Science Engineering</h3>
          <p className="company">Chameli Devi Group of Institutions (CDGI), Indore</p>
          <p>Expected graduation in 2027</p>
        </Reveal>
      </div>
    </section>
  );
}
