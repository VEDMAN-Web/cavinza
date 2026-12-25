import Icon from './Icon';

// A small bottle picture, or a drawn bottle while a new perfume has none.
export default function Photo({ src }) {
  return src ? <img src={src} width="240" height="420" alt="" loading="lazy" /> : <Icon name="bottle" />;
}
