import { ChevronRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { validator } from '../../data/validator.js';

/* Breadcrumb on the left, the account's role on the right. */
export default function ValidatorHeading({ current }) {
  return (
    <div className="vd-heading">
      <nav aria-label="Breadcrumb">
        <ol className="vd-breadcrumb">
          <li><Link to="/validator">Validator workspace</Link></li>
          <li aria-current="page"><ChevronRight size={16} aria-hidden="true" />{current}</li>
        </ol>
      </nav>
      <span className="vd-role"><ShieldCheck size={16} aria-hidden="true" />{validator.role}</span>
    </div>
  );
}
