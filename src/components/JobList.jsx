import { Rise } from './motion/reveal';

// Ruled career rows: period on the left, role, company and description on the right.
export default function JobList({ jobs = [] }) {
  return (
    <ol className="sl-jobs">
      {jobs.map((job) => (
        <li key={job.company + job.period}>
          <Rise className="sl-jobs__item">
            <p className="sl-t3 sl-muted">{job.period}</p>
            <div>
              <h3 className="sl-t5">{job.role}</h3>
              <p className="sl-t3">{job.company}</p>
              {job.description && <p className="sl-t7">{job.description}</p>}
            </div>
          </Rise>
        </li>
      ))}
    </ol>
  );
}
