import "./PackingList.css";

function PackingList({ packingList }) {
  return (
    <div>
      <h2>Packing List</h2>

      {packingList?.map((item) => (
        <div key={item._id}>
          <input
            type="checkbox"
            checked={item.isPacked}
            readOnly
          />

          <span>{item.item}</span>
        </div>
      ))}
    </div>
  );
}

export default PackingList;