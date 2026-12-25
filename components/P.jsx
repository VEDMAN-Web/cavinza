import { hy } from '@/lib/hy';
import Rich from './Rich';

// Every description on the site: justified, with word breaks so that gaps stay small.
export default function P({ children, ...rest }) {
  return <p className="j" {...rest}><Rich>{hy(children)}</Rich></p>;
}
