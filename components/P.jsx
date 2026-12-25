import { ready } from '@/lib/text';
import Rich from './Rich';

// Every description on the site: justified, with word breaks so that gaps stay small.
export default async function P({ children, ...rest }) {
  return <p className="j" {...rest}><Rich>{await ready(children)}</Rich></p>;
}
