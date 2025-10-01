export default function Avatar({ url, size = 72 }) {
  const style = {
    width: size, height: size, borderRadius: "50%",
    background: "#1a2330", border: "1px solid #2b3a51",
    objectFit: "cover"
  };
  return url ? <img src={url} alt="avatar" style={style} /> : <div style={style} />;
}
