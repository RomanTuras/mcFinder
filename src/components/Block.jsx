// ./components/Block.jsx

export default function Block({ name, imgUrl }) {
  return (
    <div>
      <h2>{name}</h2>
      <img src={imgUrl} alt={name} />
    </div>
  );
}
