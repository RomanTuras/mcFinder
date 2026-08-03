// ./components/block/Block.jsx

import "./Block.css"

export default function Block({ name, imgUrl }) {
  return (
    <div className="block">
      <h2>{name}</h2>
      <img src={imgUrl} alt={name} />
    </div>
  );
}
