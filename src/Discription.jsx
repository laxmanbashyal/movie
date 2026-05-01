function Discription({ value }) {
  console.log("received: ", value);
  return (
    <div style={{ marginTop: "20px", padding: "10px", background: "red" }}>
      <h3>Description</h3>
      <p>{value}</p>
    </div>
  );
}

export default Discription;
 